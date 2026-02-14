import { useEffect, useState } from 'react'
import { fetchDiagnostics, mockDiagnostics } from '../lib/api'
import Filters from '../components/Filters'
import TableView from '../components/TableView'
import SummaryView from '../components/SummaryView'
import MapView from '../components/MapView'
import ExportCSV from '../components/ExportCSV'

export default function Dashboard(){
  const [filters, setFilters] = useState({})
  const [page, setPage] = useState(1)
  const [sortAsc, setSortAsc] = useState(false)
  const [data, setData] = useState({data:[], current_page:1, last_page:1, total:0})
  const [loading, setLoading] = useState(false)
  const [useMock, setUseMock] = useState(false)
  const [allRows, setAllRows] = useState([]) // for summary/map/export on current filter (fetch all pages client-side simple)

  const load = async (p=page)=>{
    setLoading(true)
    try{
      const res = await fetchDiagnostics({...filters, page:p, per_page:15})
      setData(res)
      // naive: also fetch up to 200 for summary (if you have many records, add a /api/diagnostics/summary endpoint)
      const all = await fetchDiagnostics({...filters, page:1, per_page:200})
      setAllRows(all.data||all)
      setUseMock(false)
    }catch(e){
      // fallback to mock for demo without backend
      const mock = mockDiagnostics(80).filter(r=>{
        if(filters.device_id && !r.device_id.includes(filters.device_id)) return false
        if(filters.lga && !r.lga.toLowerCase().includes(filters.lga.toLowerCase())) return false
        if(filters.from && r.timestamp.slice(0,10) < filters.from) return false
        if(filters.to && r.timestamp.slice(0,10) > filters.to) return false
        return true
      })
      setData({data: mock.slice((p-1)*15, p*15), current_page:p, last_page: Math.ceil(mock.length/15), total: mock.length})
      setAllRows(mock)
      setUseMock(true)
    }finally{ setLoading(false) }
  }

  useEffect(()=>{ setPage(1); load(1) }, [filters])
  useEffect(()=>{ load(page) }, [page])

  const tabs = ['table','summary','map']
  const [tab, setTab] = useState('table')

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="font-bold text-slate-900">VeloxDx Dashboard</h1>
            <p className="text-xs text-slate-500">Gombe State • Ministry of Health • React + Tailwind + Recharts</p>
          </div>
          <div className="flex gap-2">
            <span className="text-xs px-2 py-1 bg-emerald-50 border rounded">API: {import.meta.env.VITE_API_URL || '/api'}</span>
            {useMock && <span className="text-xs px-2 py-1 bg-amber-50 border-amber-200 border rounded">mock data</span>}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <Filters value={filters} onChange={setFilters} />

        <div className="flex items-center justify-between">
          <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
            {tabs.map(t=> (
              <button key={t} onClick={()=>setTab(t)} className={`text-sm px-3 py-1.5 rounded capitalize ${tab===t ? 'bg-white shadow border' : 'text-slate-600'}`}>{t}</button>
            ))}
          </div>
          <ExportCSV rows={allRows} filters={filters} />
        </div>

        {tab==='table' && (
          <TableView rows={data.data} page={data.current_page||page} lastPage={data.last_page} total={data.total} onPage={setPage} sortAsc={sortAsc} setSortAsc={setSortAsc} loading={loading} />
        )}
        {tab==='summary' && <SummaryView rows={allRows} />}
        {tab==='map' && <MapView rows={allRows} />}
      </main>

      <footer className="max-w-6xl mx-auto px-4 py-6 text-xs text-slate-400">Inertia variant: wrap this Dashboard as <code>resources/js/Pages/Dashboard.jsx</code> and return <code>Inertia::render('Dashboard', ['records' =&gt; DiagnosticRecord::paginate()])</code> from Laravel. This standalone Vite build proxies <code>/api</code> to Laravel at :8000.</footer>
    </div>
  )
}
