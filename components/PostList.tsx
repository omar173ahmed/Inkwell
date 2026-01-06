'use client';

import { useState } from 'react';
import { Post } from '@/types';

export default function PostList({ initialPosts }: { initialPosts: Post[] }) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const handleUpvote = async (id: number) => {
    // Optimistic update
    setPosts(posts.map(post => 
      post.id === id ? { ...post, upvotes: post.upvotes + 1 } : post
    ));

    try {
      await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
    } catch (error) {
      console.error('Failed to upvote:', error);
      // Revert if failed (optional, keeping it simple for now)
    }
  };

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <div key={post.id} className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 transition hover:shadow-lg">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <a 
                href={post.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xl font-bold text-blue-600 dark:text-blue-400 hover:underline break-words"
              >
                {post.title || post.url}
              </a>
              <p className="mt-2 text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                {post.comment}
              </p>
              <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                Shared on {new Date(post.created_at).toLocaleDateString()}
              </div>
            </div>
            <button
              onClick={() => handleUpvote(post.id)}
              className="ml-4 flex flex-col items-center p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              title="Upvote"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 dark:text-gray-400 hover:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
              <span className="font-bold text-gray-700 dark:text-gray-200">{post.upvotes}</span>
            </button>
          </div>
        </div>
      ))}
      {posts.length === 0 && (
        <div className="text-center py-10 text-gray-500">
          No posts yet. Be the first to share something via the extension!
        </div>
      )}
    </div>
  );
}
