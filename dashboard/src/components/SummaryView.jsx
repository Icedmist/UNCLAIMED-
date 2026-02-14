import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts'

const BANDS = ["Negative","Normal","Trace","+","++","+++"]
function normalizeBand(v){
  const s=String(v).toLowerCase()
  if(s.includes('negative')||s==='normal') return 'Negative'
  if(s.includes('trace')) return 'Trace'
  if(s.includes('+++')) return '+++'
  if(s.includes('++')) return '++'
  if(s.includes('+')) return '+'
  if(s.includes('normal')) return 'Normal'
  return String(v).trim()
}

export default function SummaryView({ rows }){
  const perDay = {}
  const perWeek = {}
  for(const r of rows){
    const d = (r.timestamp||'').slice(0,10)
    perDay[d] = (perDay[d]||0)+1
    const wk = d.slice(0,7) + ' W' + String(Math.ceil(parseInt(d.slice(8,10))/7))
    perWeek[wk] = (perWeek[wk]||0)+1
  }
  const dayData = Object.entries(perDay).sort().map(([date, count])=> ({date, count}))
  const weekData = Object.entries(perWeek).sort().map(([week, count])=> ({week, count}))

  const markers = {}
  for(const r of rows){
    for(const [mk, val] of Object.entries(r.markers||{})){
      if(!markers[mk]) markers[mk]={}
      const b = normalizeBand(val)
      markers[mk][b]=(markers[mk][b]||0)+1
    }
  }
  const markerNames = Object.keys(markers).sort()
  const bandData = BANDS.map(b=>{
    const o={band:b}
    for(const mk of markerNames) o[mk]= markers[mk]?.[b]||0
    return o
  }).filter(r=> markerNames.some(m=> r[m]>0))

  return (
    <div className="grid gap-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border border-black rounded-[24px] p-5">
          <h3 className="font-black text-sm mb-3" style={{fontFamily:'Mona Sans, sans-serif'}}>Tests per day</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dayData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{fontSize:10}} stroke="#252525" />
                <YAxis allowDecimals={false} stroke="#252525" />
                <Tooltip contentStyle={{border:'1px solid #000', borderRadius:12}} />
                <Line type="monotone" dataKey="count" stroke="#252525" strokeWidth={2.5} dot={{r:3, fill:'#e0fd72', stroke:'#252525', strokeWidth:1}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white border border-black rounded-[24px] p-5">
          <h3 className="font-black text-sm mb-3" style={{fontFamily:'Mona Sans, sans-serif'}}>Tests per week</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weekData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" tick={{fontSize:10}} stroke="#252525" />
                <YAxis allowDecimals={false} stroke="#252525" />
                <Tooltip contentStyle={{border:'1px solid #000', borderRadius:12}} />
                <Bar dataKey="count" fill="#e0fd72" stroke="#252525" strokeWidth={1} radius={[12,12,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white border border-black rounded-[24px] p-5">
        <h3 className="font-black text-sm mb-1" style={{fontFamily:'Mona Sans, sans-serif'}}>Results per marker by band</h3>
        <p className="text-xs text-black/60 mb-3">Bands: Negative / Trace / + / ++ / +++ (creatinine normalized)</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bandData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="band" stroke="#252525" />
              <YAxis allowDecimals={false} stroke="#252525" />
              <Tooltip contentStyle={{border:'1px solid #000', borderRadius:12}} />
              <Legend wrapperStyle={{fontSize:12}} />
              {markerNames.map((mk,i)=> (
                <Bar key={mk} dataKey={mk} stackId="a" fill={['#e0fd72','#c7f8d9','#f3ea9a','#fedcdd','#bbdafe','#252525'][i%6]} stroke="#252525" strokeWidth={1} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
