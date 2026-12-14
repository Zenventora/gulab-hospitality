/* Gulab Hospitality snowfall: lightweight, responsive, non-interactive overlay. */
(()=>{
  'use strict';
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const saveData=!!(navigator.connection&&navigator.connection.saveData);
  if(motion.matches||saveData||!document.body)return;

  const canvas=document.createElement('canvas');
  canvas.className='gh-snowfall-canvas';
  canvas.setAttribute('aria-hidden','true');
  canvas.setAttribute('role','presentation');
  const ctx=canvas.getContext('2d',{alpha:true,desynchronized:true});
  if(!ctx)return;
  document.body.appendChild(canvas);

  let width=0,height=0,dpr=1,flakes=[],raf=0,last=0,resizeRaf=0,active=true;
  const rand=(min,max)=>Math.random()*(max-min)+min;
  const count=()=>window.innerWidth<=600?34:window.innerWidth<=1024?58:88;

  function makeFlake(initial){
    const radius=rand(1.3,4.1);
    return {
      x:rand(0,Math.max(1,width)),
      y:initial?rand(-height, height):rand(-35,-5),
      radius,
      speed:rand(.62,1.58),
      drift:rand(-.38,.38),
      phase:rand(0,Math.PI*2),
      opacity:rand(.46,.88),
      crystal:radius>2.25&&Math.random()>.42
    };
  }
  function resize(){
    dpr=Math.min(window.devicePixelRatio||1,1.35);
    width=Math.max(1,window.innerWidth);
    height=Math.max(1,window.innerHeight);
    canvas.width=Math.round(width*dpr);
    canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    flakes=Array.from({length:count()},()=>makeFlake(true));
  }
  function drawFlake(f){
    ctx.globalAlpha=f.opacity;
    ctx.fillStyle='#fff';
    if(f.crystal){
      ctx.save();
      ctx.translate(f.x,f.y);
      ctx.rotate(f.phase);
      ctx.strokeStyle='rgba(255,255,255,.9)';
      ctx.lineWidth=1.05;
      ctx.beginPath();
      for(let arm=0;arm<3;arm++){
        const a=arm*Math.PI/3;
        const dx=Math.cos(a)*f.radius*2.25;
        const dy=Math.sin(a)*f.radius*1.95;
        ctx.moveTo(-dx,-dy);ctx.lineTo(dx,dy);
      }
      ctx.stroke();
      ctx.restore();
    }else{
      ctx.beginPath();
      ctx.arc(f.x,f.y,f.radius,0,Math.PI*2);
      ctx.fill();
    }
  }
  function frame(now){
    if(!active||document.hidden){raf=0;return}
    if(now-last<32){raf=requestAnimationFrame(frame);return}
    const delta=Math.min(2,(now-last||16.7)/16.7);
    last=now;
    ctx.clearRect(0,0,width,height);
    for(const f of flakes){
      f.phase+=.003*delta;
      f.x+=Math.sin(f.phase)*f.drift*delta;
      f.y+=f.speed*delta;
      if(f.y>height+8){Object.assign(f,makeFlake(false));f.y=-8}
      if(f.x<-8)f.x=width+8;
      if(f.x>width+8)f.x=-8;
      drawFlake(f);
    }
    ctx.globalAlpha=1;
    raf=requestAnimationFrame(frame);
  }
  function start(){
    if(!active||document.hidden||raf)return;
    last=0;
    raf=requestAnimationFrame(frame);
  }
  function stop(){
    if(raf)cancelAnimationFrame(raf);
    raf=0;
    ctx.clearRect(0,0,width,height);
  }
  function scheduleResize(){
    if(resizeRaf)return;
    resizeRaf=requestAnimationFrame(()=>{resizeRaf=0;resize();});
  }

  resize();
  start();
  window.addEventListener('resize',scheduleResize,{passive:true});
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  motion.addEventListener?.('change',event=>{
    if(event.matches){active=false;stop();canvas.remove();window.removeEventListener('resize',scheduleResize)}
  });
})();