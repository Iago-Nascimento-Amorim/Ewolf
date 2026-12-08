import {useState,useEffect,useRef} from 'react';
import {D} from './i18n';
import {Beams,Heatwave,GhostFibers} from './components/backgrounds';
import Spark from './Spark';
import './styles.css';
const Mail=<svg viewBox="0 0 48 48"><rect x="3" y="8" width="42" height="32" rx="3"/><path d="M3 10l21 18 21-18M3 38l15-15M45 38L30 23"/></svg>;
const Insta=<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="11"/><circle cx="24" cy="24" r="9"/><circle cx="35" cy="13" r="1.5"/></svg>;
const MAIL='comercial.ewolfcefetrj@gmail.com',IG='https://www.instagram.com/ewolfcefet/';
const nw=s=>s.split('E-Wolf').flatMap((x,i,a)=>i<a.length-1?[x,<span key={i} style={{whiteSpace:'nowrap'}}>E-Wolf</span>]:[x]);
const TOT=5,DEG=360/TOT,calc=()=>Math.round(innerWidth*.41/Math.tan(Math.PI/TOT)*1.75);
export default function App(){
 const [L,setL]=useState('pt'),[cur,setCur]=useState(0),[live,setLive]=useState(0),[menu,setMenu]=useState(false),[tst,setTst]=useState(false),[ready,setReady]=useState(false),[imgs,setImgs]=useState([]);
 const d=D[L],S=useRef([]),st=useRef({idx:0,live:0,r:0,lock:false,menu:false,hov:false}),trk=useRef(),ring=useRef(),hero=useRef();
 st.current.menu=menu;
 const focus=n=>S.current.forEach((el,i)=>{el.classList.toggle('is-focused',i===n);el.classList.toggle('is-orbiting',i!==n)});
 const rotate=idx=>{const s=st.current,R=ring.current;s.idx=idx;const a=-idx*DEG,n=((idx%TOT)+TOT)%TOT;setCur(n);s.live=-1;setLive(-1);
  S.current.forEach(el=>{el.classList.remove('is-focused');el.classList.add('is-orbiting')});
  R.style.transform=`translateZ(-${s.r+420}px) rotateY(${a}deg)`;
  setTimeout(()=>{R.style.transform=`translateZ(-${s.r}px) rotateY(${a}deg)`;focus(n);s.live=n;setLive(n);s.lock=false},950)};
 const goTo=n=>{const s=st.current;if(s.lock)return;let d=(((n-s.idx)%TOT)+TOT)%TOT;if(d>TOT/2)d-=TOT;if(!d)return;s.lock=true;rotate(s.idx+d)};
 useEffect(()=>{
  const s=st.current,E=S.current,pos=()=>{s.r=calc();E.forEach((el,i)=>el.style.transform=`rotateY(${i*DEG}deg) translateZ(${s.r}px)`);ring.current.style.transform=`translateZ(-${s.r}px) rotateY(${-s.idx*DEG}deg)`};pos();focus(0);addEventListener('resize',pos);
  const step=k=>{if(s.menu||s.hov||s.lock)return;s.lock=true;rotate(s.idx+k)};
  const wh=e=>{e.preventDefault();if(Math.abs(e.deltaY)>5)step(e.deltaY>0?1:-1)};
  const kd=e=>{if(/^(ArrowDown|PageDown)$/.test(e.key))step(1);if(/^(ArrowUp|PageUp)$/.test(e.key))step(-1)};
  let ty=0;const ts=e=>ty=e.touches[0].clientY,te=e=>{const v=ty-e.changedTouches[0].clientY;if(Math.abs(v)>50&&!e.target.closest('#trk'))step(v>0?1:-1)};
  addEventListener('wheel',wh,{passive:false});addEventListener('keydown',kd);addEventListener('touchstart',ts,{passive:true});addEventListener('touchend',te);
  const t=setTimeout(()=>setReady(true),2000);
  return()=>{removeEventListener('wheel',wh);removeEventListener('resize',pos);removeEventListener('keydown',kd);removeEventListener('touchstart',ts);removeEventListener('touchend',te);clearTimeout(t)};
 },[]);
 useEffect(()=>{let ok=true;(async()=>{const a=[],ex=['jpg','jpeg','png','webp'],load=u=>new Promise(r=>{const m=new Image();m.onload=()=>r(u);m.onerror=()=>r(0);m.src=u});
   for(let i=1,miss=0;miss<3&&ok;i++){let u=0;for(const x of ex){u=await load(`/images/${i}.${x}`);if(u)break}u?(a.push(u),miss=0):miss++}
   ok&&setImgs(a)})();
  const k=()=>trk.current;let pos=0,raf=0;
  const loop=()=>{const e=k();if(e&&st.current.live===1&&e.scrollWidth>e.clientWidth){const h=(e.scrollWidth+16)/3;if(!e.dataset.i){pos=h;e.dataset.i=1}
   if(Math.abs(e.scrollLeft-pos)>2)pos=e.scrollLeft;if(!e.matches(':hover'))pos+=.6;if(pos>=2*h)pos-=h;if(pos<h)pos+=h;e.scrollLeft=pos}raf=requestAnimationFrame(loop)};
  raf=requestAnimationFrame(loop);return()=>{ok=false;cancelAnimationFrame(raf)}},[]);
 useEffect(()=>{document.documentElement.lang=L},[L]);
 useEffect(()=>{if(ready)setTimeout(()=>hero.current?.querySelectorAll('[begin="indefinite"]').forEach(a=>a.beginElement()),250)},[ready]);
 const reg=i=>el=>S.current[i]=el;
 const toast=()=>{setTst(true);setTimeout(()=>setTst(false),2500)};
 return(<>
 <div id="load" style={{opacity:ready?0:1,pointerEvents:ready?'none':'auto'}}><div><i/></div></div>
 <img id="logo" src="/images/logo.png" alt="E-Wolf" onClick={()=>location.reload()}/>
 <button id="burger" className={menu?'x':''} aria-label="Menu" onClick={()=>setMenu(!menu)} onPointerEnter={e=>{if(e.pointerType==='mouse')st.current.hov=true}} onPointerLeave={()=>st.current.hov=false}><i/><i/><i/></button>
 <nav id="anc" className={cur===0||cur===2?'lt':''}>{d.n.map((t,i)=><a key={i} className={i===cur?'on':''} onClick={()=>{setMenu(false);goTo(i)}}><b>0{i+1}</b><span>{t}</span></a>)}</nav>
 <main className="viewport"><div className="ring" ref={ring}>
  <section className="sec" id="s1" ref={reg(0)}>
   <svg className="hero" ref={hero} viewBox="0 0 1366 768" preserveAspectRatio={innerHeight>innerWidth?'xMidYMax slice':'xMidYMid meet'} style={{overflow:'visible'}}>
    <defs>
     <pattern id="pt" width="300" height="300" patternUnits="userSpaceOnUse"><image href="/images/padrao.jpg" width="300" height="300" preserveAspectRatio="none"/><animateTransform attributeName="patternTransform" type="translate" from="0 0" to="300 300" dur="12s" repeatCount="indefinite"/></pattern>
     
    <linearGradient id="sg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="500" y2="0" spreadMethod="repeat"><stop offset="0" stopColor="#119e41"/><stop offset=".33" stopColor="#00ff56"/><stop offset=".66" stopColor="#125a2b"/><stop offset="1" stopColor="#119e41"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="500 0" dur="5s" repeatCount="indefinite"/></linearGradient>
     <path id="ed" fill="none" d="M-3000 672H0C300 672 488 367 565 238C552 387 620 610 810 768H3000"/>
    </defs>
    <g transform="translate(-340 1100)"><animateTransform begin="indefinite" attributeName="transform" type="translate" from="-340 1100" to="0 0" dur="2.4s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".22 .8 .3 1"/><path d="M565 238C488 367 300 672 0 672H-3000V2000H3000V768H810C620 610 552 387 565 238Z" fill="url(#pt)" stroke="none"/><g fill="none" stroke="url(#sg)" strokeLinejoin="round" strokeLinecap="round"><use href="#ed" strokeWidth="14" opacity=".12"/><use href="#ed" strokeWidth="9" opacity=".2"/><use href="#ed" strokeWidth="5" opacity=".4"/><use href="#ed" strokeWidth="3"/></g><image href="/images/carro.png" x="490" y="78" width="150" height="320" transform="rotate(18 565 238)"/></g>
   </svg>
   <div className={'hero-tx'+(ready?' go':'')}><div className="r"><h1 className="gt">E-Wolf</h1></div><p className="t r">{nw(d.p1)}</p></div></section>
  <section className="sec" id="s2" ref={reg(1)}><div className="bg"><GhostFibers glowColor="#119e41" secondaryColor="#119e41" lineColor="#00ff56" paused={live!==1} mouseInteraction={live===1} dpr={1}/></div>
   <h2 className="rv d1">{d.t2}</h2><p className="t rv d2">{nw(d.p2)}</p>
   <div id="car" className="rv d3"><div id="trk" ref={trk}>{[...imgs,...imgs,...imgs].map((i,j)=><img key={j} src={i} alt=""/>)}</div></div></section>
  <section className="sec" id="s3" ref={reg(2)}><Spark active={live===2}/><div className="tx"><h2 className="rv d1">{d.t3}</h2><p className="rv d2">{nw(d.p3)}</p></div></section>
  <section className="sec" id="s4" ref={reg(3)}><div className="bg"><Heatwave colors={['#119e41','#00ff56','#181859','#fd0001','#ffd901']} paused={live!==3} mouseInteraction={live===3} dpr={1}/></div>
   <h2 className="rv d1">{d.t4}</h2><p className="t rv d2">{nw(d.p4)}</p><div className="lg rv d3"><div className="gl"><img src="/images/shell.png" alt="Shell"/></div><div className="gl"><img src="/images/btc.png" alt="BTC"/></div></div></section>
  <section className="sec" id="s5" ref={reg(4)}><div className="bg"><Beams color="#119e41" paused={live!==4} mouseInteraction={live===4} dpr={1}/></div>
   <h2 className="rv d1">{d.t5}</h2><p className="t rv d2">{nw(d.p5)}</p>
   <div id="ct" className="rv d3"><span>{d.ct}</span><a href={`mailto:${MAIL}`}>{Mail}</a><a href={IG} target="_blank" rel="noreferrer">{Insta}</a></div></section>
 </div></main>
 <div id="menu" className={menu?'on':''}><h1>{d.m1}</h1><h3>{d.m2}</h3>
  <div><b>{d.em}</b> <a className="lk" href={`mailto:${MAIL}`}>{MAIL}</a></div>
  <div><b>Instagram -</b> <a className="lk" href={IG} target="_blank" rel="noreferrer">@ewolfcefet</a></div>
  <h3>{d.m3}</h3><a className="lk" id="ps" onClick={toast}>{d.ps} ↗</a>
  <div id="lang">{[['en','English'],['pt','Português'],['es','Español']].map(([k,n])=><span key={k} className={L===k?'on':''} onClick={()=>setL(k)}>{n}</span>)}</div></div>
 <div id="toast" className={tst?'on':''}>{d.ts}</div>
 </>);
}
