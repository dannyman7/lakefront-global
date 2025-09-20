
import Nav from '../components/Nav'
import Footer from '../components/Footer'

export default function Portfolio(){
  return (
    <div>
      <Nav />
      <main className="container py-8">
        <h1 className="text-2xl font-semibold">Portfolio</h1>
        <p className="mt-2">Case studies and services provided by Lakefront Global.</p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 border rounded">
            <h3 className="font-semibold">Fleet Management System</h3>
            <p className="text-sm mt-2">Description of the project and results.</p>
          </div>
          <div className="p-4 border rounded">
            <h3 className="font-semibold">Logistics Dashboard</h3>
            <p className="text-sm mt-2">Description of the project and results.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
