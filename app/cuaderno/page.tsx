import { Cuaderno } from '../../componentes/Cuaderno';
import { recetas } from '../../lib/recetas';
export default function MiCuaderno(){return <><h1>Mi cuaderno</h1><p>Las recetas que guardas en este navegador.</p><Cuaderno recetas={recetas}/></>;}
