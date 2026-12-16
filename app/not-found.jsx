import Link from 'next/link';
import { Bottom, Nav } from '../components/Site';

export default function NotFound() {
  return (
    <>
      <header className="top"><Nav /></header>
      <main><h1>Bu sayfa ya da araç artık yok.</h1><p style={{ margin: '16px 0 28px' }}>Araç satılmış ya da bağlantı hatalı olabilir.</p><Link className="btn" href="/#araclar">Salondaki araçlara bak</Link></main>
      <Bottom />
    </>
  );
}
