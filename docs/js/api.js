export async function detectMode(){
try{
const res = await fetch('data/session.json', { cache: 'no-store' });
if(res.ok){
const data = await res.json();
return { mode: 'static', data };
}
}catch(e){ /* noop */ }
return { mode: 'live' };
}


export async function fetchReading(endpoint){
const res = await fetch(endpoint, { cache: 'no-store' });
const data = await res.json();
if(!data || !data.ok) throw new Error('No hay datos');
return {
ts: new Date().toISOString(),
t: data.t, h: data.h,
soil_raw: data.soil_raw, soil_pct: data.soil_pct,
light_raw: data.light_raw, light_pct: data.light_pct,
alerts: {
drought: data.alert_drought || false,
bright: data.alert_bright || false,
hot: data.alert_hot || false,
cold: data.alert_cold || false
}
};
}