// Stellar ECC, adapted from the I-WORKS Cyber Intelligence Lab globe.
// NASA Earth Observatory night lights texture. Routes are illustrative, with no user events.
// Equirectangular night texture. Rendering and route projection share the same camera.
function makeEarth(img, canvas) {
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,preserveDrawingBuffer:true});
  if(!gl) return rasterEarth(img,canvas);
  const program=gl.createProgram();
  function compile(kind,src){
    const shader=gl.createShader(kind);gl.shaderSource(shader,src);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error('Earth shader unavailable');
    gl.attachShader(program,shader)
  }
  compile(gl.VERTEX_SHADER,'attribute vec2 pos; varying vec2 xy; void main(){xy=pos;gl_Position=vec4(pos,0.,1.);}');
  compile(gl.FRAGMENT_SHADER,`
    precision highp float;
    varying vec2 xy;
    uniform float lon;
    uniform float tilt;
    uniform sampler2D map;
    void main() {
      float radius=length(xy);
      float z=sqrt(max(0.0,1.0-radius*radius));
      float lat=asin(clamp(xy.y*cos(tilt)+z*sin(tilt),-1.,1.));
      float lng=atan(xy.x,z*cos(tilt)-xy.y*sin(tilt))+lon;
      vec2 coord=vec2(fract(.5+lng/6.283185307),.5-lat/3.141592654);
      vec3 col=texture2D(map,coord).rgb;
      float key=max(0.,dot(normalize(vec3(xy,z)),normalize(vec3(-.68,.78,.15))));
      float f=1.-z;
      vec3 air=vec3(.045,.41,1.);
      col*=.79+.53*key;
      col+=air*(.065+.49*pow(f,2.)+.58*pow(f,6.))*(.41+key);
      col+=vec3(.4,.93,1.)*pow(f,14.)*(.6+1.3*key);
      col+=vec3(.19,.60,1.)*pow(key,15.)*(.07+.40*f);
      gl_FragColor=vec4(col,1.);
    }`);
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Earth program unavailable');
  gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const attr=gl.getAttribLocation(program,'pos');gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
  const lon=gl.getUniformLocation(program,'lon'),tilt=gl.getUniformLocation(program,'tilt'),tex=gl.TEXTURE_2D;
  gl.bindTexture(tex,gl.createTexture());
  let source=img;
  if(gl.getParameter(gl.MAX_TEXTURE_SIZE)<img.width){
    source=document.createElement('canvas');source.width=2048;source.height=1024;
    source.getContext('2d').drawImage(img,0,0,2048,1024)
  }
  gl.texImage2D(tex,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
  gl.texParameteri(tex,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(tex,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.generateMipmap(tex);
  return (n,y,p)=>{
    if(canvas.width!==n){canvas.width=canvas.height=n;gl.viewport(0,0,n,n)}
    gl.uniform1f(lon,y);gl.uniform1f(tilt,p);gl.drawArrays(gl.TRIANGLES,0,3)
  }
}
// Low power software path precomputes the sphere once, then only offsets texture columns.
function rasterEarth(img,canvas){
 const map=document.createElement('canvas');map.width=2048;map.height=1024;
 const g=map.getContext('2d');g.drawImage(img,0,0,2048,1024);
 const src=new Uint32Array(g.getImageData(0,0,2048,1024).data.buffer);
 const c=canvas.getContext('2d');let cache,out,pix,shade;
 return (size,yaw,p)=>{
   const n=Math.min(680,size);
   if(!cache||n!==canvas.width){
    canvas.width=canvas.height=n;cache=new Int32Array(n*n);out=c.createImageData(n,n);pix=new Uint32Array(out.data.buffer);
    for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++,k++){
      const x=(2*i+1)/n-1,y=1-(2*j+1)/n,z=Math.sqrt(Math.max(0,1-x*x-y*y));
      const u=1024+326*Math.atan2(x,z*Math.cos(p)-y*Math.sin(p));
      const v=512-326*Math.asin(Math.min(1,y*Math.cos(p)+z*Math.sin(p)));
      cache[k]=(Math.max(0,Math.min(1023,Math.floor(v)))<<11)|(Math.floor(u)&2047)
    }
    shade=c.createRadialGradient(n*.5,n*.5,n*.17,n*.5,n*.5,n*.5);
    for(let [a,b] of [[0,'#007aff06'],[.65,'#048bff0b'],[.9,'#027aff3a'],[.975,'#2b94ff83'],[1,'#7bfaff']])shade.addColorStop(a,b)
   }
   const offset=Math.round(326*yaw);
   for(let i=0;i<cache.length;i++){const idx=cache[i];pix[i]=src[(idx&~2047)|((idx+offset)&2047)]}
   c.putImageData(out,0,0);c.fillStyle=shade;c.fillRect(0,0,n,n);
 }
}
function globe(){
 const pref=matchMedia('(prefers-reduced-motion: reduce)');
 const reduce={matches:pref.matches};
 const pause=document.querySelector('#pauseGlobe');
 let epoch=performance.now(),elapsedAtPause=0;
 const timeNow=()=>reduce.matches?elapsedAtPause:performance.now()-epoch;

 const $=id=>document.getElementById(id),box=$('orb'),canvas=$('routes'),c=canvas.getContext('2d'),label=$('marker');
 let surface=$('surface'),texture,w,h,r,x0,y0,dpi,n,drag=null,rotation=0,clock=0,released=0,previous=NaN;
 const {sin,cos,PI}=Math,rad=PI/180,tilt=31*rad;
 function vec(lon,lat){return [sin(rad*lon)*cos(rad*lat),sin(rad*lat),cos(rad*lon)*cos(rad*lat)]}
 const origin=0;
 let cameraStart=origin;
 let releaseAngle=0;
 const hub=vec(21.43,41.99);
 // Example routes are geographic illustrations only. No network events or user locations.
 const routes=[
  [-74,40.7,.42],[-43.17,-22.9,.29],[-9,38,.16],[-.12,51,.21],[10,60,.24],[22,65,.1],
  [38,55,.14],[78,60,.30],[117,39,.41],[103,1,.34],[77,23,.16],[55,25,.13],
  [37,-1,.25],[18,-33,.31],[3,6,.18],[-15,16,.23],[-88,20,.35],[138,36,.49],
  [-73.56,45.5,.48],[-99.13,19.43,.41],[-74.07,4.71,.37],[-58.38,-34.6,.42],
  [-21.94,64.15,.29],[-6.83,34.02,.19],[10.18,36.8,.12],[31.24,30.04,.14],
  [38.76,9.03,.23],[32.58,-25.97,.32],[51.4,35.69,.23],[66.92,24.85,.24],
  [80.27,13.08,.3],[90.41,23.81,.29],[100.5,13.76,.39],[106.84,-6.2,.45],
  [12.5,41.9,.09],[30.52,50.45,.09],[69.28,41.3,.25],[104.29,52.28,.27],
  [8.54,47.38,.08],[-46.6,-23.55,.31]
 ].map(([a,b,height],i)=>{
   const from=vec(a,b);
   return {i,from,points:Array.from({length:101},(_,j)=>{
     const t=j/100,raw=from.map((v,k)=>v*(1-t)+hub[k]*t),s=(1+height*sin(PI*t))/Math.hypot(...raw);
     return raw.map(v=>v*s)
   })}
 });
 // Secondary lights give the network depth without crowding the arcs around Skopje.
 const cities=[
  [-123.12,49.28],[-122.42,37.77],[-118.24,34.05],[-112,33.45],[-97.74,30.27],
  [-95.37,29.76],[-87.63,41.88],[-79.38,43.65],[-71.06,42.36],[-80.19,25.76],
  [-84.39,33.75],[-79.52,8.98],[-66.9,10.48],[-77.04,-12.05],[-78.47,-.18],
  [-70.67,-33.45],[-60.02,-3.1],[-38.5,-12.97],[-34.88,-8.05],[-49.27,-25.42],
  [-56.16,-34.9],[-63.18,-17.78],[-35.21,-5.8],[-47.88,-15.79],
  [-6.26,53.35],[-3.19,55.95],[-3.7,40.42],[2.17,41.38],[2.35,48.86],[4.9,52.37],
  [13.41,52.52],[16.37,48.21],[18.07,59.33],[24.94,60.17],[24.75,59.44],[21.01,52.23],
  [26.1,44.43],[28.98,41],[23.73,37.98],[18.41,43.86],[44.79,41.72],[49.87,40.41],
  [30.31,59.94],[33.08,68.97],[18.96,69.65],[11.97,57.7],[39.72,47.23],[49.1,55.78],
  [-17.44,14.72],[-7.99,12.64],[-4.02,5.34],[-.19,5.56],[7.49,9.08],[11.52,3.85],
  [15.31,-4.33],[28.32,-15.39],[13.23,-8.84],[17.08,-22.56],[39.28,-6.79],
  [47.51,-18.88],[32.58,.35],[32.56,15.5],[13.19,32.89],[3.06,36.75],
  [35.5,33.9],[39.19,21.49],[46.67,24.71],[44.36,33.31],[58.4,23.59],
  [72.88,19.08],[77.59,12.97],[79.86,6.93],[85.32,27.72],[74.36,31.52],
  [71.43,51.17],[76.95,43.23],[82.92,55.03],[60.6,56.84],[92.87,56.02],[129.73,62.03],
  [106.92,47.92],[96.2,16.84],[105.85,21.03],[104.07,30.57],[113.26,23.13],[121.47,31.23],
  [126.98,37.57],[135.5,34.69],[121,14.6],[106.7,10.82],[115.86,-31.95],[151.21,-33.87]
 ].map(([a,b])=>vec(a,b));
 function flare(x,y,size,color,brightness=1){
   let g=c.createRadialGradient(x,y,0,x,y,size);g.addColorStop(0,'rgba(230,255,255,'+brightness+')');g.addColorStop(.13,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-size,y-size,size*2,size*2)
 }
 function line(arr,width,color){
   c.strokeStyle=color;c.lineWidth=width;c.beginPath();let linked=false;
   for(let [x,y,z] of arr){if(z<0&&x*x+y*y<r*r){linked=false;continue}if(linked)c.lineTo(x,y);else c.moveTo(x,y);linked=true}
   c.stroke()
 }
 function ring(x,y,R,color,width=1){c.beginPath();c.arc(x,y,R,0,PI*2);c.lineWidth=width;c.strokeStyle=color;c.stroke()}
 function render(){
  clock=(timeNow()-origin)/1000;
  // Bring the hub back into view after the visitor rotates the globe.
  if(rotation&&drag===null&&!reduce.matches&&clock>released+3){
    const u=Math.min(1,(clock-released-3)/2.4);
    rotation=releaseAngle*(1-u*u*(3-2*u))
  }
  const elapsed=(timeNow()-cameraStart)/1000;
  const yaw=rad*(21.43+rotation+(26*sin(elapsed*PI/23)));
  const pulseTime=clock;
  if(texture&&(!Number.isFinite(previous)||Math.abs(yaw-previous)>.00095)){texture(n,yaw,tilt);previous=yaw}
  let a=cos(yaw),b=sin(yaw),d=cos(tilt),e=sin(tilt);
  function proj([x,y,z]){const v=b*x+a*z;return [(a*x-b*z)*r,(e*v-d*y)*r,d*v+e*y]}
  c.setTransform(dpi,0,0,dpi,x0*dpi,y0*dpi);c.clearRect(-x0,-y0,w,h);
  c.save();c.globalCompositeOperation='lighter';
  const lightX=-.686*r,lightY=-.728*r;
  flare(lightX,lightY,r*.4,'#0578fc4d',.9);flare(lightX,lightY,r*.14,'#73dfff88');
  c.save();c.translate(lightX,lightY);c.rotate(-.68);c.scale(1,.04);flare(0,0,r*.48,'#2dbfff77');c.restore();
  c.setLineDash([1,6]);ring(0,0,r*1.09,'#579fea6b');c.setLineDash([]);
  for(let i=0;i<120;i++){
   const u=i*PI/60+(reduce.matches?0:clock*.062),rr=i%10===0?1.114:1.083;
   line([[r*1.074*cos(u),r*1.074*sin(u),0],[r*rr*cos(u),r*rr*sin(u),0]],1,i%10?'#5faaff43':'#b9eeff95')
  }
  c.save();c.rotate(-.35);c.beginPath();c.ellipse(0,0,r*1.29,r*.74,0,-.97,.97);c.strokeStyle='#49c6ff4d';c.stroke();
  c.beginPath();c.ellipse(0,0,r*1.29,r*.74,0,PI-.97,PI+.97);c.stroke();c.restore();
  // Two moving satellites and fading trails make the direction of flow visible.
  for(let k=0;k<2;k++){
    const a=clock*.84+k*PI;
    for(let n=0;n<18;n++){
      c.beginPath();c.arc(0,0,r*1.09,a-.032*(n+1),a-.032*n);
      c.strokeStyle='rgba(78,204,255,'+(.85-n*.045)+')';c.lineWidth=2.1;c.stroke()
    }
    flare(cos(a)*r*1.09,sin(a)*r*1.09,13,'#6deaffdf')
  }
  const [hx,hy,hz]=proj(hub);
  for(let i=0;i<cities.length;i++){
   const [x,y,z]=proj(cities[i]);
   if(z<.04||Math.hypot(hx-x,hy-y)<r*.064)continue;
   const glint=.5+.5*sin(1.86*pulseTime+i*2.44);
   c.globalAlpha=Math.min(1,z*5)*(.52+.48*glint);
   c.fillStyle=i%5===0?'#ab9dff':'#69e6ff';
   c.beginPath();c.arc(x,y,Math.max(.9,r*.0045)+.45*glint,0,2*PI);c.fill();
   if(glint>.8)ring(x,y,2+glint*1.6,'#68cfff7a',.8);
  }
  c.globalAlpha=1;
  for(let {i,from,points} of routes){
   if(w<500 && i>=18 && i%2)continue;
   const extra=i>=18;
   c.globalAlpha=extra ? .51 : 1;
   const path=points.map(proj),[x,y,z]=proj(from),major=!extra && i%3!==2;
   const pos=(pulseTime*(.23+(i%5)*.05)+i*.618)%1,j=Math.floor(pos*100);
   const color=major?'#4bdcff':'#9684ff';
   line(path,major?1:.77,color+'92');
   if(major)line(path,3.8,'#178bff22');
   // Interpolate between samples to avoid ten-frame-per-second stepping.
   const frac=pos*100-j;
   const tip=path[j].map((v,k)=>v+(path[j+1][k]-v)*frac);
   const [px,py,pz]=tip;
   if(pz>0||px*px+py*py>r*r){
     for(let k=4;k>0;k--)line([...path.slice(Math.max(0,j-3*k),j+1),tip],1.65,'#51ccff46');
     flare(px,py,major?10:7,'#58ecffbe');ring(px,py,1,'white',1.7)
   }
   if(z>0){
    c.globalAlpha=extra ? .82 : 1;
    flare(x,y,r*.06,'#0396ffce');ring(x,y,major?3:2,'#b6f8ff',1.6);ring(x,y,6+2*sin(pulseTime*2+i),'#76eaff8c')
   }
  }
  c.globalAlpha=1;
  if(hz>.12){
    flare(hx,hy,r*.16,'#17ceffb0');flare(hx,hy,14,'#fff');ring(hx,hy,8,'#a8ffff',1.5);
    let q=(pulseTime*.6)%1;ring(hx,hy,13+q*18,'rgba(55,230,255,'+(1-q)*.95+')',1.4)
  }
  c.restore();
  // Each stage has an identifying pulse on the outer ring, away from the
  // terrestrial map. These paths illustrate the distribution of public lists.
  const stops=[-2.24,-.12,2.14], colors=['#6aebff','#72aaff','#b393ff'];
  const loop=(clock/6)%3,step=Math.floor(loop),f=loop-step;
  box.dataset.phase=step;
  const begin=stops[step],end=step===2?stops[0]+PI*2:stops[step+1];
  const angle=begin+(end-begin)*(.5-.5*cos(f*PI));
  const rr=r*1.155;
  for(let k=0;k<3;k++){
   const a=stops[k],b=k===2?stops[0]+PI*2:stops[k+1];
   c.beginPath();c.arc(0,0,rr,a,b);c.strokeStyle=colors[k]+'42';c.lineWidth=1;c.stroke();
   const ix=rr*cos(a),iy=rr*sin(a);
   ring(ix,iy,3,colors[k],2);flare(ix,iy,11,colors[k]+'e6');
   if(k===step)ring(ix,iy,8+13*f,colors[k]+Math.round(220*(1-f)).toString(16).padStart(2,'0'),1);
  }
  c.beginPath();c.arc(0,0,rr,begin,angle);c.strokeStyle=colors[step];c.lineWidth=1.5;c.stroke();
  flare(rr*cos(angle),rr*sin(angle),14,colors[step]+'9f');
  if(label.hidden!==(hz<=.12))label.hidden=hz<=.12;
  if(!label.hidden){
    const lx=Math.min(hx+r*.29,w-x0-label.offsetWidth-6),ly=Math.max(-y0+label.offsetHeight+9,hy-r*.28);
    line([[hx+7,hy-7,1],[Math.min(hx+hy-ly,lx),ly,1],[lx+label.offsetWidth,ly,1]],1.2,'#70eaff');
    label.style.transform='translate3d('+(x0+lx)+'px,'+(y0+ly)+'px,0) translateY(-100%)'
  }
 }
 function resize(){
  w=box.clientWidth;h=box.clientHeight;if(!w||!h)return;
  dpi=Math.min(devicePixelRatio,2);r=Math.min(h*.398,w*.37);x0=w*.505;y0=h*.478;
  canvas.width=w*dpi;canvas.height=h*dpi;n=Math.round(r*2*dpi);
  Object.assign(surface.style,{left:x0-r+'px',top:y0-r+'px',width:r*2+'px',height:r*2+'px'});
  previous=NaN;render()
 }
 const img=new Image();
 function setup(){
   try{texture=makeEarth(img,surface)}catch{const replacement=surface.cloneNode(false);surface.replaceWith(replacement);surface=replacement;texture=rasterEarth(img,replacement)}
   resize()
 }
 img.onload=setup;
 img.onerror=()=>{box.classList.add('fallback')};
 img.src='/ecosystem/earth.webp';
 surface.addEventListener('webglcontextlost',e=>{
   e.preventDefault();
   const copy=surface.cloneNode(false);surface.replaceWith(copy);surface=copy;
   texture=rasterEarth(img,copy);resize()
 });
 const reset=$('rotateBtn');

 function update(){
   pause.setAttribute('aria-label',reduce.matches?window.words.play:window.words.pause);
   pause.title=pause.getAttribute('aria-label');
   pause.querySelector('use').setAttribute('href',reduce.matches?'#play':'#pause');
   reset.title=window.words.reset;
   reset.setAttribute('aria-label',reset.title);
   box.setAttribute('aria-label',window.words.illustration);
   document.documentElement.classList.toggle('motion-off',reduce.matches);
 }
 function setPaused(value){
   if(value===reduce.matches)return;
   if(value)elapsedAtPause=timeNow();
   else epoch=performance.now()-elapsedAtPause;
   reduce.matches=value; update(); render()
 }
 pause.onclick=()=>setPaused(!reduce.matches);
 pref.addEventListener('change',event=>setPaused(event.matches));
 reset.onclick=()=>{cameraStart=timeNow();rotation=releaseAngle=0;render()};
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag===null)return;rotation+=(drag-e.clientX)*.32;drag=e.clientX;render()};
 canvas.onlostpointercapture=()=>{
   drag=null;released=(timeNow()-origin)/1000;
   releaseAngle=rotation=((rotation%360)+540)%360-180
 };
 let visible=true,last=-1000;
 const frame=now=>{
   if(visible&&!document.hidden&&!document.querySelector('dialog[open]')&&!reduce.matches&&now-last>32){
      render();last=now
   }
   requestAnimationFrame(frame)
 };
 new ResizeObserver(resize).observe(box);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting; if(visible)resize()}).observe(box);
 document.addEventListener('translate',()=>{update();resize()});
 resize();update();requestAnimationFrame(frame)
}
globe();

