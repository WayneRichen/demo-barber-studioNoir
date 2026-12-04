import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center pt-24 text-center">
      <div>
        <p className="font-serif text-8xl text-bronze">404</p>
        <h1 className="display mt-6 text-3xl">找不到這個頁面</h1>
        <Link to="/" className="btn-line mt-10">
          回到首頁
        </Link>
      </div>
    </section>
  )
}
