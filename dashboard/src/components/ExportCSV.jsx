import { toCSV, downloadCSV } from '../lib/csv'

export default function ExportCSV({ rows, filters }){
  const handle = ()=>{
    const columns = [
      {key:'patient_id', header:'patient_id'},
      {key:'device_id', header:'device_id'},
      {key:'timestamp', header:'timestamp'},
      {key:'lga', header:'lga'},
      {key:'synced', header:'synced'},
      // flatten markers as JSON-ish per cell; also expand known markers
      {key:'markers.creatinine', header:'creatinine'},
      {key:'markers.protein', header:'protein'},
      {key:'markers.bilirubin', header:'bilirubin'},
      {key:'markers.glucose', header:'glucose'},
      {key:'markers.pH', header:'pH'},
    ]
    // include any extra marker keys not in static list
    const extraKeys = new Set()
    rows.forEach(r=> Object.keys(r.markers||{}).forEach(k=> extraKeys.add(k)))
    for(const k of extraKeys) if(!columns.some(c=>c.key===`markers.${k}`)) columns.push({key:`markers.${k}`, header:k})

    const csv = toCSV(rows, columns)
    const stamp = new Date().toISOString().slice(0,10)
    const suffix = [filters.device_id, filters.lga].filter(Boolean).join('_') || 'all'
    downloadCSV(csv, `veloxdx_${suffix}_${stamp}.csv`)
  }
  return <button onClick={handle} className="text-sm bg-slate-900 text-white px-3 py-1.5 rounded hover:bg-black">Export CSV ({rows.length})</button>
}
