'use client';
export default function ErrorUI({reset}:{reset:()=>void}){return <section role="alert"><h1>No se pudo abrir la página</h1><button onClick={reset}>Volver a intentar</button></section>;}
