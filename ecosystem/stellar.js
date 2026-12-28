(() => {
 'use strict';
 const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s));
 const dict=window.STELLAR_LANGS;
 const valid=key=>Object.hasOwn(dict,key);
 let lang=document.documentElement.lang;
 const home=l=>l==='en'?'/':'/'+l+'/';
 // Old bookmarks used a fragment, which the server never receives.
 function routeHome() {
   const target=new URL(location.href);
   const requested=target.searchParams.get('lang');
   const language=valid(requested)?requested:lang;
   const download=/^#downloads?$/i.test(target.hash);
   if(!download && language===lang)return;
   target.pathname=home(language)+(download?'download':'');
   target.searchParams.delete('lang');
   if(download)target.hash='';
   location.replace(target.href);
 }
 routeHome();
 window.addEventListener('hashchange',routeHome);
 let test=0,app=0;
 const phases=all('.tabs button');
 const files=['chats','inchat','voice','video','security','settings','wanted','guard'];
 function illustrate(i){
   test=i;
   const t=window.words;
   phases.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
   $('msg').textContent=t.messages[i];
   $('kind').setAttribute('href',i===1?'#file':'#link');
   $('domain').textContent=i===1?'Invoice-042.pdf':'parcel-check.example';
   $('type').setAttribute('href',['#warn','#blocked','#expired'][i]);
   $('verdict').textContent=t.titles[i];
   $('note').textContent=t.notes[i];
   document.querySelector('.verdict').dataset.state=i;
 }
 phases.forEach((b,i)=>b.onclick=()=>illustrate(i));
 let pin=false;
 function selectApp(i){
   if(app!==i)pin=false;
   const wanted=i===6;
   $('pinToggle').hidden=!wanted;
   $('pinToggle').textContent=pin?window.words.monitor:window.words.pin;
   app=i;
   all('#choices button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
   $('screen').src='/android-screens/'+(wanted&&pin?'wanted-pin':files[i])+'.webp';
   $('screen').alt=(wanted&&pin?window.words.pin:window.words.screens[i][0])+' · Android';
   $('desc').textContent=window.words.screens[i][1];
 }
 $('pinToggle').onclick=()=>{pin=!pin;selectApp(app)};
 function menu(open){
   $('toggle').setAttribute('aria-expanded',String(open));
   $('navigation').classList.toggle('open',open);
 }
 $('toggle').onclick=()=>menu(!$('navigation').classList.contains('open'));
 document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))menu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('navigation').classList.contains('open')){menu(false);$('toggle').focus()}});
 function translate(l){
   const t=window.words=dict[l];
   document.documentElement.lang=lang=l;
   $('lang').value=l;
   $('lang').setAttribute('aria-label',t.language);
   $('toggle').setAttribute('aria-label',t.menu);
   all('.mark').forEach(el=>el.setAttribute('aria-label',t.home));
   all('[data-t]').forEach(el=>{el.textContent=el.dataset.t.split('.').reduce((v,k)=>v[k],t)});
   const origin=home(l);
   all('[data-site]').forEach(el=>el.href=origin+el.dataset.site);
   $('vulcanLink').href='https://www.i-works.com.co/'+(['mk','sq','ru'].includes(l)?l+'/':'')+'projects/vulcan-mobile';
   $('labLink').href='https://www.i-works.com.co/cyber-lab/overview/?lang='+(['mk','sq','ru'].includes(l)?l:'en');
   document.querySelector('.tabs').setAttribute('aria-label',t.demoLabel);
   $('choices').setAttribute('aria-label',t.app);
   const old=all('details').map(d=>d.open);
   $('faqs').replaceChildren(...t.questions.map((q,i)=>{
     const el=document.createElement('details'),summary=document.createElement('summary'),p=document.createElement('p');
     summary.textContent=q;p.textContent=t.answers[i];el.append(summary,p);el.open=old[i]||false;return el
   }));
   $('choices').replaceChildren(...t.screens.map(([tab],i)=>{
     const b=document.createElement('button'); b.textContent=tab;b.onclick=()=>selectApp(i);return b
   }));
   selectApp(app);illustrate(test);document.dispatchEvent(new Event('translate'));
 }
 $('lang').onchange=e=>{
   const next=e.target.value;
   if(valid(next))location.assign(home(next)+location.hash);
 };
 window.addEventListener('pageshow',()=>{$('lang').value=document.documentElement.lang});
 all('.watch').forEach(b=>b.onclick=()=>{const t=window.words;window.showFlow({...t,title:t.together,example:t.illustration})});
 translate(lang);
 document.querySelector('.visual').hidden=false;
 if(window.mountFlow)window.mountFlow($('stellar-sequence'),window.words);
 async function registered(){
    if(document.hidden)return;
    try{
      const response=await fetch('/api/public/stats',{headers:{Accept:'application/json'},cache:'no-store'});
      if(!response.ok)throw Error();
      const {registeredUsers}=await response.json();
      if(!Number.isSafeInteger(registeredUsers)||registeredUsers<0)throw Error();
      $('registeredUsers').textContent=registeredUsers.toLocaleString(lang);
      $('registered').hidden=false;
    }catch{$('registered').hidden=true}
 }
 registered();setInterval(registered,60000);
 const sky=$('stars'),ctx=sky.getContext('2d');
 function drawSky(){
   const w=sky.clientWidth,h=sky.clientHeight,k=Math.min(devicePixelRatio||1,2);
   sky.width=w*k;sky.height=h*k;ctx.setTransform(k,0,0,k,0,0);
   let seed=32;
   function roll(){seed=seed*16807%2147483647;return seed/2147483647}
   for(let i=0;i<w*h/1340;i++){
     const x=roll()*w,y=roll()*h,a=roll()**2*(x<w*.4?.3:.77),r=.2+roll()**4;
     ctx.fillStyle='rgba(170,205,255,'+a+')';
     ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
     if(a>.46&&r>.94){ctx.fillStyle='rgba(129,187,253,.25)';ctx.fillRect(x-4,y-.45,8,.9);ctx.fillRect(x-.4,y-4,.8,8)}
   }
 }
 new ResizeObserver(drawSky).observe(sky);drawSky();
})();
