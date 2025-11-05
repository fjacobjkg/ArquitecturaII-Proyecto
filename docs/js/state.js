export const BADGE_ICONS = {
connecting: ['ri-loader-4-line','ri-spin'],
connected: ['ri-check-line'],
error: ['ri-close-circle-line'],
static: ['ri-folder-2-line']
};


// Límite de muestras en memoria/visualización
export const MAX_SAMPLES = 150;


export const state = {
timer: null,
endpoint: (new URLSearchParams(location.search).get('wemos') || 'http://10.144.42.56').replace(/\/$/, '') + '/data',
interval: 3000,
dataHistory: [],
alertCounts: { drought: 0, bright: 0, hot: 0, cold: 0, normal: 0 },
charts: { line1: null, line2: null, pie: null },
mode: 'unknown'
};


export const fmtTime = (d) => new Date(d).toLocaleTimeString('es-ES', {
hour: '2-digit', minute: '2-digit', second: '2-digit'
});