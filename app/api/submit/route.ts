import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function POST(request: Request) {
  try {
    const { url, title, comment } = await request.json();
    
    // Simple validation
    if (!url || !comment) {
      return NextResponse.json({ error: 'URL and comment are required' }, { status: 400 });
    }

    // Insert into Postgres
    // Note: returning id in Postgres requires 'RETURNING id'
    const result = await sql`
      INSERT INTO posts (url, title, comment) 
      VALUES (${url}, ${title || 'Untitled'}, ${comment})
      RETURNING id;
    `;
    
    return NextResponse.json({ id: result.rows[0].id }, { status: 201 });
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}
