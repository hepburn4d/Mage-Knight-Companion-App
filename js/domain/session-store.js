const KEY="mage-knight-companion.session.v1";
export function loadSession(){try{const raw=localStorage.getItem(KEY);return raw?JSON.parse(raw):null;}catch{return null;}}
export function saveSession(session){localStorage.setItem(KEY,JSON.stringify({...session,updatedAt:new Date().toISOString()}));}
export function clearSession(){localStorage.removeItem(KEY);}
export function levelForFame(fame,thresholds){let level=1;for(const item of thresholds){if(fame>=item.total_fame)level=item.level;}return Math.min(10,level);}
