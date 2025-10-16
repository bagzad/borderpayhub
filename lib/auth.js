import { cookies } from 'next/headers'
import { createHash } from 'crypto'
const COOKIE_NAME='bph_session'
function h(s){ return createHash('sha256').update(String(s)).digest('hex') }
export function isAuthed(){ const c = cookies().get(COOKIE_NAME)?.value; if(!c) return false; return c === h(process.env.ADMIN_EMAIL+'|'+process.env.ADMIN_PASSWORD) }
export function requireAuth(){ if(!isAuthed()){ return new Response('Unauthorized', { status: 401 }) } }
export function setSession(){ cookies().set(COOKIE_NAME, h(process.env.ADMIN_EMAIL+'|'+process.env.ADMIN_PASSWORD), { httpOnly:true, sameSite:'lax', secure:true, path:'/' }) }
export function clearSession(){ cookies().delete(COOKIE_NAME) }
