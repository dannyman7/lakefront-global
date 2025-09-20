
import Link from 'next/link'

export default function PostCard({post}){
  return (
    <article className="p-4 border rounded hover:shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <div className="text-xs text-lake-teal font-medium">{post.category}</div>
          <h3 className="text-lg font-semibold mt-1">{post.title}</h3>
          <p className="mt-2 text-sm text-gray-600">{post.excerpt}</p>
          <div className="mt-2 text-xs text-gray-500">{post.date} • {post.readingMins} min read</div>
          <div className="mt-3">
            <Link href={`/blog/${post.slug}`} className="text-sm text-lake-blue underline">Read</Link>
          </div>
        </div>
        <div className="w-28 h-20 bg-gray-100 rounded flex-shrink-0 flex items-center justify-center">IMG</div>
      </div>
    </article>
  )
}
