'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { cars, wa, price } from '../lib/cars';

const today = () => new Date().toLocaleDateString('sv', {timeZone:'Asia/Nicosia'});
const send = text => window.open(wa(text),'_blank','noopener');
const data = e => { e.preventDefault(); return Object.fromEntries(new FormData(e.currentTarget)); };
const wide = { gridColumn: '1/-1' };

// Bağlantıdan ön seçim: /?istek=konsinye#sat veya /?takas=<id>#sat
export function SellForm() {
  const params = useSearchParams();
  const swap = cars.find(c => c.id === params.get('takas'));
  const [seen, setSeen] = useState(null);
  const [mode, setMode] = useState('Hemen satmak');
  const [want, setWant] = useState('');
  if (seen !== params.toString()) {
    setSeen(params.toString());
    setMode(swap ? 'Takas etmek' : params.get('istek') === 'konsinye' ? 'Konsinye bırakmak' : 'Hemen satmak');
    setWant(swap ? swap.id : '');
  }
  const submit = e => {
    const f = data(e), car = cars.find(c => c.id === f.want);
    send(`Merhaba, aracım için yazıyorum. İsteğim: ${f.mode.toLocaleLowerCase('tr')}.\n${f.year} ${f.model}, ${(+f.km).toLocaleString('tr-TR')} km\nBoya/değişen: ${f.state}${car ? `\nTakasla almak istediğim araç: ${car.name}` : ''}`);
  };
  return (
    <form id="sell" onSubmit={submit}>
      <div className="fields">
        <label style={wide}>Ne yapmak istiyorsunuz?<select name="mode" id="mode" value={mode} onChange={e => setMode(e.target.value)}><option>Hemen satmak</option><option>Konsinye bırakmak</option><option>Takas etmek</option></select></label>
        <label>Marka ve model<input name="model" required maxLength={80} placeholder="Örn. Renault Clio" /></label>
        <label>Model yılı<input name="year" type="number" inputMode="numeric" required min="1970" max={+today().slice(0, 4) + 1} /></label>
        <label>Kilometre<input name="km" type="number" inputMode="numeric" required min="0" max="2000000" /></label>
        <label>Boya / değişen<select name="state"><option>Yok</option><option>Boya var</option><option>Değişen var</option><option>Boya ve değişen var</option></select></label>
        {mode === 'Takas etmek' && <label style={wide}>Takasla almak istediğiniz araç<select name="want" id="want" value={want} onChange={e => setWant(e.target.value)}><option value="">Henüz karar vermedim</option>{cars.map(c => <option key={c.id} value={c.id}>{c.name}, {price(c)}</option>)}</select></label>}
      </div>
      <button className="btn">WhatsApp'tan teklif iste</button>
    </form>
  );
}

export function SeekForm() {
  const submit = e => {
    const f = data(e);
    send(`Merhaba, bir araç arıyorum: ${f.model}\n${f.year ? `En eski model yılı: ${f.year}\n` : ''}En yüksek bütçe: ${price({price:+f.price})}`);
  };
  return (
    <form id="seek" onSubmit={submit}>
      <div className="fields">
        <label style={wide}>Aradığınız araç<input name="model" required maxLength={80} placeholder="Örn. Mercedes C 200, beyaz" /></label>
        <label>En eski model yılı<input name="year" type="number" inputMode="numeric" min="1970" /></label>
        <label>En yüksek bütçe (£)<input name="price" type="number" inputMode="numeric" required min="1" placeholder="18000" /></label>
      </div>
      <button className="btn">WhatsApp'tan gönder</button>
    </form>
  );
}

export function DriveForm({ name }) {
  // Sayfa önceden üretildiği için bugünün tarihi tarayıcıda okunur
  const [min, setMin] = useState();
  useEffect(() => setMin(today()), []);

  const submit = e => {
    const f = data(e);
    send(`Merhaba, ${name} için ${f.day.split('-').reverse().join('.')} saat ${f.hour} için görüşme talep ediyorum. Uygun musunuz?`);
  };
  return (
    <form id="drive" onSubmit={submit}>
      <div className="fields">
        <label>Gün<input type="date" name="day" required min={min}  /></label>
        <label>Saat<select name="hour">{[10, 11, 12, 13, 14, 15, 16, 17, 18].map(h => <option key={h}>{h}.00</option>)}</select></label>
      </div>
      <button className="btn">Randevu iste</button>
    </form>
  );
}

