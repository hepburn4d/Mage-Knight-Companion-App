import assert from "node:assert/strict";
import {loadSession,saveSession,clearSession,getSessionRecoveryNotice} from "../js/domain/session-store.js";

const values=new Map();
globalThis.localStorage={
 getItem(key){return values.has(key)?values.get(key):null;},
 setItem(key,value){values.set(key,String(value));},
 removeItem(key){values.delete(key);}
};

assert.equal(loadSession(),null);
assert.equal(getSessionRecoveryNotice(),"");

const first={hero:"Arythea",round:1};
saveSession(first);
assert.equal(loadSession().hero,"Arythea");
assert.ok(loadSession().updatedAt);

const second={hero:"Tovak",round:2};
saveSession(second);
assert.equal(JSON.parse(values.get("mage-knight-companion.session.backup.v1")).hero,"Arythea");
assert.equal(loadSession().hero,"Tovak");

values.set("mage-knight-companion.session.v1","{invalid json");
const recovered=loadSession();
assert.equal(recovered.hero,"Arythea");
assert.match(getSessionRecoveryNotice(),/previous saved version has been restored/);
assert.equal(JSON.parse(values.get("mage-knight-companion.session.v1")).hero,"Arythea");

values.set("mage-knight-companion.session.v1","{invalid json");
values.set("mage-knight-companion.session.backup.v1","[]");
assert.equal(loadSession(),null);
assert.match(getSessionRecoveryNotice(),/no usable backup/);
assert.equal(values.get("mage-knight-companion.session.v1"),"{invalid json");

clearSession();
assert.equal(values.has("mage-knight-companion.session.v1"),false);
assert.equal(values.has("mage-knight-companion.session.backup.v1"),false);

const blocked={
 getItem(){return null;},
 setItem(){throw new Error("storage blocked");},
 removeItem(){throw new Error("storage blocked");}
};
globalThis.localStorage=blocked;
assert.throws(()=>saveSession({hero:"Goldyx"}),/could not be saved in this browser/);
assert.throws(()=>clearSession(),/could not be cleared/);
console.log("Session store tests passed.");
