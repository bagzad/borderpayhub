import { prisma } from '@/lib/db'
export const revalidate=60
export default async function Blog(){ const posts=await prisma.post.findMany({ where:{published:true}, orderBy:{updatedAt:'desc'} }) ; return <main className='container'><h1>博客</h1>{posts.map(p=> <div className='card' key={p.id}><a href={`/blog/${p.slug}`}><b>{p.title}</b></a><p style={{opacity:.8}}>{p.excerpt}</p></div>)}</main> }