'use client';
import { useEffect,useState } from 'react';
import Link from 'next/link';
import type { Receta } from '../lib/recetas';
import { Tarjeta } from './Catalogo';
import s from '../app/mesa.module.css';

const clave='mesa-de-barrio:cuaderno:v1';
function leer():string[] {
  const texto=localStorage.getItem(clave);
  if(!texto)return [];
  let datos:unknown;
  try { datos=JSON.parse(texto); } catch { return []; }
  return Array.isArray(datos)?datos.filter((v):v is string=>typeof v==='string'):[];
}
function useCuaderno(){
  const [ids,setIds]=useState<string[]|null>(null);
  const [aviso,setAviso]=useState('');
  useEffect(()=>{
    function cargar(){try{setIds(leer());}catch{setIds([]);setAviso('No se pudo leer el cuaderno en este navegador.');}}
    cargar();
    window.addEventListener('storage',cargar);
    return ()=>window.removeEventListener('storage',cargar);
  },[]);
  function alternar(slug:string){
    try{
      const actuales=leer();
      const nuevos=actuales.includes(slug)?actuales.filter(id=>id!==slug):[...actuales,slug];
      localStorage.setItem(clave,JSON.stringify(nuevos));
      setIds(nuevos);setAviso('');
    }catch{setAviso('No se pudo guardar el cambio en este navegador.');}
  }
  return {ids,aviso,alternar};
}
export function Guardar({slug}:{slug:string}){
 const {ids,aviso,alternar}=useCuaderno();
 return <><button className={s.btn} disabled={ids===null} aria-pressed={ids?.includes(slug)??false} onClick={()=>alternar(slug)}>{ids?.includes(slug)?'Quitar del cuaderno':'Guardar en mi cuaderno'}</button>{aviso&&<p role="status">{aviso}</p>}</>;
}
export function Cuaderno({recetas}:{recetas:Receta[]}){
 const {ids,aviso,alternar}=useCuaderno();
 if(ids===null)return <p role="status">Abriendo cuaderno…</p>;
 const guardadas=recetas.filter(r=>ids.includes(r.slug));
 return <>{aviso&&<p role="status">{aviso}</p>}{guardadas.length?<div className={s.grid}>{guardadas.map(r=><div key={r.slug}><Tarjeta receta={r}/><button className={s.btn} onClick={()=>alternar(r.slug)} aria-label={'Quitar '+r.titulo}>Quitar</button></div>)}</div>:<p>Aún no tienes recetas guardadas. <Link href="/recetas/">Explora el recetario</Link> y guarda tu primera receta.</p>}</>;
}
