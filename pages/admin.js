
import Nav from '../components/Nav'
import Footer from '../components/Footer'

export default function Admin(){
  return (
    <div>
      <Nav />
      <main className="container py-8">
        <h1 className="text-2xl font-semibold">Admin (UI Stub)</h1>
        <p className="mt-2">This page is a visual placeholder for a future admin dashboard where you can add/edit/delete posts and manage ads.</p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 border rounded">Create Post</div>
          <div className="p-4 border rounded">Manage Ads</div>
          <div className="p-4 border rounded">Analytics</div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
