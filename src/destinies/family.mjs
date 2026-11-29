// Player household: separate from autonomous resident-to-resident households.
const bound=n=>Math.max(0,Math.min(100,n));
const int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
const copy=x=>JSON.parse(JSON.stringify(x));
const names={tide:['Noa Venn','Aven Venn','Lumi Venn'],crown:['Eli Anvik','Rin Anvik','Sami Anvik'],echo:['Noa Keel','Lio Keel','Ari Keel']};
const companions={tide:[['Cal Rusk','Independent boat designer',23],['Tessa Mire','Community musician',21]],crown:[['Dane Pell','Traveling botanist',26],['Iona Sevrin','Harbor architect',25]],echo:[['Maren Holt','Independent illustrator',30],['Tavi Reed','Restoration specialist',32]]};
const career={tide:['Marine engineer','Independent teacher','Harbor artist'],crown:['Public accountant','Ferry designer','Community organizer'],echo:['Archivist','Book designer','Independent researcher']};
const newCompanions={tide:['Ari Moss','Sana Brill'],crown:['Milo Orr','Nila Fen'],echo:['Vera Linn','Oren Ash']};
const contactName=(pack,j,gen)=>gen===1?companions[pack][j][0]:newCompanions[pack][j]+' ('+gen+')';
const childName=(pack,j,gen)=>names[pack][j]+(gen===1?'':' ('+(gen+1)+')');
export function makeFamily(pack,day=0,generation=1,playerAge=24){const year=Math.floor(day/365);return {generation,year,contacts:companions[pack].map(([name,job,age],j)=>{const a=generation===1?age+year:Math.max(18,Math.min(85,playerAge+(j?1:-2)));return {id:'companion-'+j,name:contactName(pack,j,generation),job,age:Math.min(88,a),alive:a<88,trust:45+j*5,status:a<88?'single':'deceased',last:-365}}),partner:null,children:[],will:null,memorials:[],lastChild:-730};}
export function validFamily(f,pack,day){
 if(!f||!int(f.generation??1,1,8)||f.year!==Math.floor(day/365)||!Array.isArray(f.contacts)||f.contacts.length!==2||!Array.isArray(f.children)||f.children.length>3||!Array.isArray(f.memorials)||f.memorials.length>8||!int(f.lastChild,-730,day))return false;
 const ids=new Set();for(const [j,c] of f.contacts.entries()){if(c.id!=='companion-'+j||c.name!==contactName(pack,j,f.generation??1)||c.job!==companions[pack][j][1]||!int(c.age,18,88)||typeof c.alive!=='boolean'||c.alive!==(c.age<88)||!int(c.trust,0,100)||!int(c.last,-365,day)||!['single','dating','married','separated','deceased'].includes(c.status)||!c.alive&&c.status!=='deceased'||c.alive&&c.status==='deceased')return false;ids.add(c.id)}
 const attached=f.contacts.filter(c=>['dating','married'].includes(c.status));if(f.partner===null?attached.length!==0:attached.length!==1||attached[0].id!==f.partner||!attached[0].alive)return false;
 for(const [j,c] of f.children.entries()){if(c.id!=='child-'+j||ids.has(c.id)||c.name!==childName(pack,j,f.generation??1)||!int(c.age,0,88)||typeof c.alive!=='boolean'||c.alive!==(c.age<88)||!ids.has(c.otherParent)||!int(c.trust,0,100)||!int(c.education,0,100)||!int(c.last,-365,day)||typeof c.job!=='string'||!['Child',...career[pack],'Retired'].includes(c.job))return false;ids.add(c.id)}
 return (f.will===null||f.children.some(c=>c.id===f.will))&&f.memorials.every(x=>typeof x==='string'&&x.length<=150);
}
const remember=(f,msg)=>{f.memorials=[...f.memorials,msg].slice(-8)};
export function tickFamily(f,pack,day,log){
 for(let y=f.year+1;y<=Math.floor(day/365);y++){f.year=y;
  for(const c of f.contacts){if(!c.alive)continue;c.age++;if(c.age>=88){c.alive=false;c.status='deceased';if(f.partner===c.id)f.partner=null;remember(f,c.name+' passed away.');log(c.name+' passed away.');}else if(c.status==='married'||c.status==='dating'){c.trust=bound(c.trust-2);if(c.trust<20){c.status='separated';f.partner=null;log(c.name+' ended the relationship after prolonged estrangement.')}}}
  for(const c of f.children){if(!c.alive)continue;c.age++;if(c.age>=88){c.alive=false;remember(f,c.name+' passed away.');log(c.name+' passed away.');}else if(c.age===18){c.job=career[pack][(c.education>=70?0:c.education>=45?1:2)];log(c.name+' independently chose a career: '+c.job+'.');}else if(c.age===65){c.job='Retired';log(c.name+' retired.');}}
 }
}
export function familyOptions(f,age,day,stats){
 if(age<18)return [];
 const result=[];for(const c of f.contacts){if(!c.alive)continue;const ready=day-c.last>=90;
 if(f.partner===null&&['single','separated'].includes(c.status)){result.push({id:'meet:'+c.id,label:'Spend time with '+c.name,detail:'90-day cooldown · build mutual trust',disabled:!ready||stats.energy<5});if(c.trust>=65)result.push({id:'date:'+c.id,label:'Ask '+c.name+' to date',detail:'Mutual trust required',disabled:!ready});}
 if(f.partner===c.id){result.push({id:'care:'+c.id,label:'Make time for '+c.name,detail:'90-day cooldown · restore trust',disabled:!ready||stats.energy<5});if(c.status==='dating')result.push({id:'marry:'+c.id,label:'Propose to '+c.name,detail:'Trust 80 · resources 8',disabled:!ready||c.trust<80||stats.wealth<8});result.push({id:'separate:'+c.id,label:'End relationship with '+c.name,detail:'Preserves existing family ties'});if(c.status==='married'&&age<=55&&c.age<=55&&f.children.length<3)result.push({id:'adopt:'+c.id,label:'Welcome a child together',detail:'Adoption · trust 75 · resources 15 · two-year spacing',disabled:c.trust<75||stats.wealth<15||day-f.lastChild<730});}
 }
 for(const c of f.children){if(!c.alive)continue;result.push({id:'child-care:'+c.id,label:'Spend time with '+c.name,detail:'90-day cooldown · connection and learning',disabled:day-c.last<90||stats.energy<5});if(c.age<18)result.push({id:'education:'+c.id,label:'Support '+c.name+'’s education',detail:'Resources 6 · 90-day cooldown',disabled:day-c.last<90||stats.wealth<6});if(c.age>=18&&f.will!==c.id)result.push({id:'will:'+c.id,label:'Name '+c.name+' as successor',detail:'Adult heir; no transfer until death'});}
 return result;
}
export function familyAction(f,pack,age,day,stats,id){const a=familyOptions(f,age,day,stats).find(x=>x.id===id&&!x.disabled);if(!a)throw Error('Family action unavailable');const [verb,key]=id.split(':'),c=f.contacts.find(x=>x.id===key),child=f.children.find(x=>x.id===key);let delta={},days=30,text=a.label;
 if(verb==='meet'||verb==='care'){c.trust=bound(c.trust+10);c.last=day;delta={energy:-5,bond:5};}
 else if(verb==='date'){f.partner=c.id;c.status='dating';c.last=day;delta={bond:8};}
 else if(verb==='marry'){f.partner=c.id;c.status='married';c.last=day;delta={wealth:-8,bond:12};}
 else if(verb==='separate'){f.partner=null;c.status='separated';c.last=day;c.trust=bound(c.trust-12);delta={bond:-8};}
 else if(verb==='adopt'){const j=f.children.length;f.children.push({id:'child-'+j,name:childName(pack,j,f.generation??1),age:0,alive:true,otherParent:c.id,trust:65,education:30,job:'Child',last:day});f.lastChild=day;delta={wealth:-15,bond:15,energy:-5};text='Welcomed '+childName(pack,j,f.generation??1)+' through adoption.';}
 else if(verb==='child-care'){child.last=day;child.trust=bound(child.trust+10);if(child.age<18)child.education=bound(child.education+3);delta={energy:-5,bond:5};}
 else if(verb==='education'){child.last=day;child.education=bound(child.education+12);delta={wealth:-6,bond:3};}
 else if(verb==='will'){f.will=child.id;days=1;}
 return {delta,days,text};
}
export function heirs(f){return f.children.filter(c=>c.alive&&c.age>=18).map(c=>({...c,designated:c.id===f.will})).sort((a,b)=>Number(b.designated)-Number(a.designated)||b.age-a.age)}
export function familySummary(f){return {partner:f.contacts.find(c=>c.id===f.partner)||null,contacts:f.contacts,children:f.children,will:f.will,memorials:f.memorials,heirs:heirs(f)}}
