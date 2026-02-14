import { toCSV, downloadCSV } from '../lib/csv'

export default function ExportCSV({ rows, filters }){
  const handle = ()=>{
    const columns = [
      {key:'patient_id', header:'patient_id'},
      {key:'device_id', header:'device_id'},
      {key:'timestamp', header:'timestamp'},
      {key:'lga', header:'lga'},
      {key:'synced', header:'synced'},
      {key:'markers.creatinine', header:'creatinine'},
      {key:'markers.protein', header:'protein'},
      {key:'markers.bilirubin', header:'bilirubin'},
      {key:'markers.glucose', header:'glucose'},
      {key:'markers.pH', header:'pH'},
    ]
    const extraKeys = new Set()
    rows.forEach(r=> Object.keys(r.markers||{}).forEach(k=> extraKeys.add(k)))
    for(const k of extraKeys) if(!columns.some(c=>c.key===`markers.${k}`)) columns.push({key:`markers.${k}`, header:k})
    const csv = toCSV(rows, columns)
    const stamp = new Date().toISOString().slice(0,10)
    const suffix = [filters.device_id, filters.lga].filter(Boolean).join('_') || 'all'
    downloadCSV(csv, `veloxdx_${suffix}_${stamp}.csv`)
  }
 return <button onClick={handle} className="text-sm bg-[#252525] text-white px-4 py-2 rounded-full border border-black hover:bg-black">Export CSV ({rows.length})</button>
}
