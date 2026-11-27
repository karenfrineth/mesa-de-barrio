'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Receta } from '../lib/recetas';
import s from '../app/mesa.module.css';

export function Tarjeta({receta}: {receta: Receta}) {
  return <article className={s.card}><span className={s.meta}>{receta.familia} · {receta.minutos} min</span>
    <h2><Link href={'/recetas/'+receta.slug+'/'}>{receta.titulo}</Link></h2><p>{receta.descripcion}</p></article>;
}
const normalizar = (valor:string) => valor.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export function Catalogo(){
  const [recetas,setRecetas]=useState<Receta[] | null>(null);
  const [error,setError]=useState(false);
  const [intento,setIntento]=useState(0);
  const [busqueda,setBusqueda]=useState('');
  const [limite,setLimite]=useState(0);
  useEffect(()=>{
    const control=new AbortController();
    setError(false);
    async function cargar(){
      try {
        const respuesta=await fetch('/api/recetas.json',{signal:control.signal});
        if(!respuesta.ok) throw new Error('Error de catálogo');
        const datos=await respuesta.json();
        if(!Array.isArray(datos.recetas)) throw new Error('Formato inesperado');
        if(!control.signal.aborted)setRecetas(datos.recetas);
      }catch{if(!control.signal.aborted)setError(true);}
    }
    void cargar();
    return ()=>control.abort();
  },[intento]);
  if(error)return <div role="alert" className={s.notice}>No se pudo cargar el recetario. <button className={s.btn} onClick={()=>setIntento(intento+1)}>Reintentar</button></div>;
  if(!recetas)return <p role="status">Cargando recetas…</p>;
  const visibles=recetas.filter(r=>normalizar([r.titulo,r.familia,...r.ingredientes].join(' ')).includes(normalizar(busqueda))&&(!limite||r.minutos<=limite));
  return <><div className={s.filters}><label>Buscar receta o ingrediente<input type="search" value={busqueda} onChange={e=>setBusqueda(e.target.value)} placeholder="Cacao, panela, naranja…"/></label>
    <label>Tiempo disponible<select value={limite} onChange={e=>setLimite(Number(e.target.value))}><option value="0">Cualquier duración</option><option value="10">Hasta 10 minutos</option><option value="15">Hasta 15 minutos</option></select></label></div>
    <p role="status">{visibles.length} {visibles.length===1?'receta':'recetas'}</p>
    {visibles.length?<div className={s.grid}>{visibles.map(r=><Tarjeta key={r.slug} receta={r}/>)}</div>:<button className={s.btn} onClick={()=>{setBusqueda('');setLimite(0);}}>Limpiar filtros</button>}</>;
}
