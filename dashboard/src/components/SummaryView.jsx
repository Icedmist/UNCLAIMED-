import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts'

const BANDS = ["Negative","Normal","Trace","+","++","+++"] // canonical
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
  // 1) count per day / per week
  const perDay = {}
  const perWeek = {}
  for(const r of rows){
    const d = (r.timestamp||'').slice(0,10)
    perDay[d] = (perDay[d]||0)+1
    // week key: ISO week approx via date
    const wk = d.slice(0,7) + ' W' + String(Math.ceil(parseInt(d.slice(8,10))/7))
    perWeek[wk] = (perWeek[wk]||0)+1
  }
  const dayData = Object.entries(perDay).sort().map(([date, count])=> ({date, count}))
  const weekData = Object.entries(perWeek).sort().map(([week, count])=> ({week, count}))

  // 2) breakdown per marker -> band counts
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
        <div className="bg-white border rounded-xl p-4">
          <h3 className="font-medium text-sm mb-3">Tests per day</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dayData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{fontSize:10}} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#0d9488" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          {!dayData.length && <p className="text-xs text-slate-400 mt-2">No data for period</p>}
        </div>
        <div className="bg-white border rounded-xl p-4">
          <h3 className="font-medium text-sm mb-3">Tests per week</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weekData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" tick={{fontSize:10}} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#0f766e" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-xl p-4">
        <h3 className="font-medium text-sm mb-1">Results per marker by band</h3>
        <p className="text-xs text-slate-500 mb-3">Bands: Negative / Trace / + / ++ / +++ (creatinine normalized to same bands for demo)</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bandData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="band" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              {markerNames.map((mk,i)=> (
                <Bar key={mk} dataKey={mk} stackId="a" fill={['#14b8a6','#0d9488','#0f766e','#134e4a','#1e3a3a','#334155'][i%6]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
        {!markerNames.length && <p className="text-xs text-slate-400">No markers</p>}
      </div>
    </div>
  )
}
