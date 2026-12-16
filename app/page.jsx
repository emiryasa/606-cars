import Hero from '../components/Hero';
import Listing from '../components/Listing';
import {Bottom} from '../components/Site';
import {Suspense} from 'react';
import {SeekForm,SellForm} from '../components/Forms';
import {wa,instagram} from '../lib/cars';
import {ArrowUpRight} from 'lucide-react';

export default function Home(){
 return <>
 <Hero/>
 <Listing/>
 <section className="wrap split" id="lojistik">
 <div><div className="eyebrow">606 Logistic</div><h2>Araç taşıma</h2><p>Taşımak istediğiniz aracın modelini, çıkış noktasını ve varış adresini paylaşın. Güzergâh ve teslimat seçeneklerini birlikte değerlendirelim.</p>
 <a className="btn" href={wa('Merhaba, araç taşıma seçenekleri hakkında bilgi almak istiyorum.\nAraç: \nÇıkış: \nVarış: ')}>Lojistik bilgisi al <ArrowUpRight/></a></div>
 <div id="hakkimizda"><div className="eyebrow">Hakkımızda</div><h2>606 Cars & Logistic</h2><p>Alayköy Çemberi yanındaki galerimizde Japon binek otomobillerinden ticari araçlara, 4×4 modellerden iş makinelerine kadar farklı araçları inceleyebilirsiniz.</p>
 <a className="btn line" href={instagram}>Instagram’da takip et <ArrowUpRight/></a></div></section>
 <section className="wrap requests">
 <details id="sat"><summary>Aracımı satmak veya takas etmek istiyorum</summary><Suspense><SellForm/></Suspense></details>
 <details id="bul"><summary>Aradığım aracı bulamadım</summary><SeekForm/></details>
 </section>
 <Bottom/></>
}
