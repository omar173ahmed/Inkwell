import { sql } from '@vercel/postgres';
import PostList from '@/components/PostList';
import { Post } from '@/types';

// Force dynamic rendering so we always get the latest posts on refresh
export const dynamic = 'force-dynamic';

export default async function Home() {
  let posts: Post[] = [];
  
  try {
    const result = await sql`SELECT * FROM posts ORDER BY created_at DESC`;
    // We need to cast the result to our Post type
    posts = result.rows as unknown as Post[];
  } catch (error) {
    console.error('Failed to load posts:', error);
    // We can show an empty list or an error state if DB isn't set up yet
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
            Inkwell
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            A global feed of anonymous discoveries.
          </p>
        </header>
        
        <PostList initialPosts={posts} />
      </div>
    </main>
  );
}
