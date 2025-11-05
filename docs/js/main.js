import { state } from './state.js';
import { DOM } from './dom.js';
import { detectMode, fetchReading } from './api.js';
import { setBadge, paintReading, bumpCounters } from './ui.js';
import { initCharts, updateCharts } from './charts.js';
import { makeSnapshot, downloadJSON } from './snapshot.js';

function resetDataAndUI(){
  // Vaciar estado
  state.dataHistory = [];
  state.alertCounts = { drought: 0, bright: 0, hot: 0, cold: 0, normal: 0 };

  // Limpiar KPIs
  if (DOM.t) DOM.t.textContent = '--';
  if (DOM.h) DOM.h.textContent = '--';
  if (DOM.soilPct) DOM.soilPct.textContent = '--';
  if (DOM.soilRaw) DOM.soilRaw.textContent = '—';
  if (DOM.lightPct) DOM.lightPct.textContent = '--';
  if (DOM.lightRaw) DOM.lightRaw.textContent = '—';
  if (DOM.last) DOM.last.textContent = '—';

  // Apagar chips
  DOM.alertD?.classList.remove('on');
  DOM.alertB?.classList.remove('on');
  DOM.alertH?.classList.remove('on');
  DOM.alertC?.classList.remove('on');

  // Vaciar gráficas
  if(state.charts.line1){
    state.charts.line1.data.labels = [];
    state.charts.line1.data.datasets.forEach(d=> d.data = []);
    state.charts.line1.update('none');
  }
  if(state.charts.line2){
    state.charts.line2.data.labels = [];
    state.charts.line2.data.datasets.forEach(d=> d.data = []);
    state.charts.line2.update('none');
  }
  if(state.charts.pie){
    state.charts.pie.data.datasets[0].data = [0,0,0,0,1];
    state.charts.pie.update('none');
  }
}

function startPolling(){
  if(state.timer) return;
  resetDataAndUI();
  setBadge(DOM,'connecting','Conectando…');
  state.timer = setInterval(poll, state.interval);
  poll();
  DOM.btnStart.disabled = true; DOM.btnStop.disabled  = false;
}

function stopPolling(){
  if(state.timer){ clearInterval(state.timer); state.timer=null; }
  DOM.btnStart.disabled = false; DOM.btnStop.disabled  = true;
  setBadge(DOM,'error','Detenido');
}

async function poll(){
  try{
    const d = await fetchReading(state.endpoint);
    paintReading(DOM, d);
    bumpCounters(state, d);
    updateCharts(state);
    setBadge(DOM,'connected','Conectado','ok');
  }catch(e){
    console.error(e);
    setBadge(DOM,'error','Sin conexión','err');
  }
}

async function initStaticMode(sessionData){
  setBadge(DOM,'static', `Sesión: ${sessionData.createdAtLocal}`, 'ok');
  DOM.source.textContent = `Sesión guardada (${sessionData.samples.length} muestras)`;
  DOM.endpoint.disabled = true; DOM.interval.disabled = true;
  DOM.btnStart.disabled = true; DOM.btnStop.disabled = true; DOM.btnSnapshot.disabled = true;

  let idx = 0; const interval = sessionData.interval || 3000;
  if(sessionData.samples[0]){
    paintReading(DOM, sessionData.samples[0]);
    bumpCounters(state, sessionData.samples[0]);
    updateCharts(state);
  }
  setInterval(() => {
    if (idx >= sessionData.samples.length) idx = 0;
    const sample = sessionData.samples[idx++];
    paintReading(DOM, sample);
    bumpCounters(state, sample);
    updateCharts(state);
  }, interval);
}

// Listeners
DOM.btnStart?.addEventListener('click', startPolling);
DOM.btnStop?.addEventListener('click', stopPolling);
DOM.endpoint?.addEventListener('change', () => {
  state.endpoint = DOM.endpoint.value.trim().replace(/\/$/, '') + '/data';
  DOM.source.textContent = state.endpoint;
});
DOM.interval?.addEventListener('change', () => {
  state.interval = Number(DOM.interval.value);
  if (state.timer) { stopPolling(); startPolling(); }
});
DOM.btnSnapshot?.addEventListener('click', () => {
  const snap = makeSnapshot(state);
  downloadJSON(snap.filename, snap);
  alert(`✅ Sesión guardada: ${snap.filename}

¡Listo!`);
});

// Boot
(async function init(){
  DOM.endpoint.value = state.endpoint;
  DOM.source.textContent = state.endpoint;
  state.interval = Number(DOM.interval.value || 3000);

  initCharts(state);

  const result = await detectMode();
  if(result.mode === 'static') await initStaticMode(result.data);
  else startPolling();

  if(DOM.year) DOM.year.textContent = new Date().getFullYear();
})();