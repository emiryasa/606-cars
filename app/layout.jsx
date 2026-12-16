import '@fontsource-variable/manrope';
import './globals.css';
export const metadata = {
 title:'606 Cars & Logistic | Alayköy, KKTC',
 description:'606 Cars & Logistic araç vitrini. Binek araçları, SUV ve pick-up modellerini, ticari araçları ve iş makinelerini keşfedin.',
 robots:{index:false,follow:false}
};
export default function Layout({children}) {
 return <html lang="tr" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
