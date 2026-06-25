// Simple API client for Laravel backend at http://localhost:8000
// Uses axios/fetch; respects pagination & filters from TableView.
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
})

export async function fetchDiagnostics({ page=1, per_page=15, device_id, lga, from, to, sort='desc', patient_id }={}) {
  const params = { page, per_page }
  if (device_id) params.device_id = device_id
  if (patient_id) params.patient_id = patient_id
  if (lga) params.lga = lga
  if (from) params.from = from
  if (to) params.to = to
  // sort handled client-side if API doesn't support; default already desc timestamp
  const res = await api.get('/diagnostics', { params })
  return res.data // Laravel paginator: {data, current_page, last_page, total, per_page}
}

// Fallback mock for offline dev / demo without backend
export function mockDiagnostics(n=20){
  const lgas = ["Gombe","Akko","Billiri","Dukku","Funakaye","Kaltungo","Kwami","Nafada","Shongom","Yamaltu/Deba","Balanga"]
  const bands = ["Negative","Trace","+","++","+++"]
  const devices = ["VELOX_GMB_01","VELOX_GMB_02","VELOX_GMB_03"]
  const markers = ["creatinine","protein","bilirubin","glucose","pH","blood","ketone"]
  const now = Date.now()
  return Array.from({length:n}, (_,i)=> {
    const ts = new Date(now - Math.random()*14*86400000).toISOString().slice(0,19).replace('T',' ')
    const lga = lgas[Math.floor(Math.random()*lgas.length)]
    const device_id = devices[Math.floor(Math.random()*devices.length)]
    const m = {}
    markers.slice(0, 3 + Math.floor(Math.random()*3)).forEach(k=> m[k]= bands[Math.floor(Math.random()*bands.length)] + (k==='creatinine'?' mg/dL':''))
    return { id: 1000+i, device_id, patient_id:`PT-${9000+i}`, timestamp: ts, lga, clinic_location: lga, synced: Math.random()>0.2, markers: m }
  })
}
