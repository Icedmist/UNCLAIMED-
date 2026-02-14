// Dummy Gombe State LGA data — replace with real clinic GPS when wired.
// Sources: Gombe LGAs ~ 11; coords are approximate centers for demo map.
export const GOMBE_LGAS = [
  { lga:"Gombe",      lat:10.289, lng:11.171, devices:["VELOX_GMB_01"] },
  { lga:"Akko",       lat:10.044, lng:11.130, devices:["VELOX_GMB_02"] },
  { lga:"Billiri",    lat:9.890,  lng:11.220, devices:[] },
  { lga:"Dukku",      lat:10.800, lng:10.780, devices:[] },
  { lga:"Funakaye",   lat:10.900, lng:11.320, devices:[] },
  { lga:"Kaltungo",   lat:9.820,  lng:11.310, devices:[] },
  { lga:"Kwami",      lat:10.500, lng:11.200, devices:[] },
  { lga:"Nafada",     lat:11.080, lng:11.330, devices:[] },
  { lga:"Shongom",    lat:9.650,  lng:11.250, devices:[] },
  { lga:"Yamaltu/Deba",lat:10.220,lng:11.390, devices:[] },
  { lga:"Balanga",    lat:9.970,  lng:11.680, devices:[] },
]

export function groupByLGA(records){
  const map = {}
  for(const r of records){
    const k = r.lga || r.clinic_location || 'Unknown'
    if(!map[k]) map[k]= { lga:k, count:0, devices:new Set(), records:[] }
    map[k].count++
    map[k].devices.add(r.device_id)
    map[k].records.push(r)
  }
  return Object.values(map).map(g=> ({...g, devices:[...g.devices]}))
}
