import '@fontsource-variable/manrope';
import './globals.css';
export const metadata = {
 metadataBase:new URL('https://606-cars.vercel.app'),
 openGraph:{type:'website',locale:'tr_TR',siteName:'606 Cars & Logistic',title:'606 Cars & Logistic | Alayköy, KKTC',description:'Binek araçlar, SUV ve pick-up modelleri, ticari araçlar ve iş makineleri. Alayköy Çemberi yanı, KKTC.'},
 title:'606 Cars & Logistic | Alayköy, KKTC',
 description:'606 Cars & Logistic araç vitrini. Binek araçları, SUV ve pick-up modellerini, ticari araçları ve iş makinelerini keşfedin.',
 robots:{index:false,follow:false}
};
export default function Layout({children}) {
 return <html lang="tr" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
