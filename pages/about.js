
import Nav from '../components/Nav'
import Footer from '../components/Footer'

export default function About(){
  return (
    <div>
      <Nav />
      <main className="container py-8">
        <h1 className="text-2xl font-semibold">About Lakefront Global</h1>
        <p className="mt-2">Lakefront Global is a company focused on logistics, tech and digital solutions.</p>
      </main>
      <Footer />
    </div>
  )
}
