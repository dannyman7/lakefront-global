
import Nav from '../components/Nav'
import Footer from '../components/Footer'

export default function Contact(){
  return (
    <div>
      <Nav />
      <main className="container py-8">
        <h1 className="text-2xl font-semibold">Contact</h1>
        <p className="mt-2">Send us a message or book a consultation.</p>
        <form className="mt-4 max-w-md space-y-3">
          <input className="w-full p-2 border rounded" placeholder="Name"/>
          <input className="w-full p-2 border rounded" placeholder="Email"/>
          <textarea className="w-full p-2 border rounded" placeholder="Message" rows="6"></textarea>
          <button className="px-4 py-2 bg-lake-blue text-white rounded">Send</button>
        </form>
      </main>
      <Footer />
    </div>
  )
}
