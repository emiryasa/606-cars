'use client';
import {useState,useRef} from 'react';
import {ArrowUpRight,ChevronLeft,ChevronRight,Fuel,Gauge,CalendarDays,MapPin,Settings2} from 'lucide-react';
import {cars,page} from '../lib/cars';
import {Fav,Nav} from './Site';

const slides=['hilux','yaris','transit'].map(id=>cars.find(c=>c.id===id));
export default function Hero(){
 const [idx,set]=useState(0), start=useRef(0);
 const c=slides[idx];
 const turn=n=>set(i=>(i+n+slides.length)%slides.length);
 return <section className="hero" aria-label="Öne çıkan araçlar" onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{const d=start.current-e.changedTouches[0].clientX;if(Math.abs(d)>65)turn(Math.sign(d))}}>
 <img className={'banner '+c.id} key={c.id} src={'/606/'+c.id+'-wide.webp'} alt="" fetchPriority="high"/>
 <Nav home/>
 <div className="wrap headline" aria-live="polite">
 <div key={c.id} className="intro">
 <div className="eyebrow">{c.soon?'Yakında galerimizde':'Öne çıkan araç'}</div>
 <h1>{c.id==='yaris'?'Toyota Yaris':c.id==='transit'?'Ford Transit':c.name}<span>{c.id==='yaris'?'Cross':c.id==='transit'?'Custom':c.trim}</span></h1>
 <div className="facts"><span><CalendarDays/>{c.year}</span><span><Gauge/>{c.distance}</span><span>{c.engine?<Fuel/>:<Settings2/>}{c.engine||c.trim}</span></div>
 <div className="row buttons"><a className="btn" href={page(c)}>Aracı İncele <ArrowUpRight/></a><Fav car={c}/></div>
 </div></div>
 <div className="wrap row controls">
 <button className="circle" aria-label="Önceki araç" onClick={()=>turn(-1)}><ChevronLeft/></button>
 <button className="circle" aria-label="Sonraki araç" onClick={()=>turn(1)}><ChevronRight/></button>
 <b>0{idx+1}</b><div className="track"><i style={{width:100*(idx+1)/slides.length+'%'}}/></div>03
 <a href="#iletisim"><MapPin/>Alayköy, KKTC</a>
 </div></section>
}
