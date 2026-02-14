import { GOMBE_LGAS, groupByLGA } from '../lib/gombe'

export default function MapView({ rows }){
  const groups = groupByLGA(rows)
  const byLga = new Map(groups.map(g=>[g.lga, g]))
  // Simple list + dummy map grid (no external map SDK)
  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3 bg-white border rounded-xl p-4">
        <h3 className="font-medium text-sm mb-3">Gombe State — screening by L.G.A. (dummy coords)</h3>
        <div className="relative bg-gradient-to-br from-emerald-50 to-slate-100 rounded-lg border h-[380px] overflow-hidden p-4">
          {/* crude coordinate projection: lat 9.6-11.1 -> y, lng 10.7-11.7 -> x */}
          {GOMBE_LGAS.map(l=> {
            const g = byLga.get(l.lga)
            const count = g?.count || 0
            const x = ((l.lng - 10.7)/1.0)*100 // 0-100%
            const y = (1 - (l.lat - 9.6)/1.5)*100
            const size = count ? Math.min(56, 18 + count*6) : 18
            return (
              <div key={l.lga} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{left:`${x}%`, top:`${y}%`}}>
                <div className={`rounded-full border-2 flex items-center justify-center text-[10px] font-bold shadow-sm ${count ? 'bg-teal-600 text-white border-teal-700' : 'bg-white text-slate-500 border-slate-300'}`} style={{width:size, height:size}}>
                  {count || '·'}
                </div>
                <div className="text-[9px] mt-1 font-medium text-slate-700 whitespace-nowrap drop-shadow">{l.lga}</div>
                {count ? <div className="text-[8px] text-slate-500">{g.devices.join(', ')}</div> : null}
              </div>
            )
          })}
          <div className="absolute bottom-2 left-2 text-[10px] text-slate-500 bg-white/80 px-2 py-1 rounded">Dummy coords • wire real GPS via clinic_location later</div>
        </div>
      </div>
      <div className="lg:col-span-2 bg-white border rounded-xl p-4">
        <h3 className="font-medium text-sm mb-3">Activity by LGA / device</h3>
        <div className="space-y-2 max-h-[380px] overflow-auto pr-1">
          {groups.sort((a,b)=> b.count - a.count).map(g=> (
            <div key={g.lga} className="flex items-center justify-between border rounded-lg px-3 py-2 hover:bg-slate-50">
              <div>
                <div className="text-sm font-medium">{g.lga}</div>
                <div className="text-xs text-slate-500">{g.devices.join(', ') || '—'} • {g.count} tests</div>
              </div>
              <div className="text-sm font-mono bg-slate-900 text-white px-2 py-1 rounded">{g.count}</div>
            </div>
          ))}
          {!groups.length && <p className="text-sm text-slate-400 py-8 text-center">No activity in current filter</p>}
        </div>
        <div className="mt-3 text-xs text-slate-500">Grouped by <code>lga</code> / <code>clinic_location</code> field. Add real lat/lng to <code>devices</code> table for live map.</div>
      </div>
    </div>
  )
}
