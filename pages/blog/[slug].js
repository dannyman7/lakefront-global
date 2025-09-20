
import { useRouter } from 'next/router'
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import posts from '../../posts/_posts'

export default function PostPage(){
  const router = useRouter()
  const { slug } = router.query
  const post = posts.find(p => p.slug === slug)

  if(!post){
    return (
      <div>
        <Nav />
        <main className="container py-8">Post not found.</main>
        <Footer />
      </div>
    )
  }

  return (
    <div>
      <Nav />
      <main className="container py-8">
        <article>
          <h1 className="text-3xl font-bold">{post.title}</h1>
          <div className="mt-2 text-sm text-gray-500">{post.date} • {post.readingMins} min read</div>
          <div className="mt-6 prose max-w-none" dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g,'<br/>') }} />
        </article>
      </main>
      <Footer />
    </div>
  )
}
