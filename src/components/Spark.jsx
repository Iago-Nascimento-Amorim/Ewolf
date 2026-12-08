import {useEffect,useRef} from 'react';
export default function Spark({active}){
 const ref=useRef(),on=useRef(active),wk=useRef();
 useEffect(()=>{
  const cv=ref.current,c=cv.getContext('2d'),mk=()=>document.createElement('canvas'),dk=mk(),gr=mk(),tp=mk();
  const A=new Image,B=new Image,p={x:0,y:0,tx:0,ty:0,on:false};let n=0,raf=0,R=200;
  A.src='/images/sparky_preto.jfif';B.src='/images/sparky_verde.png';
  const size=()=>{const por=innerHeight>innerWidth,a=(A.width||500)/(A.height||850);
   const w=por?Math.min(innerWidth*.9,innerHeight*.25):innerWidth*.54,h=w/a;cv.style.top=por?'auto':'';cv.style.bottom=por?(innerHeight*.04-.235*h)+'px':'';cv.style.transform=por?'translateX(-50%)':'';
   [cv,dk,gr,tp].forEach(e=>{e.width=w;e.height=h});dk.getContext('2d').drawImage(A,0,0,w,h);gr.getContext('2d').drawImage(B,0,0,w,h);
   R=w*.3;p.x=p.tx=w/2;p.y=p.ty=h/2};
  const draw=()=>{p.x+=(p.tx-p.x)*.2;p.y+=(p.ty-p.y)*.2;c.clearRect(0,0,cv.width,cv.height);c.drawImage(dk,0,0);
   if(p.on){const t=tp.getContext('2d');t.globalCompositeOperation='source-over';t.clearRect(0,0,tp.width,tp.height);
    t.filter='brightness(2) drop-shadow(0 0 8px #119e41)';t.drawImage(gr,0,0);t.filter='none';
    const g=t.createRadialGradient(p.x,p.y,0,p.x,p.y,R);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.5,'rgba(0,0,0,.8)');g.addColorStop(1,'rgba(0,0,0,0)');
    t.globalCompositeOperation='destination-in';t.fillStyle=g;t.fillRect(0,0,tp.width,tp.height);c.drawImage(tp,0,0)}
   raf=on.current?requestAnimationFrame(draw):0};
  const go=()=>{if(++n===2){size();draw()}};A.onload=B.onload=go;
  const rs=()=>n===2&&size();addEventListener('resize',rs);
  const up=e=>{const r=cv.getBoundingClientRect(),q=e.touches?e.touches[0]:e;p.tx=q.clientX-r.left;p.ty=q.clientY-r.top;p.on=true};
  const off=()=>p.on=false;
  cv.addEventListener('mousemove',up);cv.addEventListener('mouseleave',off);cv.addEventListener('touchmove',up,{passive:true});cv.addEventListener('touchstart',up,{passive:true});cv.addEventListener('touchend',off);
  wk.current=()=>{if(!raf&&n===2)raf=requestAnimationFrame(draw)};
  return()=>{cancelAnimationFrame(raf);removeEventListener('resize',rs)};
 },[]);
 useEffect(()=>{on.current=active;if(active)wk.current?.()},[active]);
 return <canvas id="cv" ref={ref}/>;
}
