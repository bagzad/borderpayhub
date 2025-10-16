import { NextResponse } from 'next/server'
import { setSession } from '@/lib/auth'
export async function POST(req){ const { email, password } = await req.json(); if(email===process.env.ADMIN_EMAIL && password===process.env.ADMIN_PASSWORD){ setSession(); return NextResponse.json({ ok:true }) } return NextResponse.json({ ok:false }, { status: 401 }) }