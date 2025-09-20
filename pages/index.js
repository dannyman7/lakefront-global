
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import PostCard from '../components/PostCard'
import AdSlot from '../components/AdSlot'
import posts from '../posts/_posts'

export default function Home(){
  const featured = posts.slice(0,2)
  return (
    <div>
      <Nav />
      <main className="container py-8">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2">
            <div className="rounded-lg p-6 bg-gradient-to-r from-lake-blue to-lake-teal text-white">
              <h1 className="text-3xl font-bold">Lakefront Global — Tech insights, tutorials and reviews</h1>
              <p className="mt-2">Daily posts, reliable reviews and a place for tech makers and buyers.</p>
            </div>

            <div className="mt-6 space-y-4">
              <h2 className="text-xl font-semibold">Latest posts</h2>
              {posts.map(p => <PostCard key={p.slug} post={p} />)}
            </div>
          </div>
          <aside className="space-y-6">
            <AdSlot />
            <div className="p-4 border rounded">
              <h3 className="font-semibold">Newsletter</h3>
              <p className="text-sm mt-2">Get weekly posts and deals.</p>
              <div className="mt-3 flex gap-2">
                <input className="flex-1 p-2 border rounded" placeholder="Email"/>
                <button className="px-3 py-2 bg-lake-blue text-white rounded">Join</button>
              </div>
            </div>
          </aside>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-semibold">Portfolio</h2>
          <p className="mt-2">Featured projects and case studies.</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 border rounded">Project: Logistics Dashboard</div>
            <div className="p-4 border rounded">Project: Fleet Tracker</div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
