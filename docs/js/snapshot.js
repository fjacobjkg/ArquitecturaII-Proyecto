export function makeSnapshot(state){
  const samples = [...state.dataHistory];
  const stats = (arr) => {
    const v = arr.filter(x => x!=null && !Number.isNaN(x));
    if(!v.length) return {min:null,max:null,avg:null};
    const min = Math.min(...v), max = Math.max(...v), avg = +(v.reduce((a,b)=>a+b,0)/v.length).toFixed(2);
    return {min,max,avg};
  };
  const fileTimestamp = () => {
    const d = new Date(); const pad = n => String(n).padStart(2,'0');
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}`;
  };
  return {
    id: Date.now(),
    createdAt: new Date().toISOString(),
    createdAtLocal: new Date().toLocaleString('es-ES'),
    endpoint: state.endpoint,
    interval: state.interval,
    counts: {...state.alertCounts},
    stats: {
      t: stats(samples.map(s=>s.t)),
      h: stats(samples.map(s=>s.h)),
      soil_pct: stats(samples.map(s=>s.soil_pct)),
      light_pct: stats(samples.map(s=>s.light_pct))
    },
    samples,
    filename: `session-${fileTimestamp()}.json`
  };
}

export function downloadJSON(filename, data){
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], {type: 'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
}