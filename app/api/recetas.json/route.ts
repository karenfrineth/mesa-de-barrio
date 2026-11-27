import { recetas } from '../../../lib/recetas';
export const dynamic = 'force-static';
export function GET() {
  return Response.json({ recetas });
}
