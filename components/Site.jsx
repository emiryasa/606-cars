'use client';
import {useState} from 'react';
import {Heart,MapPin,Menu,X,Phone,ArrowUpRight} from 'lucide-react';
import {phone,instagram,wa} from '../lib/cars';
import {useFavs,toggleFav} from '../lib/favs';

export function Logo(){
 return <a className="logo" href="/" aria-label="606 Cars & Logistic">
 <svg viewBox="0 0 154 55" fill="currentColor" aria-hidden="true">
 <path d="M9 19l4-5h17l9-10q3-3 9-3h60q6 0 9 4l8 9h17l4 5h-25l-10-11q-1-2-6-2H49q-4 0-6 2L33 19Z"/>
 <g transform="translate(10 23) skewX(-16)" fillRule="evenodd">
 {[0,98].map(x=><path key={x} transform={'translate('+x+')'} d="M45 0H11Q0 0 0 11V23Q0 31 10 31H34Q45 31 45 22V18Q45 11 36 11H10Q10 7 15 7H45ZM10 18H35V21Q35 24 31 24H14Q10 24 10 21Z"/>)}
 <path d="M60 0H84Q94 0 94 9V21Q94 31 83 31H59Q49 31 49 22V10Q49 0 60 0ZM64 7Q59 7 59 12V20Q59 24 64 24H79Q84 24 84 19V11Q84 7 79 7Z"/>
 </g></svg><span>ALTIYÜZALTI CARS & LOGISTIC</span></a>
}
export function Fav({car}){
 const on=useFavs().includes(car.id);
 return <button className="circle fav" aria-label={car.name+(on?' favorilerden çıkar':' favorilere ekle')} aria-pressed={on} onClick={()=>toggleFav(car.id)}><Heart fill={on?'currentColor':'none'}/></button>
}
export function Nav({home}){
 const [open,set]=useState(false), count=useFavs().length;
 return <header><div className="wrap row">
 <Logo/>
 <nav className={open?'open':''} onClick={()=>set(false)}>
 <a className={home?'active':''} href="/">Ana Sayfa</a><a href="/#araclar">Araçlarımız</a><a href="/#lojistik">Lojistik</a><a href="/#hakkimizda">Hakkımızda</a><a href="#iletisim">İletişim</a>
 </nav>
 <div className="row actions">
 <a className="saved" aria-label="Favorilerim" href="/#favoriler" onClick={()=>{set(false);window.dispatchEvent(new Event('show-favs'))}}><Heart/>{count>0&&<b>{count}</b>}</a>
 <a className="call" href="tel:+905488200001" aria-label={phone}><Phone/>{phone}</a>
 <button className="menu" aria-label="Menü" aria-expanded={open} onClick={()=>set(!open)}>{open?<X/>:<Menu/>}</button>
 </div></div></header>
}
export function Bottom(){
 return <footer id="iletisim"><div className="wrap">
 <div className="row"><Logo/><a href="tel:+905488200001"><Phone/>{phone}</a><a href={wa('Merhaba 606 Cars, bilgi alabilir miyim?')}>WhatsApp <ArrowUpRight/></a><a href={instagram}>@606cars <ArrowUpRight/></a>
 <a href="https://www.google.com/maps/search/?api=1&query=Alayk%C3%B6y+%C3%87emberi+G%C3%BCzelyurt+Anayolu+KKTC" target="_blank" rel="noopener"><MapPin/>Güzelyurt Anayolu, Alayköy Çemberi yanı</a></div>
 <p>606 Cars & Logistic · Demo sunumu. Vitrin ve kart görselleri temsilidir. İlanlar @606cars paylaşımlarından alınmıştır. Güncel fiyat ve stok için lütfen iletişime geçin.</p></div></footer>
}
