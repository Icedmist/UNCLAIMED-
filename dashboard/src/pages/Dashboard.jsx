import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fetchDiagnostics, mockDiagnostics } from '../lib/api'
import Filters from '../components/Filters'
import TableView from '../components/TableView'
import SummaryView from '../components/SummaryView'
import MapView from '../components/MapView'
import ExportCSV from '../components/ExportCSV'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  const [filters, setFilters] = useState({})
  const [page, setPage] = useState(1)
  const [sortAsc, setSortAsc] = useState(false)
  const [data, setData] = useState({data:[], current_page:1, last_page:1, total:0})
  const [loading, setLoading] = useState(false)
  const [useMock, setUseMock] = useState(false)
  const [allRows, setAllRows] = useState([])

  const load = async (p=page)=>{
    setLoading(true)
    try{
      const res = await fetchDiagnostics({...filters, page:p, per_page:15})
      setData(res)
      const all = await fetchDiagnostics({...filters, page:1, per_page:200})
      setAllRows(all.data||all)
      setUseMock(false)
    }catch(e){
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
    <div className="relative bg-[#f5f3ea] text-[#252525] min-h-screen overflow-x-hidden" style={{fontFamily:'"Mona Sans","Mona Sans Placeholder",sans-serif'}}>
      {/* same grid + doodles as landing */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{backgroundImage:'url(https://framerusercontent.com/images/eOYxEIuj9eit1MkxUJQwRtgpmw.png?width=4320&height=4320)', backgroundRepeat:'repeat', backgroundPosition:'left top', backgroundSize:'2160px auto', opacity:0.45}} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <svg className="absolute left-[-20px] top-[72px] w-[126px] h-[97px] opacity-[0.08]" viewBox="0 0 126 97" fill="none"><path d="M12 80 Q 40 10  90  30 T 118 70" stroke="black" strokeWidth="1.2" strokeLinecap="round"/></svg>
        <svg className="absolute right-[-10px] top-[120px] w-[167px] h-[148px] opacity-[0.06]" viewBox="0 0 167 148"><ellipse cx="83" cy="74" rx="82" ry="74" fill="none" stroke="black" strokeWidth="1"/></svg>
        <div className="absolute inset-0" style={{backgroundImage:'linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)', backgroundSize:'80px 80px'}} />
      </div>

      <nav className="sticky top-0 z-40 bg-[#f5f3ea]/80 backdrop-blur border-b border-black/10">
        <div className="max-w-[1240px] mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          <Link to="/" className="font-black text-[22px] tracking-tighter" style={{letterSpacing:'-1.2px'}}>VeloxDx<span className="align-super text-[10px]">®</span></Link>
          <div className="hidden md:flex items-center gap-1 text-[12px] font-medium">
            <Link to="/" className="px-3 py-1.5 hover:underline">Home</Link>
            <span className="px-3 py-1.5 bg-[#252525] text-white rounded-full">Dashboard</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-[11px] border border-black rounded-full px-3 py-1 bg-white">Gombe State • Ministry</span>
            <span className="text-xs px-2 py-1 bg-white border border-black rounded-full">{useMock ? 'mock data' : `API ${import.meta.env.VITE_API_URL || '/api'}`}</span>
          </div>
        </div>
      </nav>

      <main className="max-w-[1240px] mx-auto px-4 md:px-6 py-6 space-y-6">
        <div>
          <h1 className="font-black text-[36px] md:text-[44px] tracking-tighter leading-none" style={{letterSpacing:'-2.6px', fontWeight:900}}>Dashboard</h1>
          <p className="text-sm text-black/60 mt-1">Filter, sort, export — Creatiie grids, lime #e0fd72, Mona Sans.</p>
        </div>

        <Filters value={filters} onChange={setFilters} />

        <div className="flex items-center justify-between">
          <div className="flex gap-1 bg-white p-1 rounded-full border border-black relative">
            {tabs.map(t=> (
              <button
                key={t}
                onClick={()=>setTab(t)}
                className={`relative text-sm px-4 py-1.5 rounded-full capitalize font-medium transition-colors z-10 ${tab===t ? 'text-white' : 'text-black/60 hover:text-black'}`}
              >
                {tab === t && (
                  <motion.div
                    layoutId="activeTabBadge"
                    className="absolute inset-0 bg-[#252525] rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {t}
              </button>
            ))}
          </div>
          <ExportCSV rows={allRows} filters={filters} />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {tab==='table' && (
              <TableView rows={data.data} page={data.current_page||page} lastPage={data.last_page} total={data.total} onPage={setPage} sortAsc={sortAsc} setSortAsc={setSortAsc} loading={loading} />
            )}
            {tab==='summary' && <SummaryView rows={allRows} />}
            {tab==='map' && <MapView rows={allRows} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="max-w-[1240px] mx-auto px-4 py-6 text-xs text-black/40 text-center">One design system: cream #f5f3ea, lime #e0fd72, ink #252525, Mona Sans 900 — landing + dashboard share same tokens.</footer>
    </div>
  )
}
