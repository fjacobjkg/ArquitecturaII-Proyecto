export function initCharts(state){
  const colors = {
    pink:   { border: '#f9a8d4', bg: 'rgba(249,168,212,0.2)' },
    blue:   { border: '#7dd3fc', bg: 'rgba(125,211,252,0.2)' },
    green:  { border: '#6ee7b7', bg: 'rgba(110,231,183,0.2)' },
    yellow: { border: '#fde047', bg: 'rgba(253,224,71,0.2)' },
    alerts: { drought: '#8b4513', bright:  '#ca8a04', hot: '#dc2626', cold: '#2563eb', normal:  '#16a34a' }
  };

  const ctx1 = document.getElementById('chartLine1').getContext('2d');
  state.charts.line1 = new Chart(ctx1, {
    type:'line',
    data:{ labels:[], datasets:[
      {label:'Temperatura (°C)', data:[], borderColor:colors.pink.border, backgroundColor:colors.pink.bg, borderWidth:2, tension:.4, fill:true, pointRadius:0},
      {label:'Humedad Aire (%)', data:[], borderColor:colors.blue.border, backgroundColor:colors.blue.bg, borderWidth:2, tension:.4, fill:true, pointRadius:0}
    ]},
    options:{
      responsive:true, maintainAspectRatio:false, animation:{duration:0},
      plugins:{ legend:{ labels:{ color:'#64748b', font:{ size:12, weight:'600' } } } },
      scales:{ y:{ beginAtZero:false, ticks:{color:'#64748b'}, grid:{color:'rgba(226,232,240,.5)'} }, x:{ display:false } }
    }
  });

  const ctx2 = document.getElementById('chartLine2').getContext('2d');
  state.charts.line2 = new Chart(ctx2, {
    type:'line',
    data:{ labels:[], datasets:[
      {label:'Humedad Suelo (%)', data:[], borderColor:colors.green.border, backgroundColor:colors.green.bg, borderWidth:2, tension:.4, fill:true, pointRadius:0},
      {label:'Intensidad Luz (%)', data:[], borderColor:colors.yellow.border, backgroundColor:colors.yellow.bg, borderWidth:2, tension:.4, fill:true, pointRadius:0}
    ]},
    options:{
      responsive:true, maintainAspectRatio:false, animation:{duration:0},
      plugins:{ legend:{ labels:{ color:'#64748b', font:{ size:12, weight:'600' } } } },
      scales:{ y:{ beginAtZero:true, max:100, ticks:{color:'#64748b'}, grid:{color:'rgba(226,232,240,.5)'} }, x:{ display:false } }
    }
  });

  const ctx3 = document.getElementById('chartPie').getContext('2d');
  state.charts.pie = new Chart(ctx3, {
    type:'doughnut',
    data:{
      labels:['Sequía','Sol Intenso','Temp. Alta','Temp. Baja','Normal'],
      datasets:[{ data:[0,0,0,0,1], backgroundColor:[colors.alerts.drought, colors.alerts.bright, colors.alerts.hot, colors.alerts.cold, colors.alerts.normal], borderWidth:2, borderColor:'#fff' }]
    },
    options:{
      responsive:true, maintainAspectRatio:false, animation:{duration:0},
      plugins:{ legend:{ position:'bottom', onClick:()=>{}, labels:{ color:'#64748b', font:{ size:12, weight:'600' }, padding:15 } } }
    }
  });
}

export function updateCharts(state){
  if(!state.charts.line1 || state.dataHistory.length===0) return;
  const labels = state.dataHistory.map(d => new Date(d.ts).toLocaleTimeString('es-ES', {hour:'2-digit', minute:'2-digit'}));

  state.charts.line1.data.labels = labels;
  state.charts.line1.data.datasets[0].data = state.dataHistory.map(d=>d.t);
  state.charts.line1.data.datasets[1].data = state.dataHistory.map(d=>d.h);
  state.charts.line1.update('none');

  state.charts.line2.data.labels = labels;
  state.charts.line2.data.datasets[0].data = state.dataHistory.map(d=>d.soil_pct);
  state.charts.line2.data.datasets[1].data = state.dataHistory.map(d=>d.light_pct);
  state.charts.line2.update('none');

  state.charts.pie.data.datasets[0].data = [
    state.alertCounts.drought,
    state.alertCounts.bright,
    state.alertCounts.hot,
    state.alertCounts.cold,
    state.alertCounts.normal
  ];
  state.charts.pie.update('none');
}