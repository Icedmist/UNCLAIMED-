import { useState } from 'react'

function Badge({ children, tone='slate' }){
  const map={ slate:'bg-slate-100 text-slate-700', emerald:'bg-emerald-50 text-emerald-700 border-emerald-200', amber:'bg-amber-50 text-amber-700 border-amber-200', rose:'bg-rose-50 text-rose-700 border-rose-200' }
  return <span className={`text-xs px-2 py-0.5 rounded-full border ${map[tone]||map.slate}`}>{children}</span>
}
const bandTone = (v)=>{
  const s=String(v).toLowerCase()
  if(s.includes('negative')||s==='normal') return 'emerald'
  if(s.includes('trace')) return 'amber'
  if(s.includes('+++')||s.includes('++')) return 'rose'
  if(s.includes('+')) return 'amber'
  return 'slate'
}

export default function TableView({ rows, page, lastPage, total, onPage, sortAsc, setSortAsc, loading }){
  const [perPage, setPerPage] = useState(15) // lifted if needed
  const sorted = [...(rows||[])].sort((a,b)=>{
    const da=new Date(a.timestamp), db=new Date(b.timestamp)
    return sortAsc ? da - db : db - da
  })
  return (
    <div className="bg-white rounded-xl border overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <div className="text-sm text-slate-600">{loading ? 'Loading…' : `${total ?? sorted.length} records`} • Page {page}/{lastPage||1}</div>
        <button onClick={()=>setSortAsc(!sortAsc)} className="text-xs border rounded px-2 py-1 hover:bg-slate-50">
          Sort timestamp {sortAsc ? '↑ oldest' : '↓ newest'}
        </button>
      </div>
      <div className="overflow-auto max-h-[520px]">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left px-3 py-2 font-medium">patient_id</th>
              <th className="text-left px-3 py-2 font-medium">device_id</th>
              <th className="text-left px-3 py-2 font-medium">timestamp</th>
              <th className="text-left px-3 py-2 font-medium">markers</th>
              <th className="text-left px-3 py-2 font-medium">sync</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(r=> (
              <tr key={r.id ?? `${r.device_id}-${r.patient_id}-${r.timestamp}`} className="border-t hover:bg-slate-50/60">
                <td className="px-3 py-2 font-mono text-xs">{r.patient_id}</td>
                <td className="px-3 py-2 font-mono text-xs">{r.device_id}</td>
                <td className="px-3 py-2 whitespace-nowrap text-xs">{r.timestamp}</td>
                <td className="px-3 py-2">
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(r.markers||{}).map(([k,v])=> (
                      <Badge key={k} tone={bandTone(v)}>{k}: {String(v)}</Badge>
                    ))}
                    {r.lga && <Badge tone="slate">{r.lga}</Badge>}
                  </div>
                </td>
                <td className="px-3 py-2">{r.synced ? <Badge tone="emerald">synced</Badge> : <Badge tone="amber">pending</Badge>}</td>
              </tr>
            ))}
            {!sorted.length && <tr><td colSpan={5} className="px-3 py-12 text-center text-slate-400">No records (adjust filters)</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between px-4 py-3 border-t bg-slate-50">
        <div className="text-xs text-slate-500">Tip: filters + sort apply before CSV export</div>
        <div className="flex gap-2">
          <button disabled={page<=1} onClick={()=>onPage(page-1)} className="text-sm px-3 py-1 border rounded bg-white disabled:opacity-40">Prev</button>
          <button disabled={page>= (lastPage||1)} onClick={()=>onPage(page+1)} className="text-sm px-3 py-1 border rounded bg-white disabled:opacity-40">Next</button>
        </div>
      </div>
    </div>
  )
}
