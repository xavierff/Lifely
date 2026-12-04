// Read-only projection of existing inventories. Never creates assets or executes actions.
import {luxuryTypes} from './luxury-lifestyle.mjs';
export const shoppingGroups=[{id:'vehicles',name:'Vehicles',icon:'🚗'},{id:'homes',name:'Homes & rentals',icon:'🏡'},{id:'luxury',name:'Luxury collection',icon:'💎'},{id:'clothing',name:'Clothing',icon:'👕'}];
const groupFor=(id)=>id==='car'?'vehicles':'homes';
const money=n=>Math.round(n);
const findCommands=(commands,ids)=>commands.filter(c=>ids.includes(c.id));
export function assetDirectory(s,assets,c,property,lifestyle,commands){
 const owned=[],shop=[];
 for(const spec of assets){
  const p=s.properties.find(x=>x.id===spec.id),group=groupFor(spec.id),price=money(spec.cost*c.cost),upkeep=money(spec.upkeep*c.cost);
  if(p){
   const ids=['sell:'+p.id,'luxury:renovate:'+p.id,...(p.id==='car'?['lifestyle:service:car']:['renttenant:','rentrepair:','rentraise:','rentlower:'].map(x=>x+p.id))];
   owned.push({key:'standard-'+p.id,group,name:spec.name,value:p.value,upkeep,condition:p.id==='car'?(p.vehicle?.condition??85):p.rental?.condition??null,note:p.vehicle?.fault|| (spec.rent?(p.rental?.occupied?'Tenant: '+p.rental.tenant:'Vacant'):null),commands:findCommands(commands,ids),resale:money(p.value*.95),source:'Standard asset'});
  }else shop.push({key:'standard-'+spec.id,group,name:spec.name,price,upkeep,commands:findCommands(commands,['buy:'+spec.id])});
 }
 for(const p of property.properties.filter(x=>x.playerOwned)){
  owned.push({key:'market-'+p.id,group:'homes',name:p.name,value:p.value,equity:p.equity,mortgage:p.mortgage?.balance||0,condition:p.condition,note:p.tenant?'Tenant: '+p.tenant:'Vacant',commands:commands.filter(c=>c.id.startsWith('propertymarket:')&&Number(c.id.split(':')[2])===p.id),source:'Market property'});
 }
 for(const spec of luxuryTypes){
  const p=s.luxury?.holdings.find(x=>x.id===spec.id),price=money(spec.cost*c.cost),upkeep=money(price*spec.upkeep);
  if(p)owned.push({key:'luxury-'+p.id,group:'luxury',name:spec.name,value:p.value,upkeep,condition:p.condition,commands:findCommands(commands,['luxury:sell:'+p.id,'luxury:service:'+p.id]),resale:money(p.value*.92),source:'Luxury asset'});
  else shop.push({key:'luxury-'+spec.id,group:'luxury',name:spec.name,price,upkeep,commands:findCommands(commands,['luxury:buy:'+spec.id])});
 }
 for(const p of lifestyle.outfits){
  if(p.owned)owned.push({key:'clothing-'+p.id,group:'clothing',name:p.name,value:null,note:p.defect?'Defect: '+p.defect:p.selected?'Currently wearing':'In wardrobe',equip:p.id,commands:findCommands(commands,['lifestyle:refund:'+p.id,'lifestyle:exchange:'+p.id]),source:'Personal possession'});
  else shop.push({key:'clothing-'+p.id,group:'clothing',name:p.name,price:p.price,commands:findCommands(commands,['lifestyle:outfit:'+p.id])});
 }
 return {owned,shop,cash:s.cash,age:s.age,value:owned.reduce((a,p)=>a+(p.value??0),0),equity:owned.reduce((a,p)=>a+(p.equity??p.value??0),0)};
}
