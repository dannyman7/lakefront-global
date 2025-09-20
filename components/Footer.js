
export default function Footer(){
  return (
    <footer className="border-t mt-12">
      <div className="container py-6 flex flex-col sm:flex-row items-center justify-between">
        <div>© {new Date().getFullYear()} Lakefront Global</div>
        <div className="flex gap-4 text-sm">
          <a>Privacy</a>
          <a>Terms</a>
          <a>Contact</a>
        </div>
      </div>
    </footer>
  )
}
