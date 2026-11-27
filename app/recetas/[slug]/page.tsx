import Link from 'next/link';
import { notFound } from 'next/navigation';
import { recetas } from '../../../lib/recetas';
import { Guardar } from '../../../componentes/Cuaderno';
import s from '../../mesa.module.css';
export const generateStaticParams=()=>recetas.map(({slug})=>({slug}));
export default async function Ficha({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const r=recetas.find(receta=>receta.slug===slug);
 if(!r)notFound();
 return <><Link className={s.back} href="/recetas/">← Volver al recetario</Link><p className={s.eyebrow}>{r.familia} · {r.minutos} min · {r.porciones} {r.porciones===1?'porción':'porciones'}</p>
 <h1>{r.titulo}</h1><p>{r.descripcion}</p><Guardar slug={r.slug}/><div className={s.split}><section><h2>Ingredientes</h2><ul>{r.ingredientes.map(i=><li key={i}>{i}</li>)}</ul></section><section><h2>Preparación</h2><ol>{r.pasos.map(p=><li key={p}>{p}</li>)}</ol></section></div></>;
}
