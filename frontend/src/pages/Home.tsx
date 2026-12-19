import { Link } from 'react-router-dom'

export function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-safira text-nevoa p-6">
      <h1 className="font-display text-5xl text-sol">Bicho Curioso</h1>
      <Link
        to="/explorar"
        className="rounded-full bg-limao px-6 py-3 font-semibold text-safira"
      >
        Ir para Explorar
      </Link>
    </main>
  )
}
