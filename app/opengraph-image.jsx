import { ImageResponse } from 'next/og';

// WhatsApp, Instagram ve diğer uygulamalarda link önizlemesi
export const alt = '606 Cars & Logistic, Alayköy KKTC';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 154 55">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1bf"/><stop offset=".45" stop-color="#ffcf60"/><stop offset="1" stop-color="#c8891a"/></linearGradient></defs>
<g fill="url(#g)">
<path d="M9 19l4-5h17l9-10q3-3 9-3h60q6 0 9 4l8 9h17l4 5h-25l-10-11q-1-2-6-2H49q-4 0-6 2L33 19Z"/>
<g transform="translate(10 23) skewX(-16)" fill-rule="evenodd">
<path d="M45 0H11Q0 0 0 11V23Q0 31 10 31H34Q45 31 45 22V18Q45 11 36 11H10Q10 7 15 7H45ZM10 18H35V21Q35 24 31 24H14Q10 24 10 21Z"/>
<path transform="translate(98)" d="M45 0H11Q0 0 0 11V23Q0 31 10 31H34Q45 31 45 22V18Q45 11 36 11H10Q10 7 15 7H45ZM10 18H35V21Q35 24 31 24H14Q10 24 10 21Z"/>
<path d="M60 0H84Q94 0 94 9V21Q94 31 83 31H59Q49 31 49 22V10Q49 0 60 0ZM64 7Q59 7 59 12V20Q59 24 64 24H79Q84 24 84 19V11Q84 7 79 7Z"/>
</g></g></svg>`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(ellipse 60% 55% at 50% 45%, #2a2112 0%, #101113 60%, #08090a 100%)', color: '#fafafa' }}>
        <img src={'data:image/svg+xml;base64,' + Buffer.from(logo).toString('base64')} width={560} height={200} alt="" />
        <div style={{ marginTop: 26, fontSize: 34, fontWeight: 700, fontStyle: 'italic', letterSpacing: 2, color: '#ffcf60' }}>ALTIYÜZALTI CARS & LOGISTIC</div>
        <div style={{ display: 'flex', width: 120, height: 3, background: '#ffcf60', margin: '34px 0 30px', opacity: 0.6 }} />
        <div style={{ fontSize: 30, color: '#d6d6da' }}>Güzelyurt Anayolu, Alayköy Çemberi yanı · 0548 820 00 01</div>
      </div>
    ),
    { ...size }
  );
}
