import E from '../engine.mjs';
import {SLOT_KEYS,validLife} from '../destinies/engine.mjs';
import {lifeSlotKey} from '../mandarin/learning.mjs';
import {savedLifeIdentity,lifeRequest} from './life-navigation.mjs';
import {deleteLifeSlot} from '../save-recovery.mjs';
export async function deleteSavedLife(storage,entry){
 const r=lifeRequest(entry.mode,'load',entry),fiction=r.mode==='destinies';
 await deleteLifeSlot(storage,fiction?SLOT_KEYS[r.slot-1]:lifeSlotKey(r.mode,r.slot),fiction?validLife:E.validate,r.id,savedLifeIdentity);
}
