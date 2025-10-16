import { prisma } from '@/lib/db'
import { isAuthed } from '@/lib/auth'
export async function PUT(req,{params}){ if(!isAuthed()) return new Response('Unauthorized',{status:401}); const body = await req.json();
  const data = ...body, config: JSON.parse(body.config||"{}");
  const updated = await prisma.toolItem.update({ where:{ id: params.id }, data }); return Response.json(updated)
}
export async function DELETE(req,{params}){ if(!isAuthed()) return new Response('Unauthorized',{status:401}); await prisma.toolItem.delete({ where:{ id: params.id } }); return Response.json({ ok:true }) }