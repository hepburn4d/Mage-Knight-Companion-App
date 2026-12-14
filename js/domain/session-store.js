const KEY="mage-knight-companion.session.v1";
const BACKUP_KEY="mage-knight-companion.session.backup.v1";
let recoveryNotice="";

function parseStoredSession(raw){
 if(!raw)return null;
 const value=JSON.parse(raw);
 if(!value||typeof value!=="object"||Array.isArray(value))throw new Error("Saved session is not an object.");
 return value;
}

export function loadSession(){
 recoveryNotice="";
 let primaryRaw=null;
 try{
  primaryRaw=localStorage.getItem(KEY);
  if(primaryRaw)return parseStoredSession(primaryRaw);
 }catch(primaryError){
  try{
   const backupRaw=localStorage.getItem(BACKUP_KEY);
   const recovered=parseStoredSession(backupRaw);
   if(recovered){
    recoveryNotice="Your latest saved session could not be read, so the previous saved version has been restored. Check your progress before continuing.";
    try{localStorage.setItem(KEY,backupRaw);}catch{}
    return recovered;
   }
  }catch{}
  recoveryNotice="Your saved session could not be read and no usable backup was found. The stored data has been left untouched.";
  return null;
 }
 try{
  const backupRaw=localStorage.getItem(BACKUP_KEY);
  const recovered=parseStoredSession(backupRaw);
  if(recovered){
   recoveryNotice="Your saved session was missing, so the previous saved version has been restored.";
   try{localStorage.setItem(KEY,backupRaw);}catch{}
   return recovered;
  }
 }catch{}
 return null;
}

export function getSessionRecoveryNotice(){return recoveryNotice;}

export function saveSession(session){
 const serialized=JSON.stringify({...session,updatedAt:new Date().toISOString()});
 try{
  const currentRaw=localStorage.getItem(KEY);
  if(currentRaw){
   try{parseStoredSession(currentRaw);localStorage.setItem(BACKUP_KEY,currentRaw);}catch{}
  }
  localStorage.setItem(KEY,serialized);
 }catch(error){
  throw new Error("Your session could not be saved in this browser. Check available site storage and keep this page open before continuing.");
 }
}

export function clearSession(){
 try{
  localStorage.removeItem(KEY);
  localStorage.removeItem(BACKUP_KEY);
 }catch{
  throw new Error("The saved session could not be cleared from this browser.");
 }
}

export function levelForFame(fame,thresholds){let level=1;for(const item of thresholds){if(fame>=item.total_fame)level=item.level;}return Math.min(10,level);}
