// Long-life fixtures settle the new mandatory annual decision on the low-risk path.
import {act,choose,currentEvent} from '../src/destinies/engine.mjs';
export function advanceResolvedYear(g){
 const n=act(g,'year');
 return currentEvent(n)?.annual?choose(n,'steady'):n;
}
