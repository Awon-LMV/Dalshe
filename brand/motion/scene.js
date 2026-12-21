// One optical field. Each channel uses the current selections, never the previous frame.
const Scene={init(){
 const root=document.querySelector('.sculpt'),img=root.querySelector('img'),screen=root.querySelector('canvas'),ctx=screen.getContext('2d');
 const w=screen.width,h=screen.height, reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const pixels=ctx.createImageData(w,h),D=pixels.data;
 const bands=new Float32Array(w*h*5);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const X=(x+.5)/w-.5,Y=(y+.5)/h,dx=X+.085*Math.sin(13*Y+.6),dy=Y+.045*Math.sin(6*X+7*Y),k=(y*w+x)*5;
  const g=(a,b,c,d)=>Math.exp(-(((dx-a)/c)**2+((dy-b)/d)**2));
  // Keep the warm source above the waist, with a soft reflection along the sleeve.
  const glow=(x0,y0,rx,ry)=>Math.exp(-(((X-x0)/rx)**2+((Y-y0+.12*(X-x0))/ry)**2));
  bands[k]=.22+.78*g(-.15,.33,.23,.26)+.4*g(.11,.76,.19,.3);
  bands[k+1]=.08+1.12*glow(.13,.21,.24,.155)+.4*glow(.24,.32,.115,.15);
  bands[k+2]=glow(-.138,.32,.162,.126);
  bands[k+3]=glow(.126,.207,.158,.092);
  bands[k+4]=.08+.68*glow(.02,.245,.31,.16);
 }
 let previous=[0,0,0],target=[0,0,0],current=[0,0,0],started,frame;
 function paint(v){
  const [a,b,extra]=v,sum=a+b+extra,power=1-Math.exp(-sum*1.35);
  if(!power){ctx.clearRect(0,0,w,h);return}
  const blue=(a+.5*extra)/sum,amber=1-blue;
  for(let i=0,k=0;i<D.length;i+=4,k+=5){
   const cold=blue*bands[k],warm=amber*bands[k+1],intensity=cold+warm;
   const c=cold+Math.sqrt(blue)*bands[k+2]*3.6,t=warm+Math.sqrt(amber)*bands[k+3]*4.25;
   const mix=t/(c+t);
   const core=(blue*bands[k+2]+amber*bands[k+3])*.72+.085*extra*bands[k+4];
   D[i]=28+225*mix+core*230;D[i+1]=100+5*mix+core*146;D[i+2]=255-235*mix+core*82;
   D[i+3]=Math.min(242,(119*blue+amber*(29+87*Math.min(1,bands[k+1]))+108*intensity+25*core)*power)
  }
  ctx.putImageData(pixels,0,0);
 }
 function tick(t){
  const u=Math.min(1,Math.max(0,(t-started)/600)),v=u*u*(3-2*u);
  current=previous.map((p,i)=>p+(target[i]-p)*v);paint(current);
  if(u<1)frame=requestAnimationFrame(tick)
 }
 function update(state){
  const a=state.sel.interests.size,b=state.sel.expect.size,extra=(state.story.trim()?1:0)+state.sel.comfort.size*.6;
  if(target[0]===a&&target[1]===b&&target[2]===extra)return;
  target=[a,b,extra];let sum=a+b+extra;
  root.dataset.light=a+':'+b;
  root.style.setProperty('--blue-power',sum?Math.min(.94,Math.sqrt((a+extra*.5)/sum)*.91):.12);
  root.style.setProperty('--amber-power',sum?Math.min(.95,Math.sqrt((b+extra*.5)/sum)*.88):.05);
  root.style.setProperty('--spread',sum?Math.min(1.17,.92+.046*sum):.8);
  cancelAnimationFrame(frame);previous=current.slice();started=performance.now();
  if(reduce.matches){current=target.slice();paint(target)}else frame=requestAnimationFrame(tick)
 }
 function mask(){let s='url("'+img.src+'")';screen.style.maskImage=s;screen.style.webkitMaskImage=s}
 mask();window.stage={update,setGather:v=>root.classList.toggle('gather',v)}
}}
