
import Nav from '../components/Nav'
import Footer from '../components/Footer'

export default function Advertise(){
  return (
    <div>
      <Nav />
      <main className="container py-8">
        <h1 className="text-2xl font-semibold">Advertise with Lakefront Global</h1>
        <p className="mt-2">Reach tech readers: sponsored posts, banner ads, product reviews.</p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 border rounded">
            <h3 className="font-semibold">Sponsored Post</h3>
            <p className="text-sm mt-2">We write & publish a full review or sponsored post.</p>
            <p className="mt-4 font-medium">Price: Contact us</p>
          </div>
          <div className="p-4 border rounded">
            <h3 className="font-semibold">Banner Ad</h3>
            <p className="text-sm mt-2">Place a banner on homepage & article pages.</p>
            <p className="mt-4 font-medium">Price: Contact us</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
