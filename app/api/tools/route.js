import { prisma } from '@/lib/db'
import { isAuthed } from '@/lib/auth'

export async function GET(){ const data = await prisma.toolItem.findMany({ orderBy: { updatedAt:'desc' } }); return Response.json(data) }
export async function POST(req){ if(!isAuthed()) return new Response('Unauthorized',{status:401}); const body = await req.json();
  const data = ...body, config: JSON.parse(body.config||"{}");
  const created = await prisma.toolItem.create({ data }); return Response.json(created)
}