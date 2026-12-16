import {notFound} from 'next/navigation';
import {Nav,Bottom,Fav} from '../../../components/Site';
import {DriveForm} from '../../../components/Forms';
import Gallery from '../../../components/Gallery';
import {cars,page,price,ask,post,specs} from '../../../lib/cars';
import {ArrowLeft,ArrowUpRight,Check} from 'lucide-react';

export const dynamicParams=false;
export const generateStaticParams=()=>cars.map(({id})=>({id}));
const find=async params=>{const {id}=await params;return cars.find(c=>c.id===id)||notFound()};
export async function generateMetadata({params}){
 const c=await find(params);
 return {title:c.year+' '+c.name+' '+c.trim+' | 606 Cars & Logistic'};
}
export default async function Detail({params}){
 const c=await find(params);
 const shots=[{view:'Temsili görsel',src:'/606/'+c.id+'.webp',alt:c.name},{view:'Orijinal ilan',src:'/606/'+c.id+'.jpg',alt:c.name+' Instagram ilanı'}];
 return <><Nav/><main className="wrap detail"><a className="back" href="/#araclar"><ArrowLeft/>Araçlara dön</a>
 <div className="duo"><Gallery shots={shots}/>
 <section><div className="eyebrow">{c.soon?'Yakında galerimizde':c.type}</div>
 <h1>{c.name}</h1><p>{c.trim}</p>
 {c.price&&<h2>{price(c)}</h2>}
 <div className="row buttons"><a href={ask(c)} className="btn">WhatsApp’tan sor <ArrowUpRight/></a><Fav car={c}/></div>
 <a className="back" href={post(c)} target="_blank" rel="noopener">Instagram ilanını aç <ArrowUpRight/></a>
 <dl>{specs(c).filter(([,v])=>v).map(([k,v])=><div className="row" key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
 <div className="features">{c.features.map(f=><span key={f}><Check/>{f}</span>)}</div>
 <details><summary>Görüşme talep et</summary><DriveForm name={c.name}/></details>
 </section></div>
 <h2>Diğer araçlar</h2><div className="grid">{cars.filter(x=>x!==c).sort((a,b)=>(b.type===c.type)-(a.type===c.type)).slice(0,3).map(x=><article key={x.id}><a href={page(x)}><img src={'/606/'+x.id+'.webp'} alt=""/><h3 className="caption">{x.name}<ArrowUpRight/></h3></a></article>)}</div>
 </main><Bottom/></>
}
