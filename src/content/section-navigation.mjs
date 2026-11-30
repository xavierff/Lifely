// Stable jump destinations for long tabs, independent of the current activity list.
const sections={
 Life:[['life-activities','Activities'],['life-school','School life'],['life-outings','Outings'],['life-ambitions','Ambitions'],['life-hobbies','Hobbies'],['life-journal','Journal']],
 People:[['people-circle','Relationships'],['people-family','Family'],['people-transitions','Co-parenting'],['people-stories','Family stories']],
 Work:[['work-education','Education & career'],['work-chapters','Career goals'],['work-specialist','Career projects'],['work-jobs','Job board']],
 World:[['world-paths','Life paths'],['world-neighborhood','Neighborhoods'],['world-cities','Cities'],['world-events','Public events'],['world-chronicle','World history']],
 Money:[['money-overview','Overview'],['money-product','Product studio'],['money-regions','Regional markets'],['money-investments','Investments'],['money-property','Properties'],['money-companies','Companies'],['money-bank','Savings']],
 More:[['more-collection','Collection'],['more-challenges','Challenges'],['more-achievements','Achievements'],['more-settings','Save & settings']]
};
export function sectionLinks(tab,{adult=true,blocked=false,age=adult?30:10,schoolVisible=age>=6&&age<=18,business=false}={}){
 return (sections[tab]||[]).filter(([id])=>!(id==='life-school'&&!schoolVisible)&&!(['life-outings','life-hobbies'].includes(id)&&age<6)&&!(id==='money-product'&&!business)&&!(!adult&&['people-family','work-specialist','world-neighborhood','money-regions','money-investments','money-property','money-companies'].includes(id))&&!(blocked&&['work-jobs','money-bank'].includes(id))).map(([id,label])=>({id,label}));
}
