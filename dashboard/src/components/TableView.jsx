import { useState } from 'react'

function Badge({ children, tone='slate' }){
  const map={ slate:'bg-[#f5f3ea] text-[#252525] border-black/10', emerald:'bg-[#c7f8d9] text-[#252525] border-black/10', amber:'bg-[#f3ea9a] text-[#252525] border-black/10', rose:'bg-[#fedcdd] text-[#252525] border-black/10' }
  return <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${map[tone]||map.slate}`}>{children}</span>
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
  const sorted = [...(rows||[])].sort((a,b)=>{
    const da=new Date(a.timestamp), db=new Date(b.timestamp)
    return sortAsc ? da - db : db - da
  })
  return (
    <div className="bg-white rounded-[24px] border border-black overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 border-b border-black/10 bg-[#f5f3ea]">
        <div className="text-sm font-medium">{loading ? 'Loading…' : `${total ?? sorted.length} records`} • Page {page}/{lastPage||1}</div>
        <button onClick={()=>setSortAsc(!sortAsc)} className="text-xs border border-black rounded-full px-3 py-1.5 bg-white hover:bg-[#e0fd72]">
          Sort {sortAsc ? '↑ oldest' : '↓ newest'}
        </button>
      </div>
      <div className="overflow-auto max-h-[520px]">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-[#f5f3ea] text-[#252525] border-b border-black/10">
            <tr>
              <th className="text-left px-4 py-3 font-bold tracking-tight">patient_id</th>
              <th className="text-left px-4 py-3 font-bold">device_id</th>
              <th className="text-left px-4 py-3 font-bold">timestamp</th>
              <th className="text-left px-4 py-3 font-bold">markers</th>
              <th className="text-left px-4 py-3 font-bold">sync</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(r=> (
              <tr key={r.id ?? `${r.device_id}-${r.patient_id}-${r.timestamp}`} className="border-t border-black/5 hover:bg-[#f5f3ea]/60">
                <td className="px-4 py-3 font-mono text-xs">{r.patient_id}</td>
                <td className="px-4 py-3 font-mono text-xs">{r.device_id}</td>
                <td className="px-4 py-3 whitespace-nowrap text-xs">{r.timestamp}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(r.markers||{}).map(([k,v])=> (
                      <Badge key={k} tone={bandTone(v)}>{k}: {String(v)}</Badge>
                    ))}
                    {r.lga && <Badge tone="slate">{r.lga}</Badge>}
                  </div>
                </td>
                <td className="px-4 py-3">{r.synced ? <Badge tone="emerald">synced</Badge> : <Badge tone="amber">pending</Badge>}</td>
              </tr>
            ))}
            {!sorted.length && <tr><td colSpan={5} className="px-4 py-12 text-center text-black/40">No records (adjust filters)</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between px-5 py-3 border-t border-black/10 bg-[#f5f3ea]">
        <div className="text-xs text-black/50">Tip: filters + sort apply before CSV export</div>
        <div className="flex gap-2">
          <button disabled={page<=1} onClick={()=>onPage(page-1)} className="text-sm px-4 py-1.5 border border-black rounded-full bg-white disabled:opacity-40">Prev</button>
          <button disabled={page>= (lastPage||1)} onClick={()=>onPage(page+1)} className="text-sm px-4 py-1.5 border border-black rounded-full bg-[#252525] text-white disabled:opacity-40">Next</button>
        </div>
      </div>
    </div>
  )
}
