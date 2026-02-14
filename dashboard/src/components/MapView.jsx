import { GOMBE_LGAS, groupByLGA } from '../lib/gombe'

export default function MapView({ rows }){
  const groups = groupByLGA(rows)
  const byLga = new Map(groups.map(g=>[g.lga, g]))
  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3 bg-white border border-black rounded-[24px] p-5">
        <h3 className="font-black text-sm" style={{fontFamily:'Mona Sans, sans-serif'}}>Gombe State — screening by L.G.A. (dummy coords)</h3>
        <div className="relative bg-[#f5f3ea] rounded-[20px] border border-black h-[380px] overflow-hidden p-4 mt-3">
          {GOMBE_LGAS.map(l=> {
            const g = byLga.get(l.lga)
            const count = g?.count || 0
            const x = ((l.lng - 10.7)/1.0)*100
            const y = (1 - (l.lat - 9.6)/1.5)*100
            const size = count ? Math.min(56, 18 + count*6) : 18
            return (
              <div key={l.lga} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{left:`${x}%`, top:`${y}%`}}>
                <div className={`rounded-full border border-black flex items-center justify-center text-[10px] font-bold ${count ? 'bg-[#e0fd72] text-[#252525]' : 'bg-white text-black/40'}`} style={{width:size, height:size}}>
                  {count || '·'}
                </div>
                <div className="text-[9px] mt-1 font-bold" style={{fontFamily:'Mona Sans, sans-serif'}}>{l.lga}</div>
                {count ? <div className="text-[8px] text-black/60">{g.devices.join(', ')}</div> : null}
              </div>
            )
          })}
          <div className="absolute bottom-2 left-2 text-[10px] bg-white border border-black px-2 py-1 rounded-full">Dummy coords • wire real GPS via clinic_location later</div>
        </div>
      </div>
      <div className="lg:col-span-2 bg-white border border-black rounded-[24px] p-5">
        <h3 className="font-black text-sm" style={{fontFamily:'Mona Sans, sans-serif'}}>Activity by LGA / device</h3>
        <div className="space-y-2 max-h-[380px] overflow-auto pr-1 mt-3">
          {groups.sort((a,b)=> b.count - a.count).map(g=> (
            <div key={g.lga} className="flex items-center justify-between border border-black rounded-full px-4 py-2.5 hover:bg-[#f5f3ea]">
              <div>
                <div className="text-sm font-bold">{g.lga}</div>
                <div className="text-xs text-black/60">{g.devices.join(', ') || '—'} • {g.count} tests</div>
              </div>
              <div className="text-sm font-mono bg-[#252525] text-white px-2.5 py-1 rounded-full">{g.count}</div>
            </div>
          ))}
          {!groups.length && <p className="text-sm text-black/40 py-8 text-center">No activity in current filter</p>}
        </div>
        <div className="mt-3 text-xs text-black/50">Grouped by <code>lga</code> / <code>clinic_location</code>. Add real lat/lng to <code>devices</code> table.</div>
      </div>
    </div>
  )
}
