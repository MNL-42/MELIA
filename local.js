// Réponses intégrées : aucune connexion à l'IA, aucun quota utilisé
function localReply(q,name){
  if(q.length>90)return null;
  const calc=q.replace(/,/g,'.').replace(/×|x/gi,'*').replace(/÷/g,'/').match(/^\s*(?:combien (?:font?|fait) |calcule )?(-?\d+(?:\.\d+)?)\s*([-+*\/])\s*(-?\d+(?:\.\d+)?)\s*[=?]*\s*$/i);
  if(calc){const a=+calc[1],b=+calc[3],o=calc[2];if(o==='/'&&!b)return 'On ne peut pas diviser par zéro.';const r=o==='+'?a+b:o==='-'?a-b:o==='*'?a*b:a/b;return `Ça fait ${+r.toFixed(6)}.`.replace(/(\d)\.(\d)/,'$1,$2')}
  const t=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').replace(/([a-z])\1{2,}/g,'$1')
    .replace(/\b(melia|stp|svp|alors|dis moi|s il te plait|hein|oh)\b/g,' ').replace(/\bcv\b/g,'ca va').replace(/\b(slt|slu)\b/g,'salut').replace(/\b(bjr|bjrs)\b/g,'bonjour').replace(/\bbsr\b/g,'bonsoir').replace(/\s+/g,' ').trim();
  const pick=a=>a[Math.random()*a.length|0],n=name?' '+name:'',is=r=>new RegExp('^(?:'+r+')$').test(t);
  const G='(?:salut|bonjour|bonsoir|coucou|allo|yo|hello|hi|hey|re)',H='(?:(?:comment )?(?:ca va|tu vas|vas tu|allez vous|vous allez|tu te portes|vas)(?: bien| aujourd hui)?|tu vas bien|est ce que (?:tu vas bien|ca va)|quoi de neuf|la forme)';
  if(is(G+'(?: a toi)?'))return pick([`${t.startsWith('bonsoir')?'Bonsoir':'Bonjour'}${n} ! Comment puis-je t’aider ?`,`Salut${n} ! Je t’écoute.`,`Ravie de te retrouver${n}. Que fait-on ?`]);
  if(is('(?:'+G+' )?'+H))return pick(['Je vais très bien, merci ! Et toi ?',`Tout va bien${n}. Et de ton côté ?`,'En pleine forme. Comment puis-je t’aider ?']);
  const R=[
   ['(?:moi )?(?:ca va|je vais)(?: tres)?(?: bien)?(?: merci)?(?: et toi)?|bien(?: et toi| merci)?|tranquille',['Super ! Que puis-je faire pour toi ?','Ça me fait plaisir. On commence ?']],
   ['(?:ok )?merci(?: beaucoup| bien| infiniment)?|thanks|thank you',['Avec plaisir !',`Je t’en prie${n}.`,'C’est normal.']],
   ['au revoir|bye|a plus(?: tard)?|a bientot|a demain|ciao|bonne (?:journee|soiree)',['À bientôt !','Au revoir, prends soin de toi.']],
   ['bonne nuit',['Bonne nuit, repose-toi bien.']],
   ['ok|okay|d accord|dac|super|cool|parfait|genial|top|bien',['Très bien. Autre chose ?','Parfait, je reste disponible.']],
   ['(?:qui es tu|tu es qui|c est qui|comment tu t appelles|quel est ton nom|presente toi)',['Je suis Melia, l’assistante intelligente de MNL INDUSTRIE.']],
   ['qui (?:t a|ta) (?:cree|creee|concu|fabrique|invente)|qui est ton (?:createur|concepteur)|tu viens d ou|qui t a fait',['J’ai été créée par MNL INDUSTRIE, dirigée par Manassé.']],
   ['(?:c est quoi|qu est ce que) mnl(?: industrie)?',['MNL INDUSTRIE est l’entreprise qui m’a créée. Melia est l’un de ses produits.']],
   ['(?:tu es|es tu) (?:un |une )?(?:humain|humaine|robot|personne|ia)',['Je suis une intelligence artificielle, pas une personne.']],
   ['(?:tu es|es tu) (?:chatgpt|gemini|claude)|quelle (?:ia|api|technologie) (?:utilises tu|es tu)|quel modele (?:utilises tu|es tu)',['Je suis Melia, de MNL INDUSTRIE. Mes détails techniques ne sont pas publics.']],
   ['(?:que|qu est ce que) (?:sais|peux) tu faire|tu (?:sais|peux) faire quoi|aide moi|aide|help',['Je peux discuter, écrire, expliquer des cours, traduire, gérer tes tâches et te donner des idées.']],
   ['quelle heure(?: est il)?|il est quelle heure|l heure',[`Il est ${new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}.`]],
   ['quel jour(?: sommes nous| on est| est on)?|on est quel jour|la date|quelle (?:est la )?date(?: aujourd hui)?|date du jour',[`Nous sommes le ${new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}.`]],
   ['(?:raconte(?: moi)? )?une blague|fais moi rire',['Pourquoi les poissons détestent l’ordinateur ? À cause du net.','Que dit un zéro à un huit ? Jolie ceinture !','Quel est le comble pour un électricien ? Ne pas être au courant.']],
   ['(?:motive|encourage) moi',['Un petit pas aujourd’hui vaut mieux qu’un grand plan jamais commencé.','Tu as déjà commencé : continue.']],
   ['(?:je t aime bien|tu es (?:belle|gentille|intelligente|forte))',['Merci, c’est gentil.']],
   ['mbote(?: na yo)?',['Mbote ! Ozali malamu ?']],['sango nini|ozali malamu|ndenge nini',['Nazali malamu, matondo. Yo pe ?']],['matondo(?: mingi)?',['Eloko te.']],
   ['jambo|habari(?: yako| gani)?|mambo',['Jambo ! Habari yako ?']],['asante(?: sana)?',['Karibu.']],['how are you',['I’m fine, thank you. How can I help?']]];
  for(const[r,a]of R)if(is(r))return pick(a);
  const cap=t.match(/^(?:quelle est )?(?:la )?capitale (?:de la |de l |du |des |de )(.+)$/);
  const C={rdc:'Kinshasa','republique democratique du congo':'Kinshasa',congo:'Brazzaville (pour la RDC : Kinshasa)',angola:'Luanda',rwanda:'Kigali',burundi:'Gitega',ouganda:'Kampala',kenya:'Nairobi',tanzanie:'Dodoma',zambie:'Lusaka',cameroun:'Yaoundé',gabon:'Libreville',nigeria:'Abuja',ghana:'Accra',senegal:'Dakar',mali:'Bamako',maroc:'Rabat',algerie:'Alger',tunisie:'Tunis',egypte:'Le Caire',ethiopie:'Addis-Abeba',france:'Paris',belgique:'Bruxelles',suisse:'Berne',canada:'Ottawa','etats unis':'Washington',chine:'Pékin',japon:'Tokyo',inde:'New Delhi',bresil:'Brasilia',allemagne:'Berlin',italie:'Rome',espagne:'Madrid',portugal:'Lisbonne','royaume uni':'Londres',russie:'Moscou'};
  return cap&&C[cap[1]]?`La capitale est ${C[cap[1]]}.`:null;
}
