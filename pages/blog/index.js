
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import posts from '../../posts/_posts'
import PostCard from '../../components/PostCard'

export default function Blog(){
  return (
    <div>
      <Nav />
      <main className="container py-8">
        <h1 className="text-2xl font-semibold">Blog</h1>
        <p className="mt-2">Latest articles and guides.</p>
        <div className="mt-4 space-y-4">
          {posts.map(p => <PostCard key={p.slug} post={p} />)}
        </div>
      </main>
      <Footer />
    </div>
  )
}
