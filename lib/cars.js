export const instagram = 'https://www.instagram.com/606cars/';
export const phone = '0548 820 00 01';
export const wa = text => 'https://wa.me/905488200001?text=' + encodeURIComponent(text);
export const ask = c => wa(`Merhaba 606 Cars, ${c.year} ${c.name} için güncel fiyat ve stok bilgisi alabilir miyim?`);
export const page = c => '/arac/' + c.id;
export const post = c => instagram + 'p/' + c.post + '/';
export const price = c => c.price ? '£' + c.price.toLocaleString('tr-TR') : 'Fiyat sor';
export const categories = ['Tümü', 'Binek', 'SUV & Pick-up', 'Ticari', 'İş Makineleri'];
const [,passenger,suv,van,machine] = categories;

export const cars = [
  {id:'yaris', name:'Toyota Yaris Cross', trim:'Z Paket', type:suv, year:2025, distance:'2.850 km', engine:'1.5 Benzin', gear:'Otomatik', soon:true, post:'DgAu-orimck', features:['Modellista gövde kiti','Toyota Safety Sense','Şerit takibi','Hız sabitleyici','18 inç alaşım jant','Otomatik klima']},
  {id:'transit', name:'Ford Transit Custom', trim:'Yüksek Tavan', type:van, year:2021, distance:'118.340 mil', price:19800, post:'DgFBmg0CgX2', features:['Yüksek tavan','Sökülebilir raf sistemi','Geri görüş kamerası','Klima','3 kişilik kabin']},
  {id:'swift', name:'Suzuki Swift', trim:'XG Paket', type:passenger, year:2024, distance:'3.340 km', engine:'1.2 Benzin', gear:'Otomatik', price:17800, post:'DgAui2giV_Z', features:['Şerit takibi','Anahtarsız giriş','Geri görüş kamerası','Apple CarPlay','Android Auto','Hız sabitleyici']},
  {id:'hilux', name:'Toyota Hilux', trim:'GR Sport', type:suv, year:2024, distance:'53.550 km', engine:'2.4 Dizel', gear:'Otomatik', soon:true, post:'DgAvGgGi-pS', features:['Z GR paket','4x4 çekiş','LED farlar','Çift bölgeli klima','Park sensörleri','Apple CarPlay ve Android Auto']},
  {id:'sprinter', name:'Mercedes-Benz Sprinter', trim:'Panel Van', type:van, year:2019, distance:'117.690 mil', price:19500, post:'DgEuBGGC_KT', features:['Yüksek tavan','Klima','Koltuk ısıtma','Geri görüş kamerası','Hız sabitleyici','Bluetooth']},
  {id:'jimny', name:'Suzuki Jimny', trim:'JZ Limited', type:suv, year:1998, distance:'74.355 km', engine:'1.300 cc', gear:'Otomatik', post:'DgAvMiQC0o1', features:['Klasik kayıt','Plakasız','4x4 çekiş','Klima','Hidrolik direksiyon','Tavan rayı']},
  {id:'r10', name:'Rippa R10 Eco', trim:'Mini Ekskavatör', type:machine, year:2026, capacity:'1 ton', engine:'Kubota Dizel', price:15500, post:'DgAu6z9ibPJ', features:['Sıfır','Hidrolik ayarlı palet','Geri görüş kamerası','Hızlı kova değiştirme']},
  {id:'nissan', name:'Nissan NV200', trim:'7 Kişilik', type:van, year:2022, distance:'124.000 km', gear:'Otomatik', price:17800, post:'DgAu1t1i5WU', features:['Salon kayıt','Çarpışma önleyici sistem','Şerit takibi','Klima','Çift yan sürgülü kapı']},
  {id:'forklift', name:'Infront Forklift', trim:'Kayar Çatal', type:machine, year:2026, capacity:'3 ton', engine:'Dizel', price:17500, post:'DgAvBzgCq4t', features:['Sıfır','4,5 m kaldırma yüksekliği','Kayar çatal','Ağır hizmet lastikleri']},
  {id:'elf', name:'Isuzu Elf', trim:'Şasi Kabin', type:van, year:2016, distance:'324.730 km', engine:'Dizel', gear:'6 ileri', price:21500, post:'DgAuvAoCkeQ', features:['Klima','Geri görüş kamerası','Yokuş kalkış desteği','Elektrikli ayna']},
  {id:'r15', name:'Rippa R15 Eco', trim:'Mini Ekskavatör', type:machine, year:2026, capacity:'1,5 ton', engine:'Kubota Dizel', price:17500, post:'DgAupFZCSL-', features:['Sıfır','Hidrolik ayarlı palet','Geri görüş kamerası','Hızlı kova değiştirme']},
];

export const specs = c => [['Kategori',c.type],['Model yılı',c.year],['Sayaç',c.distance],['Motor',c.engine],['Vites',c.gear],['Tonaj',c.capacity],['Paket / Tip',c.trim]];
const normalize = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ı','i');
export function pick({q='',type='Tümü',sort='',max=0,favs=[]}={}) {
  const words = normalize(q).trim().split(/\s+/);
  const list = cars.filter(c => (type==='Tümü'||type===c.type||(type==='Favoriler'&&favs.includes(c.id)))
    && (!max || c.price<=max)
    && words.every(w=>normalize([c.name,...specs(c).map(row=>row[1]),...c.features].join(' ')).includes(w)));
  if(sort==='year') return list.sort((a,b)=>b.year-a.year);
  if(sort) return list.sort((a,b)=> !a.price-!b.price || (a.price-b.price)*(sort==='up'?1:-1));
  return list;
}
