export default function Filters({ value, onChange }){
  const set = (k,v)=> onChange({...value, [k]: v})
  return (
    <div className="flex flex-wrap gap-3 bg-white p-3 rounded-xl border">
      <input className="border rounded px-3 py-1.5 text-sm" placeholder="device_id e.g. VELOX_GMB_01"
        value={value.device_id||''} onChange={e=>set('device_id', e.target.value)} />
      <input className="border rounded px-3 py-1.5 text-sm" placeholder="L.G.A e.g. Gombe"
        value={value.lga||''} onChange={e=>set('lga', e.target.value)} />
      <input type="date" className="border rounded px-3 py-1.5 text-sm"
        value={value.from||''} onChange={e=>set('from', e.target.value)} />
      <span className="self-center text-slate-400">—</span>
      <input type="date" className="border rounded px-3 py-1.5 text-sm"
        value={value.to||''} onChange={e=>set('to', e.target.value)} />
      <button onClick={()=>onChange({})} className="text-sm px-3 py-1.5 bg-slate-100 rounded hover:bg-slate-200">Clear</button>
    </div>
  )
}
