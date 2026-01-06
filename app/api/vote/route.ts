import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function POST(request: Request) {
  try {
    const { id } = await request.json();
    
    if (!id) {
       return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    await sql`UPDATE posts SET upvotes = upvotes + 1 WHERE id = ${id}`;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json({ error: 'Failed to upvote' }, { status: 500 });
  }
}
