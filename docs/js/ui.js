import { BADGE_ICONS, fmtTime, MAX_SAMPLES } from './state.js';


export function setBadge(DOM, status, text, modeClass=''){
DOM.badgeIcon.className = '';
BADGE_ICONS[status].forEach(c => DOM.badgeIcon.classList.add(c));
DOM.badgeText.textContent = text;
DOM.badge.className = 'badge';
if(modeClass) DOM.badge.classList.add(modeClass);
}


export function paintReading(DOM, d){
DOM.t.textContent = d.t != null ? d.t.toFixed(1) : '--';
DOM.h.textContent = d.h != null ? d.h.toFixed(0) : '--';
DOM.soilPct.textContent = d.soil_pct ?? '--';
DOM.soilRaw.textContent = d.soil_raw ?? '—';
DOM.lightPct.textContent = d.light_pct ?? '--';
DOM.lightRaw.textContent = d.light_raw ?? '—';
DOM.last.textContent = fmtTime(d.ts);


DOM.alertD.classList.toggle('on', d.alerts.drought);
DOM.alertB.classList.toggle('on', d.alerts.bright);
DOM.alertH.classList.toggle('on', d.alerts.hot);
DOM.alertC.classList.toggle('on', d.alerts.cold);
}


export function bumpCounters(state, d){
state.dataHistory.push(d);
if(state.dataHistory.length > MAX_SAMPLES){
state.dataHistory.shift();
}


const counts = { drought: 0, bright: 0, hot: 0, cold: 0, normal: 0 };
for(const s of state.dataHistory){
if (s.alerts.drought) counts.drought++;
if (s.alerts.bright) counts.bright++;
if (s.alerts.hot) counts.hot++;
if (s.alerts.cold) counts.cold++;
if (!s.alerts.drought && !s.alerts.bright && !s.alerts.hot && !s.alerts.cold) counts.normal++;
}
state.alertCounts = counts;
}