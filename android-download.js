(() => {
  'use strict';
  const card = document.getElementById('android');
  const field = document.getElementById('apk-file');
  const choose = document.getElementById('choose-apk');
  const output = document.getElementById('apk-result');
  const expected = document.getElementById('apk-hash').textContent.trim();
  const size = Number(card.dataset.size);
  if (!Number.isSafeInteger(size) || size < 1 || !/^[a-f0-9]{64}$/.test(expected)) return;
  const report = state => {
    output.dataset.state = state;
    output.textContent = output.dataset[state];
    if (state === 'failed') document.getElementById('apk-details').open = true;
  };
  choose.addEventListener('click', () => {
    output.textContent = '';
    field.value = '';
    field.click();
  });
  field.addEventListener('change', async () => {
    const file = field.files[0];
    if (!file) return;
    field.value = '';
    if (file.size !== size) return report('mismatch');
    choose.disabled = true;
    report('checking');
    try {
      const buffer = await file.arrayBuffer();
      const digest = await crypto.subtle.digest('SHA-256', buffer);
      const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
      report(hex === expected ? 'match' : 'mismatch');
    } catch {
      report('failed');
    } finally {
      choose.disabled = false;
    }
  });
  card.querySelector('.apk-check').hidden = false;
})();
