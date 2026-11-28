import { useEffect, useState } from 'react'
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import { apiGet } from '../lib/api.js'

export default function Home() {
  const [state, setState] = useState({ status: 'loading', data: null })

  useEffect(() => {
    apiGet('/api/v1/health')
      .then((data) => setState({ status: 'ok', data }))
      .catch((err) => setState({ status: 'error', data: err.message }))
  }, [])

  return (
    <section className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
      <h1 className="text-2xl font-bold text-forest-800">SmartBin – Phase 1 foundation</h1>
      <p className="mt-2 text-slate-600">Frontend is running. Backend connection check:</p>
      <div className="mt-4 flex items-center gap-2" role="status">
        {state.status === 'loading' && (<><Loader2 className="h-5 w-5 animate-spin" /> Checking backend…</>)}
        {state.status === 'ok' && (<><CheckCircle2 className="h-5 w-5 text-emerald-600" /> Backend reachable ({state.data.service}, data mode: {state.data.data_mode})</>)}
        {state.status === 'error' && (<><XCircle className="h-5 w-5 text-red-600" /> Backend unreachable: {state.data}. Start it with <code>uvicorn app.main:app --reload</code>.</>)}
      </div>
    </section>
  )
}
