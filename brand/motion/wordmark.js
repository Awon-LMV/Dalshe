(()=>{
const faces=[["M0 1H14 C14 6 14.5 15 15 20 H28 C43 20 54 27.5 54 39 C54 52 42.2 60 27.7 60 H0 C.7 43 .6 16 0 1Z M15 31.7 C15.2 36 15 43.5 14.5 48.3 H27 C34 48.3 39.5 45 39.5 39.5 C39.5 34 34.5 31.7 27 31.7Z","M0 1H14 C14 6 18 12 20 18 C22 24 22 27 22 31 C22 35 21 41 18 47.5 H35 C38 42 40 36 40 31 C40 26 40 23 37 17 C34 11 31 6 31 1 H45 C45 6 49 12 52 18 C55 24 55 27 55 31 C55 36 53 42 50 47.5 H67 C70 43 73 37 73 31 C73 26 72 22 69 17 C66 12 62 6 62 1 H76 C76 6 81 12 84 17 C87 22 89 27 89 31 C89 36 87 41 84 46 C81 51 78 55 78 60 H0 C0 55 3 48 5 43 C7 38 7 35 7 31 C7 27 7 23 5 18 C3 13 0 6 0 1 Z","M28.2 35.1 C28.2 44 33.8 49.2 43.3 49.2 C50.8 49.2 56.8 46.6 62.3 41 L74.5 46 C65.8 56.9 54.6 61 40.3 61 C28.3 61 20.9 57 16.8 51 C13.1 45.6 12.2 38 12.9 30.5 C13.6 23 14.3 17 18.3 11 C20.6 7.4 23.6 4.65 27.34 2.8 C31.08 .95 35.55 0 40.8 0 C59.8 0 75.8 13.2 77.8 30.5 L78.3 35.1 Z M28.3 24.8 H60.8 C57.5 16 50.9 11.6 41.8 11.6 C33.6 11.6 29.3 16.1 28.3 24.8 Z"],["M0 1H14 C14 6 15.4 15 16.4 20 H29 C43 20 57.8 26.4 57.8 37.5 C57.8 49.4 42.5 60 28 60 H0 C2 44 2 17 0 1Z M16.8 31.7 C17 36 16.3 43.5 15.2 48.3 H27 C34 48.3 42.7 44.1 42.7 38.6 C42.7 34 36.3 31.7 28.5 31.7Z","M1.8 1H15.8 C15.8 7 21.8 11 24.8 17 C27.8 22 28.8 25 28.8 30 C28.8 36 24.8 42 21.8 47.5 H38.8 C41.8 43 47.8 37 47.8 31 C47.8 26 45.8 22 42.8 18 C38.8 12 32.8 7 32.8 1 H46.8 C46.8 6 53.8 11 58.8 17 C62.8 22 63.8 26 63.8 31 C63.8 37 57.8 43 53.8 47.5 H70.8 C75.8 43 82.8 38 82.8 32 C82.8 27 79.8 23 75.8 18 C70.8 12 63.8 7 63.8 1 H77.8 C77.8 6 85.8 11 91.8 17 C96.8 22 100.8 27 100.8 32 C100.8 37 96.8 43 90.8 48 C84.8 53 81.8 56 81.8 60 H1.8 C1.8 55 4.8 49 8.8 43 C11.8 38 13.8 35 13.8 30 C13.8 26 12.8 22 9.8 17 C6.8 12 1.8 7 1.8 1 Z","M42.4 35.1 C40.8 43.9 45.3 49.2 54.9 49.2 C63.8 49.2 71.3 46.6 77.8 40.7 L103.3 45 C85.8 56.8 66.8 61 49.8 61 C36.8 61 29.4 57.5 26.8 51.9 C24.1 46 27 38.8 27 31 C27 24 24.5 20 24.5 14 C24.5 10.1 26 7.1 28.8 4.8 C32.7 1.6 38 0 45.8 0 C67.8 0 90.6 12.1 95 30.5 L96.2 35.1 Z M42.5 24.8 H74.3 C69 16.2 59.9 11.6 50.3 11.6 C41.3 11.6 40.2 16.5 42.5 24.8 Z"],["M0 1H14 C14 6 15 14 17 20 H30 C45 20 62 25 62 35 C62 46.5 45 60 29 60 H0 C0 45 0 16 0 1Z M17 31.7 C14.5 37 14.5 42 14.5 48.3 H28 C34 48.3 42 39 42 35 C42 32.2 38 31.7 31 31.7Z","M1.8 1H15.8 C15.8 7 36.8 12 36.8 19 C36.8 23 30.8 27 28.8 31 C26.8 37 25.8 42 21.8 47.5 H36.8 C40.8 43 43.8 40 43.8 35 C43.8 28 54.8 24 54.8 19 C54.8 13 33.8 7 32.8 1 H46.8 C47.8 6 67.8 10 67.8 17 C67.8 21 62.8 23 62.8 27 C62.8 32 87.8 36 55.8 47.5 H84.8 C97.8 43 104.8 40 85.8 33 C66.8 26 80.8 22 80.8 16 C80.8 11 69.8 6 67.8 1 H85.8 C92.8 4 101.8 8 101.8 12 C101.8 16 94.8 20 94.8 24 C94.8 30 118.8 34 118.8 41 C118.8 47 92.8 54 85.8 60 H6.8 C2.8 58 3.8 54 6.8 49 C10.8 43 13.8 37 15.8 31 C17.8 26 18.8 24 18.8 21 C18.8 14 1.8 10 1.8 1 Z","M57.1 35.1 C65.1 38 65.1 49 74.1 49 C84.1 49 96.1 46 96.1 42 L139.1 47 C110.1 56 76.1 57 61.1 61 C53.1 63 40.1 60 36.1 57 C32.1 53 56.1 47 50.1 40 C43.1 33 27.1 30 27.1 24 C27.1 18 49.1 14 44.1 5 C41.1 -3 63.1 -1 76.1 1 C118.1 7 97.1 18 115.1 30 L124.1 35.1 Z M45.1 24.8 H91.1 C98.1 18 90.1 12 77.1 12 C67.1 12 46.1 17 45.1 24.8 Z"]],num=/-?(?:[0-9]*\.)?[0-9]+/g,values=faces.map(face=>face.map(path=>path.match(num).map(Number)));
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),pointer=matchMedia('(hover: hover)');
const ease=t=>t*t*(3-2*t);
document.querySelectorAll('a.word').forEach((a,i)=>{
  const tail=[...a.querySelectorAll('svg path')].slice(-3);
  let frame=0,level=2,over=false,focus=false;
  function paint(value){
    level=Math.min(3,Math.max(1,value));
    const k=level<=2?0:1, fraction=level-1-k;
    tail.forEach((node,j)=>{
      const lo=values[k][j],hi=values[k+1][j];
      let ix=0;
      const d=Number.isInteger(level)?faces[level-1][j]:faces[k][j].replace(num,()=>{let p=ix++;return +(lo[p]+fraction*(hi[p]-lo[p])).toFixed(3)});
      node.setAttribute('d',d);
    });
  }
  function animate(duration,fn){
    cancelAnimationFrame(frame);
    if(reduce.matches){paint(2);return}
    const start=performance.now();
    function draw(now){
      let t=Math.min(1,Math.max(0,(now-start)/duration));
      paint(fn(t));
      if(t<1) frame=requestAnimationFrame(draw);
    }
    draw(start);
  }
  function update(){
    const goal=over||focus?3:2,from=level;
    animate(goal===3?390:530,t=>from+(goal-from)*ease(t));
  }
  a.addEventListener('pointerenter',ev=>{if(pointer.matches&&ev.pointerType!=='touch'){over=true;update()}});
  a.addEventListener('pointerleave',()=>{if(over){over=false;update()}});
  a.addEventListener('focus',()=>{if(a.matches(':focus-visible')){focus=true;update()}});
  a.addEventListener('blur',()=>{if(focus){focus=false;update()}});
  reduce.addEventListener('change',update);
  if(!i&&!reduce.matches) animate(1360,t=>t<.12?1:t<.55?1+2*ease((t-.12)/.43):3-ease((t-.55)/.45));
});
})();
