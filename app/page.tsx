import Link from 'next/link';
import s from './mesa.module.css';
export default function Inicio() {
 return <div className={s.hero}><div><p className={s.eyebrow}>Recetario de El Salvador</p>
 <h1>Café, cacao<br/>y sobremesa.</h1><p>Seis recetas para preparar en casa y un cuaderno para guardar las que quieras repetir.</p>
 <Link className={s.primary} href="/recetas/">Explorar recetas →</Link></div>
 <figure><img src="/img/cafe.webp" alt="Granos tostados de café" width="650" height="460"/><figcaption>El ingrediente · Café tostado</figcaption></figure></div>
}
