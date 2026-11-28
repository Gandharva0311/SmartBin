import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-3xl font-bold text-forest-800">Page not found</h1>
      <Link to="/" className="mt-4 inline-block text-emerald-600 underline">Back to home</Link>
    </div>
  )
}
