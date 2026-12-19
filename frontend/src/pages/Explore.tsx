import { Link } from 'react-router-dom'

export function Explore() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-nevoa text-safira p-6">
      <h1 className="font-display text-5xl">Explorar</h1>
      <Link
        to="/"
        className="rounded-full bg-safira px-6 py-3 font-semibold text-nevoa"
      >
        Voltar para Home
      </Link>
    </main>
  )
}
