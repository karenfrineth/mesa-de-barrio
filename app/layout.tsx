import type { Metadata } from 'next';
import Link from 'next/link';
import s from './mesa.module.css';

export const metadata: Metadata = {title: process.env.SITE_NAME || 'Mesa de barrio', description:'Recetario de café y cacao inspirado en la mesa salvadoreña.'};
export default function Layout({ children }: {children: React.ReactNode}) {
  return <html lang="es"><body className={s.body}>
    <a className={s.skip} href="#contenido">Ir al contenido</a>
    <header className={s.header}><Link className={s.marca} href="/">Mesa de barrio<span>.</span></Link>
    <nav aria-label="Principal"><Link href="/recetas/">Recetario</Link><Link href="/cuaderno/">Mi cuaderno</Link></nav></header>
    <main id="contenido">{children}</main><footer className={s.footer}>Mesa de barrio · Café y cacao</footer>
  </body></html>;
}
