import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const INITIAL_CONFIG = {
  "enabled": false,
  "showDebugBar": true,
  "vars": [
    {
      "key": "userName",
      "value": "Alex",
      "label": "User Name"
    },
    {
      "key": "cartCount",
      "value": "2",
      "label": "Cart Items"
    },
    {
      "key": "city",
      "value": "Mumbai",
      "label": "City"
    }
  ],
  "persistentVars": [],
  "sessionVars": [],
  "screenVars": {},
  "computedVars": [],
  "events": []
};

const appState = {};
(INITIAL_CONFIG.vars || []).forEach((v) => { appState[v.key] = Number.isNaN(Number(v.value)) || v.value === '' ? v.value : Number(v.value); });
const persistState = {};
(INITIAL_CONFIG.persistentVars || []).forEach((v) => { persistState[v.key] = v.value; });
const listeners = new Set();
const notify = () => listeners.forEach((fn) => fn({ ...appState }));

export function setStateValue(scope, key, value) {
  if (scope === 'persistent') {
    persistState[key] = value;
    AsyncStorage.setItem('oryqen_persist', JSON.stringify(persistState)).catch(() => {});
  } else {
    appState[key] = value;
  }
  notify();
}

export function incStateValue(scope, key, delta = 1) {
  const cur = Number((scope === 'persistent' ? persistState[key] : appState[key]) || 0);
  setStateValue(scope, key, cur + Number(delta || 1));
}

export function emitGlobalEvent(name) {
  for (const rule of INITIAL_CONFIG.events || []) {
    if (rule.name !== name) continue;
    if (rule.op === 'increment') incStateValue(rule.targetScope || 'app', rule.targetKey, Number(rule.value || 1));
    else setStateValue(rule.targetScope || 'app', rule.targetKey, rule.value ?? '');
  }
}

export function resolveTemplateText(str) {
  return String(str || '').replace(/\{\{\s*([A-Za-z0-9_.]+)\s*\}\}/g, (_, path) => {
    const [, key] = path.includes('.') ? path.split('.') : ['app', path];
    const v = appState[key] !== undefined ? appState[key] : persistState[key];
    return v === undefined || v === null ? '' : String(v);
  });
}

export function useOryqenState() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const fn = () => setTick((t) => t + 1);
    listeners.add(fn);
    return () => listeners.delete(fn);
  }, []);
  const stateValue = (scope, key) => (scope === 'persistent' ? persistState : appState)[key];
  return { app: appState, persistent: persistState, stateValue, setState: setStateValue, incState: incStateValue, emitEvent: emitGlobalEvent, resolveText: resolveTemplateText };
}
