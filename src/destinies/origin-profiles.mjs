// Optional founding-life premises. All retain the same protagonist and authored opening event.
export const originProfiles={
 tide:[
  {id:'dock-apprentice',title:'Dock apprentice',tag:'Community ties · limited resources',history:'Before the storm, you spent most evenings repairing pumps with Ila on the floating dock. You know the residents and their routines, but have little money or time for formal study.',delta:{mastery:-6,wealth:-12,bond:14,world:5,energy:-5},trust:{ila:12,ren:-6}},
  {id:'scholarship-student',title:'Scholarship student',tag:'Technical preparation · distant family',history:'Before the storm, you devoted your spare hours to scholarship coursework and instrument calibration. Your technical preparation is stronger, but time away from the dock has weakened some personal ties.',delta:{mastery:15,wealth:5,bond:-14,world:-5,energy:-10},trust:{ila:-10,ren:8}}
 ],
 crown:[
  {id:'harbor-mediator',title:'Harbor mediator',tag:'Public trust · strained treasury',history:'Before the oath, you helped ferry crews and small islands negotiate access to the harbors. Your local relationships are strong, but the treasury offers little room for expensive compromises.',delta:{mastery:5,wealth:-22,reputation:8,world:9,bond:6},trust:{jo:10,tal:6}},
  {id:'treasury-adviser',title:'Treasury adviser',tag:'Financial preparation · political distance',history:'Before the oath, you worked closely with the provincial accounts office. You have a stronger financial position and experience reviewing budgets, but many island representatives barely know you.',delta:{mastery:12,wealth:18,reputation:-12,world:-8,bond:-8},trust:{jo:-8,tal:-10}}
 ],
 echo:[
  {id:'neighborhood-archivist',title:'Neighborhood archivist',tag:'Community confidence · fewer instruments',history:'Before the ledger disappeared, you helped neighbors search old municipal records and preserve their family histories. Local people trust your work, but access to specialist recording equipment is limited.',delta:{mastery:-10,wealth:-8,reputation:12,world:6,bond:10},trust:{ada:9,ves:-5}},
  {id:'technical-conservator',title:'Technical conservator',tag:'Advanced analysis · personal distance',history:'Before the ledger disappeared, you concentrated on preserving fragile recordings and calibrating archive equipment. Your analytical preparation is stronger, though your work has left less time for relationships outside the archive.',delta:{mastery:16,wealth:8,energy:-12,bond:-12,reputation:-5},trust:{ada:-10,ves:9}}
 ]
};
export const originProfile=(pack,id)=>originProfiles[pack]?.find(p=>p.id===id)||null;
export const validOrigin=(pack,id)=>id===undefined||id==='origin'||id==='later'||!!originProfile(pack,id);
export function originStats(pack,initial,id){const p=originProfile(pack,id);if(!p)return {...initial};return Object.fromEntries(Object.entries(initial).map(([k,v])=>[k,Math.max(0,Math.min(100,v+(p.delta[k]||0)))]));}
