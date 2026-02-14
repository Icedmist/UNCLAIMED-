export default function Filters({ value, onChange }){
  const set = (k,v)=> onChange({...value, [k]: v})
  return (
    <div className="flex flex-wrap gap-3 bg-white p-3 rounded-[20px] border border-black">
      <input className="border border-black rounded-full px-4 py-2 text-sm bg-[#f5f3ea] placeholder:text-black/40 focus:outline-none focus:ring-2 focus:ring-[#e0fd72]" placeholder="device_id e.g. VELOX_GMB_01"
        value={value.device_id||''} onChange={e=>set('device_id', e.target.value)} />
      <input className="border border-black rounded-full px-4 py-2 text-sm bg-[#f5f3ea] placeholder:text-black/40" placeholder="L.G.A e.g. Gombe"
        value={value.lga||''} onChange={e=>set('lga', e.target.value)} />
      <input type="date" className="border border-black rounded-full px-4 py-2 text-sm bg-white"
        value={value.from||''} onChange={e=>set('from', e.target.value)} />
      <span className="self-center text-black/30">—</span>
      <input type="date" className="border border-black rounded-full px-4 py-2 text-sm bg-white"
        value={value.to||''} onChange={e=>set('to', e.target.value)} />
      <button onClick={()=>onChange({})} className="text-sm px-4 py-2 bg-[#f5f3ea] border border-black rounded-full hover:bg-white">Clear</button>
    </div>
  )
}
