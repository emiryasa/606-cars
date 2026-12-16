'use client';
import {useState,useEffect,useRef} from 'react';
import {Search,SlidersHorizontal,ArrowUpRight,ArrowLeftRight,X,Check,LayoutGrid,CarFront,Truck,Van,Tractor,Heart} from 'lucide-react';
import {cars,price,pick,specs,page,categories} from '../lib/cars';
import {useFavs} from '../lib/favs';
import {Fav} from './Site';

const empty={type:'Tümü',q:'',sort:'',max:0};
const icons=[LayoutGrid,CarFront,Truck,Van,Tractor,Heart];
export default function Listing(){
 const [filters,set]=useState(empty),[more,expand]=useState(false),[chosen,select]=useState([]);
 const favs=useFavs(), dialog=useRef(null);
 const list=pick({...filters,favs});
 const update=patch=>set(old=>({...old,...patch}));
 useEffect(()=>{
   const saved=()=>set({...empty,type:'Favoriler'});
   const sync=()=>{
     if(location.hash==='#favoriler')saved();
     if(location.hash==='#araclar')set(empty);
   };
   sync();
   window.addEventListener('hashchange',sync);
   window.addEventListener('show-favs',saved);
   return ()=>{window.removeEventListener('hashchange',sync);window.removeEventListener('show-favs',saved)};
 },[]);
 return <main className="wrap" id="araclar">
 <div id="favoriler"/>
 <div className="row heading"><h2>Araçlarımız <small aria-live="polite">{list.length}</small></h2>
 <label className="search"><Search/><input type="search" placeholder="Marka veya model ara" aria-label="Araç ara" value={filters.q} onChange={e=>update({q:e.target.value})}/></label>
 <button className="line btn" aria-expanded={more} onClick={()=>expand(!more)}><SlidersHorizontal/>Filtrele{(filters.max||filters.sort)?' •':''}</button>
 </div>
 {more&&<div className="row filters">
 <select aria-label="Bütçe" value={filters.max} onChange={e=>update({max:+e.target.value})}><option value={0}>Tüm fiyatlar</option>{[16000,18000,20000].map(n=><option key={n} value={n}>{price({price:n})} ve altı</option>)}</select>
 <select aria-label="Sıralama" value={filters.sort} onChange={e=>update({sort:e.target.value})}><option value="">Önerilen sıra</option><option value="up">Önce düşük fiyat</option><option value="down">Önce yüksek fiyat</option><option value="year">En yeni model</option></select>
 <button onClick={()=>set(empty)}>Temizle</button></div>}
 <div className="tabs">{[...categories,'Favoriler'].map((t,i)=>{const Icon=icons[i];return <button key={t} aria-pressed={t===filters.type} onClick={()=>update({type:t})}><Icon/>{t}</button>})}</div>
 <div className="grid">{list.map(c=>{
 const active=chosen.includes(c);
 return <article key={c.id}>
 <a href={page(c)}>
 <div className="photo"><img alt={c.name} src={'/606/'+c.id+'.webp'} loading="lazy"/>{c.soon&&<strong>Yakında</strong>}</div>
 <div className="caption"><h3>{c.name} <ArrowUpRight/></h3><p>{[c.year,c.distance||c.capacity,c.gear||c.engine||c.trim].join('  ·  ')}</p></div>
 </a>
 <Fav car={c}/>
 <div className="row cost"><a href={page(c)}>{price(c)}</a><button disabled={!active&&chosen.length>=3} aria-pressed={active} onClick={()=>select(active?chosen.filter(x=>x!==c):[...chosen,c])}>{active?<Check/>:<ArrowLeftRight/>}Karşılaştır</button></div>
 </article>})}</div>
 {!list.length&&<div className="empty"><p>{filters.type==='Favoriler'&&!favs.length?'Kalp simgesine dokunarak araçları favorilerinize ekleyebilirsiniz.':'Bu filtrelere uygun araç bulunamadı.'}</p><button className="btn" onClick={()=>set(empty)}>Tüm araçları göster</button></div>}
 {chosen.length>0&&<div className="row tray"><span>{chosen.length===1?'Bir araç daha seçin':chosen.length+' araç'}</span><button className="btn" disabled={chosen.length<2} onClick={()=>dialog.current.showModal()}>Karşılaştır</button><button aria-label="Seçimi temizle" onClick={()=>select([])}><X/></button></div>}
 <dialog ref={dialog} aria-label="Araç karşılaştırması"><button className="close" aria-label="Kapat" onClick={()=>dialog.current.close()}><X/></button>
 {chosen.length>0&&<table><thead><tr><th/>{chosen.map(c=><th key={c.id}><a href={page(c)}><img src={'/606/'+c.id+'.webp'} alt=""/>{c.name}</a></th>)}</tr></thead>
 <tbody>{[['Fiyat',price],...specs(chosen[0]).map(([k],i)=>[k,c=>specs(c)[i][1]])].map(([k,read])=><tr key={k}><th>{k}</th>{chosen.map(c=><td key={c.id}>{read(c)||'—'}</td>)}</tr>)}</tbody></table>}
 </dialog>
 </main>
}
