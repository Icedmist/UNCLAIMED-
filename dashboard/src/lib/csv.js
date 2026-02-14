export function toCSV(rows, columns){
  // columns: [{key, header}] or string[]
  const cols = columns.map(c=> typeof c==='string' ? {key:c, header:c} : c)
  const header = cols.map(c=> escapeCSV(c.header)).join(',')
  const lines = rows.map(r=> cols.map(c=> escapeCSV(get(r, c.key))).join(','))
  return [header, ...lines].join('\n')
}
function get(obj, path){
  return path.split('.').reduce((o,k)=> o?.[k], obj) ?? ''
}
function escapeCSV(v){
  const s = String(v ?? '')
  if (/[",\n]/.test(s)) return '"' + s.replace(/"/g,'""') + '"'
  return s
}
export function downloadCSV(csv, filename='veloxdx_export.csv'){
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename; a.click()
  URL.revokeObjectURL(url)
}
