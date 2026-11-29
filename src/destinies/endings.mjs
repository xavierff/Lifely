// Original authored retrospective sequences. These are narrative epilogues, not a scripted forced plot.
export const finales={
 tide:{
 community:['The lights across Halewater','At dusk, lights mark the channels between the floating districts. The harbor’s institutions remember a life devoted to keeping the community stable.','The new generation faces its own storms; the city’s future remains theirs to determine.'],
 scholar:['The sound of the deep','The research notes describe an unusual gift in the language of patient study rather than spectacle.','New investigators will test those ideas and find their own explanations.'],
 prosperity:['The ledger of the docks','The record of a prosperous career tells of resources accumulated and opportunities pursued.','The next owners must decide what purpose that prosperity will serve.'],
 family:['Home at the waterline','Beyond public accomplishments, the personal record carries the names and choices that shaped a private life.','The harbor continues to change, but the memory of home belongs to those who knew it.'],
 quiet:['An unremarkable morning','Ordinary boats cross the harbor and ordinary work continues. Not every extraordinary beginning becomes a public legend.','The life is complete without needing the city to turn it into a myth.']},
 crown:{
 community:['The assembly after sunset','The island assemblies keep debating long after one leader’s lifetime has ended. Their stability is the measure of this civic legacy.','The next generation decides how to govern; no single regent owns the islands’ future.'],
 scholar:['Margins of the charter','The record of a life devoted to knowledge remains beside the island charters.','Future scholars can question the methods, disagree and write new chapters of their own.'],
 prosperity:['The open harbor','The islands’ commercial history preserves a record of accumulated prosperity.','New leaders and merchants inherit opportunities, not an obligation to repeat the past.'],
 family:['Beyond the council chamber','The title of regent matters less in the personal record than the bonds sustained across a lifetime.','The islands continue their affairs while the family remembers a different kind of history.'],
 quiet:['A name in the register','A familiar name closes one chapter of the island register. Not every mandate needs to become a monument.','The ferries depart again, carrying the next generation toward its own decisions.']},
 echo:{
 community:['The archive’s open doors','The city’s public record reflects a life that strengthened its institutions. The work of keeping records trustworthy does not end with one archivist.','Future residents will bring their own questions, corrections and memories.'],
 scholar:['A page left unfinished','The archive of a lifetime preserves the pursuit of understanding. Its questions invite further study rather than a final claim of certainty.','Other scholars will examine the record and make discoveries of their own.'],
 prosperity:['The bookseller’s accounts','The financial record tells of a prosperous life built in the world of books and evidence.','Those who inherit its opportunities must choose their own relationship to knowledge and commerce.'],
 family:['The private collection','The intimate record of a life is more than the city’s public archive. Its strongest themes are closeness and care.','The people who remain may preserve memories on their own terms.'],
 quiet:['The last blank page','The archive contains countless ordinary lives, and this one is no less worthy for remaining private.','The final page closes, leaving the city free to continue its own story.']}
};
export const finaleCount=()=>Object.values(finales).reduce((n,p)=>n+Object.keys(p).length,0);
export function finaleFor(pack,ending,descendant=false){if(descendant)return ['A new chapter closes','The descendant’s life belongs to them, not to the ancestor whose name opened the family story.','The family record now holds another independent lifetime.'];return finales[pack]?.[ending]||null;}
