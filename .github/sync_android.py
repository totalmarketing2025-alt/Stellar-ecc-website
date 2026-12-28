"""Check new public Android releases without exposing a website write token."""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
from urllib.parse import quote
from urllib.request import Request, urlopen

REPO = "totalmarketing2025-alt/Stellar-ECC-FINAL"
API = f"https://api.github.com/repos/{REPO}"
# Keep the read-only Actions credential out of child processes and asset requests.
TOKEN = os.environ.pop("GH_TOKEN", "") if os.getenv("GITHUB_ACTIONS") == "true" else ""
VERSION = re.compile(r"[0-9]+\.[0-9]+\.[0-9]+\+([1-9][0-9]*)")
PINNED = {
    "package": "ecc.stellar.app",
    "certificateSha256": "0149d51958c64c81acd1cf35e4ef62f17fbf9bfabb98cf90d3dd45d369c1a665",
    "minSdk": 26,
    "targetSdk": 36,
}
METADATA = "android-release.json"
APK = "app-release.apk"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def api(path):
    req = Request(f"{API}/{path}", headers={"Accept": "application/vnd.github+json"})
    if TOKEN:
        req.add_unredirected_header("Authorization", "Bearer " + TOKEN)
    with urlopen(req, timeout=30) as response:
        return json.load(response)


def releases():
    page = 1
    while True:
        data = api(f"releases?per_page=100&page={page}")
        require(isinstance(data, list), "unexpected releases response")
        yield from data
        if len(data) < 100:
            return
        page += 1


def validate(data):
    require(set(data) == {*PINNED, "version", "bytes", "sha256"}, "unexpected metadata keys")
    for key, expected in PINNED.items():
        require(data[key] == expected and type(data[key]) is type(expected), f"wrong {key}")
    require(type(data["bytes"]) is int and 0 < data["bytes"] <= 512 * 1024**2, "invalid size")
    require(re.fullmatch("[0-9a-f]{64}", data["sha256"]), "invalid digest")
    match = VERSION.fullmatch(data["version"])
    require(match and 56 <= int(match[1]) <= 2_100_000_000, "invalid version")
    return int(match[1])


def latest(current, records):
    current_code = validate(current)
    candidates = []
    for record in records:
        tag = record["tag_name"]
        if record["draft"] or record["prerelease"] or not record["published_at"]:
            continue
        if tag.startswith("v") and (match := VERSION.fullmatch(tag[1:])):
            candidates.append((int(match[1]), record))
    require(candidates, "missing public releases")
    code, release = max(candidates, key=lambda item: item[0])
    require(sum(n == code for n, _ in candidates) == 1, "ambiguous versionCode")
    require(code >= current_code, "release list is behind the website")
    if code == current_code:
        require(release["tag_name"] == "v" + current["version"], "reused versionCode")
        apk = asset(release, APK)
        require(apk["digest"] == "sha256:" + current["sha256"] and
                apk["size"] == current["bytes"], "published APK changed")
        return None  # Build 56 predates the metadata attachment.
    return release


def verify_workflow(release):
    commit = release["target_commitish"]
    require(re.fullmatch("[0-9a-f]{40}", commit), "release must target a commit")
    ref = api("git/ref/tags/" + quote(release["tag_name"]))["object"]
    require(ref["type"] == "commit" and ref["sha"] == commit, "tag target mismatch")
    runs = api("actions/workflows/playstore-release.yml/runs?"
               f"head_sha={commit}&branch=main&event=workflow_dispatch&status=success&per_page=100")
    for run in runs["workflow_runs"]:
        if not (run["head_repository"]["full_name"] == REPO and run["head_sha"] == commit
                and run["path"] == ".github/workflows/playstore-release.yml"
                and run["head_branch"] == "main" and run["conclusion"] == "success"
                and run["event"] == "workflow_dispatch"):
            continue
        jobs = api(f"actions/runs/{int(run['id'])}/jobs?per_page=100")["jobs"]
        if any(job["name"] == "publish" and job["conclusion"] == "success"
               and job["started_at"] <= release["published_at"] <= job["completed_at"]
               for job in jobs):
            return
    raise ValueError("no successful release and publication run for this tag")


def asset(release, name):
    found = [a for a in release["assets"] if a["name"] == name]
    require(len(found) == 1 and found[0]["state"] == "uploaded", f"missing or ambiguous {name}")
    return found[0]


def fetch(release, name, folder, limit):
    entry = asset(release, name)
    url = f"https://github.com/{REPO}/releases/download/{quote(release['tag_name'])}/{name}"
    require(entry["browser_download_url"] == url and 0 < entry["size"] <= limit, f"invalid {name}")
    path = folder / name
    subprocess.run(["curl", "--fail", "--silent", "--show-error", "--location", "--proto", "=https",
                    "--retry", "2", "--max-time", "240", "--max-filesize", str(entry["size"]),
                    "--output", path, url], check=True)
    with path.open("rb") as stream:
        checksum = hashlib.file_digest(stream, "sha256").hexdigest()
    require(path.stat().st_size == entry["size"] and entry["digest"] == "sha256:" + checksum,
            f"GitHub asset integrity mismatch for {name}")
    return path


def verify_apk(path, data, tools):
    def run(command, *args):
        return subprocess.check_output([tools / command, *args, path], text=True, encoding="utf-8")

    signer = run("apksigner", "verify", "--verbose", "--print-certs")
    certs = re.findall(r"^Signer #\d+ certificate SHA-256 digest: (\S+)$", signer, re.M)
    require(certs == [data["certificateSha256"]], "wrong APK signing certificate or signer count")
    require(re.search(r"^Verified using v2 scheme .*: true$", signer, re.M), "missing v2 signature")
    info = run("aapt2", "dump", "badging")
    name, code = data["version"].split("+")
    fields = dict(re.findall(r"(\w+)='([^']*)'", info.splitlines()[0]))
    require(info.startswith("package:") and fields.get("name") == data["package"]
            and fields.get("versionCode") == code and fields.get("versionName") == name,
            "package or version mismatch")
    require(f"minSdkVersion:'{data['minSdk']}'" in info.splitlines()
            and f"targetSdkVersion:'{data['targetSdk']}'" in info.splitlines(), "SDK mismatch")
    require("application-debuggable" not in info and "application-testOnly" not in info,
            "test or debug build")
    run("zipalign", "-c", "-P", "16", "4")


def verify(release, folder):
    verify_workflow(release)
    data = json.loads(fetch(release, METADATA, folder, 8192).read_bytes())
    validate(data)
    require(release["tag_name"] == "v" + data["version"], "metadata tag mismatch")
    apk = asset(release, APK)
    require(apk["size"] == data["bytes"] and apk["digest"] == "sha256:" + data["sha256"],
            "metadata size or digest mismatch")
    checksum = fetch(release, APK + ".sha256", folder, 512).read_text()
    require(checksum.split() == [data["sha256"], APK], "checksum file mismatch")
    path = fetch(release, APK, folder, data["bytes"])
    sdk = Path(os.environ["ANDROID_HOME"])
    tools = sdk / "build-tools/36.0.0"
    if not all(os.access(tools / exe, os.X_OK) for exe in ("apksigner", "aapt2", "zipalign")):
        subprocess.run([sdk / "cmdline-tools/latest/bin/sdkmanager", "build-tools;36.0.0"], check=True)
    verify_apk(path, data, tools)
    return data


if __name__ == "__main__":
    current = json.loads(Path(METADATA).read_bytes())
    release = latest(current, releases())
    if release is None:
        print("Already current:", current["version"])
    else:
        with TemporaryDirectory() as tmp:
            data = verify(release, Path(tmp))
        # Refuse to publish stale metadata if a newer release or a replacement appeared mid-check.
        fresh = latest(current, releases())
        require(fresh and fresh["id"] == release["id"] and fresh["tag_name"] == release["tag_name"]
                and fresh["target_commitish"] == release["target_commitish"], "release changed, retry")
        for name in (APK, APK + ".sha256", METADATA):
            require(asset(fresh, name)["id"] == asset(release, name)["id"], "asset changed, retry")
        print("Validated release", data["version"])
        if "GITHUB_OUTPUT" in os.environ:
            with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
                print("metadata=" + json.dumps(data, sort_keys=True), file=output)
