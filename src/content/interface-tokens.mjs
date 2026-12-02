// Presentation-only cross-mode tokens. Keep semantic accents distinct.
export const interfaceTokens={touch:44,cardRadius:14,controlRadius:9,gap:8,body:14,bodyLine:20,caption:12,captionLine:18,heading:21,contentMax:760};
export const modeIdentity={
 classic:{label:'Classic Life',header:'#174B3D',accent:'#B9EB78'},
 mandarin:{label:'Mandarin Life',header:'#85351F',accent:'#FFE0B8'},
 destinies:{label:'Alternate Destinies',header:'#403653',accent:'#D4B9FF'}
};
export const modeHeader=id=>modeIdentity[id]||modeIdentity.classic;
export function keepDestinyMounted(experience,chooser){return experience==='destinies';}
