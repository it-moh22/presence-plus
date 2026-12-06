new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})

{
const $=s=>document.querySelector(s),app=$('#app');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
let L=LS.get('ft-lang')==='en'?'en':'fr';
const D={fr:{
app:'Présence+',tag:'La feuille rose, version numérique : chaque quart d’agence rempli, signé, confirmé et vérifié en ligne.',
choose:'Choisissez votre compte',pin:'NIP (4 chiffres)',enter:'Entrer',badpin:'Nom d’utilisateur ou mot de passe incorrect.',demo:'Démo : le NIP sert à choisir un rôle, ce n’est pas une vraie sécurité.',
logout:'Quitter',loading:'Chargement des données…',nodb:'La base de données n’est pas disponible dans cette vue. Ouvrez la page sur claude.ai en étant connecté.',slow:'Les données tardent à arriver. Elles peuvent être incomplètes.',ro:'Lecture seule : votre accès à cette page ne permet pas d’enregistrer. Demandez au propriétaire de vous donner l’accès Contributeur.',
setup:'Première configuration',setupT:'Créez la résidence et le compte de la direction',resName:'Nom de la résidence',dirName:'Nom du directeur ou de la directrice',create:'Créer',
dash:'Tableau de bord',verify:'À vérifier',confirm:'À confirmer',all:'Toutes les feuilles',mine:'Mes feuilles',newS:'Nouvelle feuille',forms:'Formulaires',users:'Utilisateurs',agencies:'Agences',myAg:'Mon agence',emps:'Employés',
r_directeur:'Directeur(trice)',r_coordonnateur:'Coordonnateur(trice)',r_agence_proprio:'Propriétaire d’agence',r_agence_employe:'Employé(e) d’agence',
s_a_confirmer:'À confirmer',s_a_verifier:'À vérifier',s_approuve:'Approuvée',s_retourne:'Retournée',
p_week:'7 derniers jours',p_30:'30 derniers jours',p_month:'Ce mois-ci',p_last:'Mois dernier',p_90:'90 derniers jours',p_all:'Tout',allAg:'Toutes les agences',allSt:'Tous les statuts',search:'Rechercher un nom…',
k_appr:'heures approuvées',k_pend:'heures en attente',k_shifts:'quarts approuvés',k_queue:'feuilles à traiter',
byDay:'Heures par jour',byWeek:'Heures par semaine',byAg:'Heures par agence',byProf:'Heures par profession',byEmp:'Par employé(e)',approved:'Approuvées',pending:'En attente',
emp:'Employé(e)',agency:'Agence',profession:'Profession',date:'Date',start:'Début',end:'Fin',pause:'Pause (min)',total:'Total',hours:'Heures',shifts:'Quarts',status:'Statut',form:'Formulaire',
copyCsv:'Copier en CSV',copied:'Copié dans le presse-papiers',noData:'Aucune feuille pour cette période.',noQueue:'Rien à traiter. Tout est à jour.',
toVerify:'À vérifier maintenant',seeAll:'Tout voir',back:'← Retour',
sigEmp:'Signature de l’employé(e)',sigCoord:'Confirmation, coordination',sigDir:'Vérification, direction',signHere:'Signez ici avec le doigt ou la souris',clear:'Effacer',
submit:'Signer et envoyer',resubmit:'Corriger et renvoyer',save:'Enregistrer',cancel:'Annuler',del:'Supprimer',sure:'Confirmer ?',edit:'Modifier',
needSig:'La signature est requise.',needF:'Champ requis : ',sent:'Feuille envoyée à la coordination',
confirmBtn:'Confirmer et signer',approveBtn:'Approuver et signer',returnBtn:'Retourner à l’employé(e)',note:'Commentaire',needNote:'Ajoutez un commentaire pour expliquer le retour.',
confirmed:'Feuille confirmée et envoyée à la direction',approvedT:'Feuille approuvée',returned:'Feuille retournée',
history:'Historique',h_submit:'a signé et envoyé',h_confirm:'a confirmé et signé',h_approve:'a vérifié et approuvé',h_return:'a retourné la feuille',h_resubmit:'a corrigé et renvoyé',
coordCan:'Vérifiez les heures avec l’employé(e), puis signez pour confirmer.',dirCan:'Vérifiez la feuille confirmée par la coordination, puis approuvez.',
waitC:'En attente de la coordination.',waitD:'En attente de la direction.',done:'Feuille approuvée. Aucune action requise.',retNote:'Retournée avec ce commentaire :',
tpl:'Choisir le formulaire',noTpl:'Aucun formulaire actif. La direction doit en créer un.',
newTpl:'Nouveau formulaire',tplName:'Nom du formulaire',tplDesc:'Description (affichée en haut de la feuille)',active:'Actif',inactive:'Inactif',fields:'Champs',core:'Champs de base (toujours présents)',
addF:'Ajouter un champ',label:'Libellé',type:'Type',required:'Requis',options:'Choix (séparés par des virgules)',
t_text:'Texte',t_textarea:'Texte long',t_number:'Nombre',t_select:'Liste de choix',t_checkbox:'Case à cocher',t_date:'Date',t_time:'Heure',
used:'feuilles',profs:'Professions proposées',profsH:'Une par ligne. Elles apparaissent dans la liste « Profession ».',settings:'Réglages de la résidence',
newU:'Nouvel utilisateur',name:'Nom complet',role:'Rôle',newPin:'NIP (4 chiffres)',pinKeep:'Laisser vide pour garder le NIP actuel',needAg:'Choisissez une agence pour ce rôle.',badPinF:'Le NIP doit avoir 4 chiffres.',self:'C’est vous',
newA:'Nouvelle agence',agName:'Nom de l’agence',phone:'Téléphone',people:'personnes',saved:'Enregistré',deleted:'Supprimé',err:'Échec de l’enregistrement. Réessayez.',
yes:'Oui',no:'Non',username:'Nom d’utilisateur',unameH:'3 à 30 caractères : lettres minuscules, chiffres, point, tiret',password:'Mot de passe',signin:'Connexion',demoT:'Comptes de démonstration',demoH:'Mot de passe pour tous : demo1234. Cliquez sur un compte pour entrer.',account:'Mon compte',changePw:'Changer mon mot de passe',curPw:'Mot de passe actuel',newPw:'Nouveau mot de passe',pwKeep:'Laisser vide pour ne pas changer',pwMin:'8 caractères minimum',pwChanged:'Mot de passe changé',offline:'Connexion au serveur perdue. Nouvel essai automatique…',
e_username_taken:'Ce nom d’utilisateur est déjà pris.',e_bad_username:'Nom d’utilisateur invalide : 3 à 30 caractères (lettres minuscules, chiffres, point, tiret).',e_invalid:'Vérifiez les champs du formulaire.',e_weak_password:'Le mot de passe doit avoir au moins 8 caractères.',e_bad_credentials:'Mot de passe actuel incorrect.',e_agency_has_users:'Cette agence a encore des utilisateurs. Retirez-les d’abord.',e_wrong_status:'Cette feuille a déjà été traitée par quelqu’un d’autre.',e_locked:'Cette feuille ne peut plus être modifiée.',e_signature:'La signature est requise.',e_forbidden:'Action non permise pour votre rôle.',e_too_many_attempts:'Trop d’essais. Réessayez dans 15 minutes.',e_agency_required:'Choisissez une agence pour ce rôle.',e_cannot_change_own_role:'Vous ne pouvez pas changer votre propre rôle.',e_template:'Ce formulaire n’est plus actif.',e_time:'Vérifiez la date et les heures.',e_note_required:'Ajoutez un commentaire pour expliquer le retour.',hint:'Les heures de nuit qui finissent après minuit sont calculées automatiquement.',sample:'Données d’exemple pour la démo.'
},en:{
app:'Présence+',tag:'The pink sheet, made digital: every agency shift filled in, signed, confirmed and verified online.',
choose:'Choose your account',pin:'PIN (4 digits)',enter:'Enter',badpin:'Wrong username or password.',demo:'Demo: the PIN picks a role, it is not real security.',
logout:'Sign out',loading:'Loading data…',nodb:'The database is not available in this view. Open the page on claude.ai while signed in.',slow:'Data is slow to arrive and may be incomplete.',ro:'Read only: your access to this page cannot save. Ask the owner for Contributor access.',
setup:'First setup',setupT:'Create the residence and the director’s account',resName:'Residence name',dirName:'Director’s name',create:'Create',
dash:'Dashboard',verify:'To verify',confirm:'To confirm',all:'All sheets',mine:'My sheets',newS:'New sheet',forms:'Forms',users:'Users',agencies:'Agencies',myAg:'My agency',emps:'Employees',
r_directeur:'Director',r_coordonnateur:'Coordinator',r_agence_proprio:'Agency owner',r_agence_employe:'Agency employee',
s_a_confirmer:'To confirm',s_a_verifier:'To verify',s_approuve:'Approved',s_retourne:'Returned',
p_week:'Last 7 days',p_30:'Last 30 days',p_month:'This month',p_last:'Last month',p_90:'Last 90 days',p_all:'All time',allAg:'All agencies',allSt:'All statuses',search:'Search a name…',
k_appr:'approved hours',k_pend:'pending hours',k_shifts:'approved shifts',k_queue:'sheets to process',
byDay:'Hours per day',byWeek:'Hours per week',byAg:'Hours by agency',byProf:'Hours by profession',byEmp:'By employee',approved:'Approved',pending:'Pending',
emp:'Employee',agency:'Agency',profession:'Profession',date:'Date',start:'Start',end:'End',pause:'Break (min)',total:'Total',hours:'Hours',shifts:'Shifts',status:'Status',form:'Form',
copyCsv:'Copy as CSV',copied:'Copied to clipboard',noData:'No sheets for this period.',noQueue:'Nothing to process. All caught up.',
toVerify:'To verify now',seeAll:'See all',back:'← Back',
sigEmp:'Employee signature',sigCoord:'Confirmation, coordinator',sigDir:'Verification, director',signHere:'Sign here with finger or mouse',clear:'Clear',
submit:'Sign and send',resubmit:'Fix and resend',save:'Save',cancel:'Cancel',del:'Delete',sure:'Confirm?',edit:'Edit',
needSig:'Signature is required.',needF:'Required field: ',sent:'Sheet sent to the coordinator',
confirmBtn:'Confirm and sign',approveBtn:'Approve and sign',returnBtn:'Return to employee',note:'Comment',needNote:'Add a comment explaining the return.',
confirmed:'Sheet confirmed and sent to the director',approvedT:'Sheet approved',returned:'Sheet returned',
history:'History',h_submit:'signed and sent',h_confirm:'confirmed and signed',h_approve:'verified and approved',h_return:'returned the sheet',h_resubmit:'fixed and resent',
coordCan:'Check the hours with the employee, then sign to confirm.',dirCan:'Check the sheet the coordinator confirmed, then approve.',
waitC:'Waiting for the coordinator.',waitD:'Waiting for the director.',done:'Sheet approved. Nothing to do.',retNote:'Returned with this comment:',
tpl:'Choose the form',noTpl:'No active form. The director needs to create one.',
newTpl:'New form',tplName:'Form name',tplDesc:'Description (shown at the top of the sheet)',active:'Active',inactive:'Inactive',fields:'Fields',core:'Core fields (always included)',
addF:'Add a field',label:'Label',type:'Type',required:'Required',options:'Choices (comma separated)',
t_text:'Text',t_textarea:'Long text',t_number:'Number',t_select:'Choice list',t_checkbox:'Checkbox',t_date:'Date',t_time:'Time',
used:'sheets',profs:'Professions offered',profsH:'One per line. They appear in the “Profession” list.',settings:'Residence settings',
newU:'New user',name:'Full name',role:'Role',newPin:'PIN (4 digits)',pinKeep:'Leave empty to keep the current PIN',needAg:'Choose an agency for this role.',badPinF:'PIN must be 4 digits.',self:'This is you',
newA:'New agency',agName:'Agency name',phone:'Phone',people:'people',saved:'Saved',deleted:'Deleted',err:'Save failed. Try again.',
yes:'Yes',no:'No',username:'Username',unameH:'3 to 30 characters: lowercase letters, digits, dot, dash',password:'Password',signin:'Sign in',demoT:'Demo accounts',demoH:'Password for all: demo1234. Click an account to sign in.',account:'My account',changePw:'Change my password',curPw:'Current password',newPw:'New password',pwKeep:'Leave empty to keep it',pwMin:'At least 8 characters',pwChanged:'Password changed',offline:'Lost connection to the server. Retrying automatically…',
e_username_taken:'This username is already taken.',e_bad_username:'Invalid username: 3 to 30 characters (lowercase letters, digits, dot, dash).',e_invalid:'Check the form fields.',e_weak_password:'Password must be at least 8 characters.',e_bad_credentials:'Current password is wrong.',e_agency_has_users:'This agency still has users. Remove them first.',e_wrong_status:'Someone else already processed this sheet.',e_locked:'This sheet can no longer be edited.',e_signature:'Signature is required.',e_forbidden:'Not allowed for your role.',e_too_many_attempts:'Too many attempts. Try again in 15 minutes.',e_agency_required:'Choose an agency for this role.',e_cannot_change_own_role:'You cannot change your own role.',e_template:'This form is no longer active.',e_time:'Check the date and times.',e_note_required:'Add a comment explaining the return.',hint:'Night shifts ending after midnight are calculated automatically.',sample:'Sample data for the demo.'
}};
const t=k=>D[L][k]??D.fr[k]??k;
const loc=()=>L==='fr'?'fr-CA':'en-CA';
const ROLES=['directeur','coordonnateur','agence_proprio','agence_employe'];
const STS=['a_confirmer','a_verifier','approuve','retourne'];
const FTYPES=['text','textarea','number','select','checkbox','date','time'];
const DEFPROF=['Préposé(e) aux bénéficiaires (PAB)','Infirmier(ère) auxiliaire','Infirmier(ère)','Aide de service','Cuisinier(ère)','Entretien ménager'];
const S={ready:false,needsSetup:false,data:{agencies:[],users:[],templates:[],sheets:[]},settings:null,meU:null,view:null,arg:null,filt:{period:'30',agency:'',status:'',q:''},tpl:null,editing:false,busy:false};

/* helpers */
const p2=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const today=()=>ymd(new Date());
const pd=s=>{const [y,m,d]=String(s||'').split('-').map(Number);return new Date(y||1970,(m||1)-1,d||1)};
const mins=s=>{const [h,m]=String(s||'0:0').split(':').map(Number);return (h||0)*60+(m||0)};
const calcH=(a,b,p)=>{if(!a||!b)return 0;let d=mins(b)-mins(a);if(d<=0)d+=1440;return Math.max(0,d-(+p||0))/60};
const fh=n=>(Math.round(n*100)/100).toLocaleString(loc(),{maximumFractionDigits:2})+' h';
const fdate=s=>s?pd(s).toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short',year:'numeric'}):'';
const fdt=s=>{try{return new Date(s).toLocaleString(loc(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
const byId=(c,id)=>S.data[c].find(x=>x.id===id);
const uname=id=>byId('users',id)?.name||'—';
const agname=id=>byId('agencies',id)?.name||'—';
const profs=()=>(S.settings?.professions?.length?S.settings.professions:DEFPROF);
const me=()=>S.meU;
const chip=s=>`<span class="chip st-${esc(s)}">${esc(t('s_'+s))}</span>`;
const sigSvg=d=>d?`<svg viewBox="0 0 300 100" aria-hidden="true"><path d="${String(d).replace(/[^ML0-9. -]/g,'')}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`:'';
const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2400)};
const opt=(v,l,sel)=>`<option value="${esc(v)}"${sel?' selected':''}>${esc(l)}</option>`;
const logo=`<svg class="logo" viewBox="0 0 30 36" aria-hidden="true"><path d="M3 2h18l6 6v26H3z" fill="#f9d3df"/><path d="M21 2v6h6" fill="#eeb1c4"/><path d="M7 14h16M7 19h16M7 24h10" stroke="#c2185b" stroke-width="2"/><path d="M7 30c3-4 5 2 8-1s4 1 7-1" stroke="#3d1838" stroke-width="1.6" fill="none"/></svg>`;
async function api(method,url,body){const r=await fetch(url,{method,headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,credentials:'same-origin'});
 let j={};try{j=await r.json()}catch(e){}if(!r.ok){const er=new Error(j.error||'http_'+r.status);er.status=r.status;er.code=j.error;throw er}return j}
const errMsg=e=>{const c=String(e?.code||'');if(c.startsWith('required:'))return t('needF')+c.slice(9);return t('e_'+c)!=='e_'+c?t('e_'+c):t('err')};
async function write(fn,okMsg){if(S.busy)return false;S.busy=true;try{await fn();if(okMsg)toast(okMsg);await load();return true}catch(e){console.error(e);if(e.status===401){S.meU=null;render()}else toast(errMsg(e));return false}finally{S.busy=false}}
async function load(){try{const d=await api('GET','/api/data');S.meU=d.me;S.settings=d.settings;S.data={agencies:d.agencies,users:d.users,templates:d.templates,sheets:d.sheets};S.ready=true;onData()}catch(e){if(e.status===401){S.meU=null;S.ready=true;const st=await api('GET','/api/status').catch(()=>({}));S.needsSetup=!!st.needsSetup;S.publicDemo=!!st.demo;S.pubName=st.name||'';render()}else{S.ready=true;S.offline=true;render()}}}
const now=()=>new Date().toISOString();

/* visibility */
function visible(){const u=me();if(!u)return[];const s=S.data.sheets;
 if(u.role==='agence_employe')return s.filter(x=>x.employeeId===u.id);
 if(u.role==='agence_proprio')return s.filter(x=>x.agencyId===u.agencyId);return s}
function navFor(u){const q=s=>S.data.sheets.filter(x=>x.status===s).length;
 if(u.role==='directeur')return[['dash',t('dash')],['queue',t('verify'),q('a_verifier')],['list',t('all')],['forms',t('forms')],['users',t('users')],['agencies',t('agencies')]];
 if(u.role==='coordonnateur')return[['queue',t('confirm'),q('a_confirmer')],['list',t('all')]];
 if(u.role==='agence_proprio')return[['dash',t('myAg')],['list',t('all')],['users',t('emps')]];
 return[['list',t('mine'),visible().filter(x=>x.status==='retourne').length],['new',t('newS')]]}

/* period */
function range(p){const n=new Date(),y=n.getFullYear(),m=n.getMonth();
 if(p==='week'){const a=new Date(y,m,n.getDate()-6);return[ymd(a),today()]}
 if(p==='month')return[ymd(new Date(y,m,1)),ymd(new Date(y,m+1,0))];
 if(p==='last')return[ymd(new Date(y,m-1,1)),ymd(new Date(y,m,0))];
 if(p==='30')return[ymd(new Date(y,m,n.getDate()-29)),today()];
 if(p==='90'){return[ymd(new Date(y,m,n.getDate()-89)),today()]}
 const ds=S.data.sheets.map(x=>x.date).filter(Boolean).sort();return[ds[0]||today(),ds[ds.length-1]||today()]}

/* ---------- render ---------- */
let ro=null;
function render(){
 if(ro){ro.disconnect();ro=null}
 if(!S.ready){app.innerHTML=`<main><p class="mute">${esc(t('loading'))}</p></main>`;return}
 if(!S.meU)return S.needsSetup?vSetup():vLogin();
 const u=me();
 const nav=navFor(u);if(!S.view||(!nav.some(n=>n[0]===S.view)&&!['sheet','edit','tpl','account'].includes(S.view)))S.view=nav[0][0];
 const tabsCur=['sheet','edit'].includes(S.view)?(u.role==='agence_employe'?'list':u.role==='coordonnateur'?'queue':S.prev||'list'):S.view==='tpl'?'forms':S.view;
 app.innerHTML=`${S.offline?`<div class="banner">${esc(t('offline'))}</div>`:''}
 <header class="top"><div class="brand">${logo}<span>${esc(t('app'))}</span>${S.settings?.name?`<span style="font-weight:500;opacity:.8">· ${esc(S.settings.name)}</span>`:''}</div>
 <div class="who"><b>${esc(u.name)}</b><br>${esc(t('r_'+u.role))}${u.agencyId?' · '+esc(agname(u.agencyId)):''}</div>
 <button class="btn s" data-act="go" data-v="account">${esc(t('account'))}</button><button class="btn s" data-act="lang">${L==='fr'?'English':'Français'}</button><button class="btn s" data-act="logout">${esc(t('logout'))}</button></header>
 <nav class="tabs" aria-label="Navigation">${nav.map(n=>`<button data-act="go" data-v="${n[0]}"${tabsCur===n[0]?' aria-current="page"':''}>${esc(n[1])}${n[2]?`<span class="n">${n[2]}</span>`:''}</button>`).join('')}</nav>
 <main id="main"></main>`;
 const m=$('#main');S.editing=false;
 ({account:vAccount,dash:vDash,queue:vQueue,list:vList,sheet:vSheet,new:vEdit,edit:vEdit,forms:vForms,tpl:vTpl,users:vUsers,agencies:vAgencies})[S.view](m,u);
}
function go(v,arg){if(['dash','queue','list'].includes(S.view))S.prev=S.view;S.view=v;S.arg=arg??null;S.tpl=null;render();window.scrollTo(0,0)}

/* setup + login */
function vSetup(){app.innerHTML=`<div class="login"><div class="l">${logo.replace('class="logo"','class="logo" style="width:60px;height:72px"')}<h1>${esc(t('app'))}</h1><p>${esc(t('tag'))}</p></div>
<div class="r"><form class="stackf card" id="fSetup" style="max-width:440px"><h2>${esc(t('setup'))}</h2><p class="mute small">${esc(t('setupT'))}</p>
<label>${esc(t('resName'))}<input name="res" required maxlength="80"></label><label>${esc(t('dirName'))}<input name="dir" required maxlength="80"></label>
<label>${esc(t('username'))}<input name="username" required minlength="3" maxlength="30" pattern="[A-Za-z0-9._\-]{3,30}" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username"><span class="mute small" style="font-weight:400">${esc(t('unameH'))}</span></label>
<label>${esc(t('password'))}<input name="password" type="password" required minlength="8" autocomplete="new-password"></label><button class="btn p">${esc(t('create'))}</button>
<button type="button" class="btn s" data-act="lang">${L==='fr'?'English':'Français'}</button></form></div></div>`}
function vLogin(){const demo=S.publicDemo;
app.innerHTML=`<div class="login"><div class="l"><h1>${esc(t('app'))}</h1>${S.pubName?`<p style="font-size:20px;font-weight:700;color:#fff;margin:0">${esc(S.pubName)}</p>`:''}<p>${esc(t('tag'))}</p>
<div class="mini" aria-hidden="true"><div><b>${esc(t('profession'))}</b><span>PAB</span></div><div><b>${esc(t('date'))}</b><span>${esc(fdate(today()))}</span></div><div><b>${esc(t('start'))} – ${esc(t('end'))}</b><span>07:00 – 15:00</span></div><div><b>${esc(t('total'))}</b><span>7,5 h</span></div><div style="border:0"><svg viewBox="0 0 120 34"><path d="M4 24c10-18 14 8 22-4s8-12 14 2 10-6 18-2 12 8 22-4 14 4 30 0" fill="none" stroke="currentColor" stroke-width="2"/></svg><span class="chip st-approuve" style="align-self:center">${esc(t('s_approuve'))}</span></div></div></div>
<div class="r"><form id="fLogin" class="stackf" style="max-width:420px;width:100%"><div class="head" style="margin:0"><h2>${esc(t('signin'))}</h2><button type="button" class="btn s" data-act="lang">${L==='fr'?'English':'Français'}</button></div>
<label>${esc(t('username'))}<input name="username" required maxlength="120" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false"></label>
<label>${esc(t('password'))}<input name="password" type="password" required autocomplete="current-password"></label>
<button class="btn p">${esc(t('enter'))}</button><p id="pinErr" class="small" style="color:var(--acc)" role="alert"></p>
${demo?`<details class="note" open><summary>${esc(t('demoT'))}</summary><p class="small" style="margin:8px 0 0">${esc(t('demoH'))}</p><ul class="small">${[['sylvie','r_directeur'],['karine','r_coordonnateur'],['fatou','r_agence_employe'],['nadia','r_agence_proprio']].map(x=>`<li><button type="button" class="btn s" data-act="demo" data-e="${x[0]}">${x[0]}</button> ${esc(t(x[1]))}</li>`).join('')}</ul></details>`:''}
</form></div></div>`}
function vAccount(m,u){S.editing=true;m.innerHTML=`<div class="head"><h1>${esc(t('account'))}</h1></div><div class="card stackf" style="max-width:520px"><p><b>${esc(u.name)}</b><br>${esc(t('username'))} : <b>${esc(u.username||'')}</b><br><span class="mute">${esc(t('r_'+u.role))}${u.agencyId?' · '+esc(agname(u.agencyId)):''}</span></p>
<form id="fPw" class="stackf"><h2>${esc(t('changePw'))}</h2><label>${esc(t('curPw'))}<input type="password" name="current" required autocomplete="current-password"></label><label>${esc(t('newPw'))}<input type="password" name="password" required minlength="8" autocomplete="new-password"></label><button class="btn p" style="justify-self:start">${esc(t('save'))}</button></form></div>`}

/* dashboard */
function vDash(m,u){const f=S.filt,force=u.role==='agence_proprio'?u.agencyId:'';const [a,b]=range(f.period);const ag=force||f.agency;
 const rows=S.data.sheets.filter(x=>x.date>=a&&x.date<=b&&(!ag||x.agencyId===ag));
 const appr=rows.filter(x=>x.status==='approuve'),pend=rows.filter(x=>x.status!=='approuve');
 const sum=r=>r.reduce((s,x)=>s+(+x.hours||0),0);
 const grp=(key,lab)=>{const g={};for(const x of rows){const k=key(x);g[k]=g[k]||{k,l:lab(k),a:0,p:0,n:0,profs:new Set(),ag:x.agencyId};if(x.status==='approuve'){g[k].a+=+x.hours||0;g[k].n++}else g[k].p+=+x.hours||0;if(x.profession)g[k].profs.add(x.profession)}return Object.values(g).sort((x,y)=>(y.a+y.p)-(x.a+x.p))};
 const bars=list=>{const mx=Math.max(1,...list.map(x=>x.a+x.p));return list.length?`<div class="bars">${list.map(x=>`<div class="row"><span class="lab" title="${esc(x.l)}">${esc(x.l)}</span><span class="trk"><span class="a" style="width:${x.a/mx*100}%"></span><span class="b" style="width:${x.p/mx*100}%"></span></span><span class="v">${fh(x.a+x.p)}</span></div>`).join('')}</div>`:`<p class="empty">${esc(t('noData'))}</p>`};
 const emps=grp(x=>x.employeeId,id=>byId('users',id)?.name||rows.find(r=>r.employeeId===id)?.empName||'—');
 const queueN=S.data.sheets.filter(x=>(!ag||x.agencyId===ag)&&(x.status==='a_verifier'||x.status==='a_confirmer')).length;
 const todo=u.role==='directeur'?S.data.sheets.filter(x=>x.status==='a_verifier').sort((x,y)=>x.date.localeCompare(y.date)).slice(0,5):[];
 S.csv=[[t('emp'),t('agency'),t('profession'),t('shifts'),t('approved'),t('pending')],...emps.map(e=>[e.l,agname(e.ag),[...e.profs].join(' / '),e.n,e.a.toFixed(2),e.p.toFixed(2)])];
 m.innerHTML=`<div class="head"><div><h1>${esc(force?agname(force):t('dash'))}</h1><p class="mute">${esc(fdate(a))} → ${esc(fdate(b))}</p></div>
 <div class="filters" style="margin:0"><select data-filt="period" aria-label="Période">${['week','30','month','last','90','all'].map(p=>opt(p,t('p_'+p),f.period===p)).join('')}</select>
 ${force?'':`<select data-filt="agency" aria-label="${esc(t('agency'))}">${opt('',t('allAg'),!f.agency)}${S.data.agencies.map(x=>opt(x.id,x.name,f.agency===x.id)).join('')}</select>`}</div></div>
 <div class="kpis"><div class="kpi hi"><b>${fh(sum(appr))}</b><span>${esc(t('k_appr'))}</span></div><div class="kpi"><b>${fh(sum(pend))}</b><span>${esc(t('k_pend'))}</span></div>
 <div class="kpi"><b>${appr.length}</b><span>${esc(t('k_shifts'))}</span></div><div class="kpi"><b>${queueN}</b><span>${esc(t('k_queue'))}</span></div></div>
 ${todo.length?`<div class="card" style="margin-bottom:16px"><div class="head" style="margin-bottom:8px"><h2>${esc(t('toVerify'))}</h2><button class="btn s" data-act="go" data-v="queue">${esc(t('seeAll'))}</button></div>${sheetTable(todo,true)}</div>`:''}
 <div class="card" style="margin-bottom:16px"><div class="head" style="margin-bottom:8px"><h2 id="chT">${esc(t('byDay'))}</h2><div class="legend"><span><i style="background:var(--acc)"></i>${esc(t('approved'))}</span><span><i style="background:var(--accSoft)"></i>${esc(t('pending'))}</span></div></div><div class="fig" id="fig"><svg id="chart" role="img" aria-label="${esc(t('byDay'))}"></svg></div></div>
 <div class="grid g2" style="margin-bottom:16px">${force?'':`<div class="card"><h2>${esc(t('byAg'))}</h2>${bars(grp(x=>x.agencyId,agname))}</div>`}<div class="card"><h2>${esc(t('byProf'))}</h2>${bars(grp(x=>x.profession||'—',k=>k))}</div></div>
 <div class="card"><div class="head" style="margin-bottom:8px"><h2>${esc(t('byEmp'))}</h2><button class="btn s" data-act="csv">${esc(t('copyCsv'))}</button></div>
 ${emps.length?`<div class="scroll"><table class="stack"><thead><tr><th>${esc(t('emp'))}</th>${force?'':`<th>${esc(t('agency'))}</th>`}<th>${esc(t('profession'))}</th><th class="r">${esc(t('shifts'))}</th><th class="r">${esc(t('approved'))}</th><th class="r">${esc(t('pending'))}</th></tr></thead><tbody>
 ${emps.map(e=>`<tr><td><b>${esc(e.l)}</b></td>${force?'':`<td>${esc(agname(e.ag))}</td>`}<td>${esc([...e.profs].join(' / '))}</td><td class="r">${e.n}</td><td class="r">${fh(e.a)}</td><td class="r">${e.p?fh(e.p):'—'}</td></tr>`).join('')}</tbody></table></div>`:`<p class="empty">${esc(t('noData'))}</p>`}</div>
 <p class="mute small">${esc(t('sample'))}</p>`;
 chart(rows,a,b)}
function chart(rows,a,b){const s=$('#chart');if(!s)return;const days=Math.round((pd(b)-pd(a))/864e5)+1,weekly=days>45;
 if(weekly)$('#chT').textContent=t('byWeek');
 const buckets=[];const idx={};const st=pd(a);if(weekly){st.setDate(st.getDate()-((st.getDay()+6)%7))}
 for(let d=new Date(st);d<=pd(b);d.setDate(d.getDate()+(weekly?7:1))){const k=ymd(d);idx[k]=buckets.length;buckets.push({k,a:0,p:0})}
 for(const x of rows){let d=pd(x.date);if(weekly)d.setDate(d.getDate()-((d.getDay()+6)%7));const i=idx[ymd(d)];if(i==null)continue;if(x.status==='approuve')buckets[i].a+=+x.hours||0;else buckets[i].p+=+x.hours||0}
 const draw=()=>{const W=s.clientWidth,H=s.clientHeight;if(!W)return;const pl=40,pb=26,pt=10,iw=W-pl-8,ih=H-pb-pt;const mx=Math.max(8,...buckets.map(x=>x.a+x.p));const step=mx>80?20:mx>40?10:mx>16?4:2;const top=Math.ceil(mx/step)*step;
  const bw=iw/buckets.length,y=v=>pt+ih-v/top*ih;let g='';
  for(let v=0;v<=top;v+=step)g+=`<line x1="${pl}" x2="${W-8}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl-6}" y="${y(v)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${v}</text>`;
  const every=Math.ceil(buckets.length/(W<520?5:10));
  buckets.forEach((x,i)=>{const X=pl+i*bw+bw*.15,w=Math.max(1,bw*.7);const ya=y(x.a),yp=y(x.a+x.p);
   if(x.a)g+=`<rect x="${X}" y="${ya}" width="${w}" height="${pt+ih-ya}" fill="var(--acc)" rx="2"><title>${esc(fdate(x.k))}: ${esc(fh(x.a))}</title></rect>`;
   if(x.p)g+=`<rect x="${X}" y="${yp}" width="${w}" height="${ya-yp}" fill="var(--accSoft)" rx="2"><title>${esc(fdate(x.k))}: ${esc(fh(x.p))} ${esc(t('pending'))}</title></rect>`;
   if(i%every===0){const d=pd(x.k);g+=`<text x="${X+w/2}" y="${H-8}" text-anchor="middle" font-size="12" fill="var(--mute)">${esc(d.toLocaleDateString(loc(),{day:'numeric',month:'short'}))}</text>`}});
  s.innerHTML=g};
 ro=new ResizeObserver(draw);ro.observe(s)}

/* lists */
function sheetTable(list,compact){if(!list.length)return`<p class="empty">${esc(t('noQueue'))}</p>`;
 return`<div class="scroll"><table class="stack"><thead><tr><th>${esc(t('date'))}</th><th>${esc(t('emp'))}</th><th>${esc(t('agency'))}</th><th>${esc(t('profession'))}</th><th class="r">${esc(t('start'))}–${esc(t('end'))}</th><th class="r">${esc(t('hours'))}</th><th>${esc(t('status'))}</th></tr></thead><tbody>
 ${list.map(x=>`<tr class="click" data-act="open" data-id="${esc(x.id)}" tabindex="0"><td>${esc(fdate(x.date))}</td><td><b>${esc(byId('users',x.employeeId)?.name||x.empName||'—')}</b></td><td>${esc(agname(x.agencyId))}</td><td>${esc(x.profession)}</td><td class="r">${esc(x.start)}–${esc(x.end)}</td><td class="r">${fh(+x.hours||0)}</td><td>${chip(x.status)}</td></tr>`).join('')}</tbody></table></div>`}
function vQueue(m,u){const s=u.role==='directeur'?'a_verifier':'a_confirmer';const list=S.data.sheets.filter(x=>x.status===s).sort((a,b)=>a.date.localeCompare(b.date));
 m.innerHTML=`<div class="head"><div><h1>${esc(t(u.role==='directeur'?'verify':'confirm'))}</h1><p class="mute">${esc(t(u.role==='directeur'?'dirCan':'coordCan'))}</p></div></div><div class="card">${sheetTable(list)}</div>`}
function vList(m,u){const f=S.filt;const q=f.q.trim().toLowerCase();
 const list=visible().filter(x=>(!f.status||x.status===f.status)&&(!f.agency||u.role==='agence_proprio'||x.agencyId===f.agency)&&(!q||(byId('users',x.employeeId)?.name||x.empName||'').toLowerCase().includes(q))).sort((a,b)=>b.date.localeCompare(a.date)||String(b.createdAt).localeCompare(String(a.createdAt)));
 const many=u.role!=='agence_employe';
 m.innerHTML=`<div class="head"><h1>${esc(u.role==='agence_employe'?t('mine'):t('all'))}</h1>${u.role==='agence_employe'?`<button class="btn p" data-act="go" data-v="new">${esc(t('newS'))}</button>`:''}</div>
 <div class="filters"><select data-filt="status" aria-label="${esc(t('status'))}">${opt('',t('allSt'),!f.status)}${STS.map(s=>opt(s,t('s_'+s),f.status===s)).join('')}</select>
 ${many&&u.role!=='agence_proprio'?`<select data-filt="agency" aria-label="${esc(t('agency'))}">${opt('',t('allAg'),!f.agency)}${S.data.agencies.map(x=>opt(x.id,x.name,f.agency===x.id)).join('')}</select>`:''}
 ${many?`<input type="search" data-filt="q" placeholder="${esc(t('search'))}" value="${esc(f.q)}" aria-label="${esc(t('search'))}">`:''}</div>
 <div class="card">${list.length?sheetTable(list):`<p class="empty">${esc(t('noData'))}</p>`}</div>`}

/* the sheet, read view */
function sheetDoc(x){const fs=x.tplFields||byId('templates',x.templateId)?.fields||[];const v=x.values||{};
 const val=(f)=>{const r=v[f.id];if(f.type==='checkbox')return r?t('yes'):t('no');if(f.type==='date')return fdate(r);return r??''};
 const sig=(o,cap)=>`<div><div class="sig">${o?.d?sigSvg(o.d):o?.at?'<b>✓</b>':''}</div><div class="sigcap"><b>${esc(cap)}</b>${o?.at?`<br>${esc(uname(o.by||(o===x.sigEmp?x.employeeId:'')))} · ${esc(fdt(o.at))}`:''}</div></div>`;
 return`<article class="sheet"><div class="sh-head"><div><h2>${esc(x.tplName||byId('templates',x.templateId)?.name||t('form'))}</h2><small>${esc(S.settings?.name||'')}${x.tplDesc?' · '+esc(x.tplDesc):''}</small></div>${chip(x.status)}</div>
 <div class="line"><span class="k">${esc(t('emp'))}</span><span class="val">${esc(byId('users',x.employeeId)?.name||x.empName||'—')}</span></div>
 <div class="line"><span class="k">${esc(t('agency'))}</span><span class="val">${esc(agname(x.agencyId))}</span></div>
 <div class="line"><span class="k">${esc(t('profession'))}</span><span class="val">${esc(x.profession)}</span></div>
 <div class="line"><span class="k">${esc(t('date'))}</span><span class="val">${esc(fdate(x.date))}</span></div>
 <div class="line"><span class="k">${esc(t('start'))} · ${esc(t('end'))} · ${esc(t('pause'))}</span><span class="val">${esc(x.start)} → ${esc(x.end)} · ${esc(x.pause||0)} min</span></div>
 ${fs.map(f=>`<div class="line"><span class="k">${esc(f.label)}</span><span class="val">${esc(val(f))||'<span class="mute">—</span>'}</span></div>`).join('')}
 <div class="line"><span class="k">${esc(t('total'))}</span><span class="total">${fh(+x.hours||0)}</span></div>
 <div class="sigs">${sig(x.sigEmp,t('sigEmp'))}${sig(x.sigCoord,t('sigCoord'))}${sig(x.sigDir,t('sigDir'))}</div></article>`}
function padHtml(id){return`<div class="pad" id="${id}"><canvas></canvas><span>${esc(t('signHere'))}</span></div><button type="button" class="btn s" data-act="clearpad" data-pad="${id}" style="margin-top:6px">${esc(t('clear'))}</button>`}
function vSheet(m,u){const x=byId('sheets',S.arg);if(!x){m.innerHTML=`<p class="empty">${esc(t('noData'))}</p>`;return}
 let act='';const last=hist(x).filter(h=>h.action==='return').pop();
 if(u.role==='coordonnateur'&&x.status==='a_confirmer')act=`<p>${esc(t('coordCan'))}</p>${padHtml('padA')}<label class="stackf small" style="margin-top:12px">${esc(t('note'))}<textarea id="note" maxlength="500"></textarea></label><div class="filters" style="margin-top:12px"><button class="btn p" data-act="confirm">${esc(t('confirmBtn'))}</button><button class="btn d" data-act="return">${esc(t('returnBtn'))}</button></div>`;
 else if(u.role==='directeur'&&x.status==='a_verifier')act=`<p>${esc(t('dirCan'))}</p>${padHtml('padA')}<label class="stackf small" style="margin-top:12px">${esc(t('note'))}<textarea id="note" maxlength="500"></textarea></label><div class="filters" style="margin-top:12px"><button class="btn p" data-act="approve">${esc(t('approveBtn'))}</button><button class="btn d" data-act="return">${esc(t('returnBtn'))}</button></div>`;
 else if(u.role==='agence_employe'&&(x.status==='retourne'||x.status==='a_confirmer'))act=`${x.status==='retourne'&&last?`<p class="note">${esc(t('retNote'))} <b>${esc(last.note)}</b></p>`:`<p>${esc(t('waitC'))}</p>`}<button class="btn p" data-act="go" data-v="edit" data-id="${esc(x.id)}">${esc(t('edit'))}</button>`;
 else act=`<p>${esc(x.status==='approuve'?t('done'):x.status==='a_confirmer'?t('waitC'):x.status==='a_verifier'?t('waitD'):t('s_retourne'))}</p>${x.status==='retourne'&&last?`<p class="note">${esc(t('retNote'))} <b>${esc(last.note)}</b></p>`:''}`;
 if(u.role==='directeur')act+=`<p style="margin-top:16px"><button class="btn s d" data-act="delsheet">${esc(t('del'))}</button></p>`;
 m.innerHTML=`<p><button class="btn s" data-act="back">${esc(t('back'))}</button></p><div class="split">${sheetDoc(x)}
 <aside class="stackf"><div class="card">${act}</div><div class="card"><h3>${esc(t('history'))}</h3><ul class="hist">${hist(x).map(h=>`<li><b>${esc(uname(h.by))}</b> ${esc(t('h_'+h.action))}<br><span class="mute">${esc(fdt(h.at))}</span>${h.note?`<br>« ${esc(h.note)} »`:''}</li>`).join('')}</ul></div></aside></div>`;
 if($('#padA')){pad('padA');S.editing=true}}

function hist(x){if(x.history?.length)return x.history;const h=[];if(x.sigEmp)h.push({at:x.sigEmp.at,by:x.sigEmp.by||x.employeeId,action:'submit'});if(x.sigCoord)h.push({at:x.sigCoord.at,by:x.sigCoord.by,action:'confirm'});if(x.sigDir)h.push({at:x.sigDir.at,by:x.sigDir.by,action:'approve'});return h}
/* signature pad */
const pads={};
function pad(id){const el=document.getElementById(id),c=el.querySelector('canvas'),ctx=c.getContext('2d');const P={strokes:[],cur:null};pads[id]=P;
 const fit=()=>{const r=c.getBoundingClientRect(),dp=window.devicePixelRatio||1;c.width=r.width*dp;c.height=r.height*dp;redraw()};
 const pt=e=>{const r=c.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*300),Math.round((e.clientY-r.top)/r.height*100)]};
 const redraw=()=>{ctx.clearRect(0,0,c.width,c.height);ctx.strokeStyle=getComputedStyle(el).color;ctx.lineWidth=2.4*c.width/300*.8;ctx.lineCap=ctx.lineJoin='round';const sx=c.width/300,sy=c.height/100;
  for(const s of [...P.strokes,P.cur].filter(Boolean)){ctx.beginPath();s.forEach((p,i)=>i?ctx.lineTo(p[0]*sx,p[1]*sy):ctx.moveTo(p[0]*sx,p[1]*sy));if(s.length===1)ctx.lineTo(s[0][0]*sx+1,s[0][1]*sy+1);ctx.stroke()}};
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);P.cur=[pt(e)];el.querySelector('span').hidden=true;redraw()});
 c.addEventListener('pointermove',e=>{if(!P.cur)return;const p=pt(e),l=P.cur[P.cur.length-1];if(Math.abs(p[0]-l[0])+Math.abs(p[1]-l[1])>=2){P.cur.push(p);redraw()}});
 const up=()=>{if(P.cur){P.strokes.push(P.cur);P.cur=null;redraw()}};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 P.clear=()=>{P.strokes=[];P.cur=null;el.querySelector('span').hidden=false;redraw()};
 P.path=()=>P.strokes.map(s=>'M'+s.map(p=>p[0]+' '+p[1]).join('L')).join('');
 fit()}

/* employee form */
function vEdit(m,u){S.editing=true;const ex=S.view==='edit'?byId('sheets',S.arg):null;
 const tpls=S.data.templates.filter(x=>x.active!==false);
 const tid=S.formTpl&&tpls.some(x=>x.id===S.formTpl)?S.formTpl:ex?.templateId&&tpls.some(x=>x.id===ex.templateId)?ex.templateId:tpls[0]?.id;
 const tp=ex&&(ex.templateId===tid||!tid)?{name:ex.tplName,desc:ex.tplDesc,fields:ex.tplFields||byId('templates',ex.templateId)?.fields||[]}:byId('templates',tid);
 if(!tp&&!ex){m.innerHTML=`<div class="card empty">${esc(t('noTpl'))}</div>`;return}
 const keep=S.formKeep||{};const v=Object.assign({},ex?.values||{},keep.values||{});const g=k=>keep[k]??ex?.[k];
 const fld=f=>{const id='f_'+f.id,val=v[f.id]??'',rq=f.req?' required':'';
  if(f.type==='textarea')return`<textarea id="${id}" name="${esc(f.id)}"${rq} maxlength="1000">${esc(val)}</textarea>`;
  if(f.type==='select')return`<select id="${id}" name="${esc(f.id)}"${rq}>${opt('','—',!val)}${(f.opts||[]).map(o=>opt(o,o,val===o)).join('')}</select>`;
  if(f.type==='checkbox')return`<input type="checkbox" id="${id}" name="${esc(f.id)}"${val?' checked':''}>`;
  return`<input id="${id}" name="${esc(f.id)}" type="${f.type==='number'?'number':f.type==='date'?'date':f.type==='time'?'time':'text'}" value="${esc(val)}"${rq} maxlength="300">`};
 const pr=g('profession')||u.profession||'';
 m.innerHTML=`<p><button class="btn s" data-act="back">${esc(t('back'))}</button></p>
 ${tpls.length>1&&!ex?`<div class="filters"><label class="stackf small" style="flex:1;max-width:420px">${esc(t('tpl'))}<select id="tplSel">${tpls.map(x=>opt(x.id,x.name,x.id===tid)).join('')}</select></label></div>`:''}
 <form id="fSheet" class="sheet" novalidate><div class="sh-head"><div><h2>${esc(tp.name)}</h2><small>${esc(S.settings?.name||'')}${tp.desc?' · '+esc(tp.desc):''}</small></div>${ex?chip(ex.status):''}</div>
 <div class="line"><span class="k">${esc(t('emp'))}</span><span class="val">${esc(u.name)} · ${esc(agname(u.agencyId))}</span></div>
 <div class="line"><label for="c_prof">${esc(t('profession'))} <span class="req">*</span></label><select id="c_prof" name="profession" required>${opt('','—',!pr)}${[...new Set([...profs(),...(pr?[pr]:[])])].map(p=>opt(p,p,p===pr)).join('')}</select></div>
 <div class="line"><label for="c_date">${esc(t('date'))} <span class="req">*</span></label><input id="c_date" type="date" name="date" required value="${esc(g('date')||today())}"></div>
 <div class="line"><span class="k">${esc(t('start'))} · ${esc(t('end'))} · ${esc(t('pause'))}</span><div class="trio"><input aria-label="${esc(t('start'))}" type="time" name="start" required value="${esc(g('start')||'')}"><input aria-label="${esc(t('end'))}" type="time" name="end" required value="${esc(g('end')||'')}"><input aria-label="${esc(t('pause'))}" type="number" name="pause" min="0" max="240" step="5" value="${esc(g('pause')??30)}"></div></div>
 ${(tp.fields||[]).map(f=>`<div class="line"><label for="f_${esc(f.id)}">${esc(f.label)}${f.req?' <span class="req">*</span>':''}</label>${fld(f)}</div>`).join('')}
 <div class="line"><span class="k">${esc(t('total'))}</span><span class="total" id="tot">—</span></div>
 <p class="small mute">${esc(t('hint'))}</p>
 <h3 style="margin:18px 0 8px">${esc(t('sigEmp'))} <span class="req">*</span></h3>${padHtml('padE')}
 <p id="fErr" role="alert" style="color:var(--acc);font-weight:600"></p>
 <div class="filters"><button class="btn p">${esc(ex?t('resubmit'):t('submit'))}</button><button type="button" class="btn" data-act="back">${esc(t('cancel'))}</button></div></form>`;
 S.formTpl=tid;S.formKeep=null;pad('padE');upTot()}
function upTot(){const f=$('#fSheet');if(!f)return;const E=f.elements,h=calcH(E.start.value,E.end.value,E.pause.value);$('#tot').textContent=E.start.value&&E.end.value?fh(h):'—'}
function readSheetForm(){const f=$('#fSheet'),fd=new FormData(f);const values={};const tp=curTpl();
 for(const x of tp.fields||[])values[x.id]=x.type==='checkbox'?!!f.elements[x.id]?.checked:(fd.get(x.id)||'').toString().trim();
 return{profession:fd.get('profession')||'',date:fd.get('date')||'',start:fd.get('start')||'',end:fd.get('end')||'',pause:+fd.get('pause')||0,values}}
function curTpl(){const ex=S.view==='edit'?byId('sheets',S.arg):null;if(ex&&(ex.templateId===S.formTpl||!S.formTpl))return{name:ex.tplName,desc:ex.tplDesc,fields:ex.tplFields||byId('templates',ex.templateId)?.fields||[]};return byId('templates',S.formTpl)||{fields:[]}}
async function submitSheet(u){const r=readSheetForm(),tp=curTpl(),err=$('#fErr');
 const miss=[[!r.profession,t('profession')],[!r.date,t('date')],[!r.start,t('start')],[!r.end,t('end')],...(tp.fields||[]).filter(f=>f.req&&f.type!=='checkbox').map(f=>[!r.values[f.id],f.label])].find(x=>x[0]);
 if(miss){err.textContent=t('needF')+miss[1];return}
 const sig=pads.padE.path();if(!sig){err.textContent=t('needSig');return}
 const ex=S.view==='edit'?byId('sheets',S.arg):null;let newId=ex?.id;
 const body={templateId:S.formTpl,...r,signature:sig};
 if(await write(async()=>{const j=await api(ex?'PUT':'POST',ex?'/api/sheets/'+ex.id:'/api/sheets',body);newId=j.id},t('sent'))){S.formTpl=null;go('sheet',newId)}}
async function decide(kind,u){const x=byId('sheets',S.arg);if(!x)return;const note=($('#note')?.value||'').trim();
 if(kind==='return'){if(!note){toast(t('needNote'));$('#note').focus();return}
  if(await write(()=>api('POST','/api/sheets/'+x.id+'/return',{note}),t('returned')))render();return}
 const sig=pads.padA.path();if(!sig){toast(t('needSig'));return}
 if(await write(()=>api('POST','/api/sheets/'+x.id+'/'+kind,{signature:sig,note}),kind==='confirm'?t('confirmed'):t('approvedT')))go('queue')}
/* forms (templates) */
function vForms(m){const cnt=id=>S.data.sheets.filter(x=>x.templateId===id).length;
 m.innerHTML=`<div class="head"><h1>${esc(t('forms'))}</h1><button class="btn p" data-act="newtpl">${esc(t('newTpl'))}</button></div>
 <div class="grid g2">${S.data.templates.map(x=>`<div class="card"><div class="head" style="margin-bottom:6px"><h3>${esc(x.name)}</h3><span class="chip ${x.active===false?'':'st-approuve'}">${esc(x.active===false?t('inactive'):t('active'))}</span></div>
 <p class="mute small">${esc(x.desc||'')}</p><p class="small">${(x.fields||[]).length+5} ${esc(t('fields').toLowerCase())} · ${cnt(x.id)} ${esc(t('used'))}</p><button class="btn s" data-act="edittpl" data-id="${esc(x.id)}">${esc(t('edit'))}</button></div>`).join('')||`<p class="empty">${esc(t('noTpl'))}</p>`}</div>
 <form class="card stackf" id="fSet" style="margin-top:24px;max-width:640px"><h2>${esc(t('settings'))}</h2><label>${esc(t('resName'))}<input name="name" value="${esc(S.settings?.name||'')}" maxlength="80"></label>
 <label>${esc(t('profs'))}<textarea name="profs" rows="6">${esc(profs().join('\n'))}</textarea><span class="mute small" style="font-weight:400">${esc(t('profsH'))}</span></label><button class="btn p" style="justify-self:start">${esc(t('save'))}</button></form>`}
function vTpl(m){S.editing=true;if(!S.tpl){const x=S.arg?byId('templates',S.arg):null;S.tpl=x?JSON.parse(JSON.stringify(x)):{name:'',desc:'',active:true,fields:[]}}const T=S.tpl;
 const core=[t('profession'),t('date'),t('start'),t('end'),t('pause')];
 m.innerHTML=`<p><button class="btn s" data-act="go" data-v="forms">${esc(t('back'))}</button></p><div class="split"><div class="stackf">
 <h1>${esc(T.name||t('newTpl'))}</h1>
 <label class="stackf small">${esc(t('tplName'))}<input data-tk="name" value="${esc(T.name)}" maxlength="80"></label>
 <label class="stackf small">${esc(t('tplDesc'))}<input data-tk="desc" value="${esc(T.desc||'')}" maxlength="160"></label>
 <label class="small" style="display:flex;gap:10px;align-items:center;font-weight:600"><input type="checkbox" data-tk="active"${T.active!==false?' checked':''}>${esc(t('active'))}</label>
 <h3>${esc(t('core'))}</h3>${core.map(c=>`<div class="frow lock"><span>${esc(c)}</span><span class="small">🔒</span></div>`).join('')}
 <h3>${esc(t('fields'))}</h3>
 ${T.fields.map((f,i)=>`<div class="frow"><input aria-label="${esc(t('label'))}" placeholder="${esc(t('label'))}" data-fi="${i}" data-fk="label" value="${esc(f.label)}" maxlength="80">
 <select aria-label="${esc(t('type'))}" data-fi="${i}" data-fk="type">${FTYPES.map(y=>opt(y,t('t_'+y),f.type===y)).join('')}</select>
 <label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" data-fi="${i}" data-fk="req"${f.req?' checked':''}>${esc(t('required'))}</label>
 <span style="display:flex;gap:4px"><button type="button" class="btn s" data-act="fup" data-i="${i}" aria-label="↑">↑</button><button type="button" class="btn s" data-act="fdn" data-i="${i}" aria-label="↓">↓</button><button type="button" class="btn s d" data-act="fdel" data-i="${i}" aria-label="${esc(t('del'))}">✕</button></span>
 ${f.type==='select'?`<input class="opts" placeholder="${esc(t('options'))}" data-fi="${i}" data-fk="opts" value="${esc((f.opts||[]).join(', '))}">`:''}</div>`).join('')}
 <button type="button" class="btn" data-act="fadd" style="justify-self:start">+ ${esc(t('addF'))}</button>
 <p id="tErr" role="alert" style="color:var(--acc);font-weight:600"></p>
 <div class="filters"><button class="btn p" data-act="savetpl">${esc(t('save'))}</button>${S.arg?`<button class="btn d" data-act="deltpl">${esc(t('del'))}</button>`:''}</div></div>
 <div id="tPrev"></div></div>`;prevTpl()}
function prevTpl(){const T=S.tpl,el=$('#tPrev');if(!el)return;el.innerHTML=sheetDoc({tplName:T.name||t('newTpl'),tplDesc:T.desc,tplFields:T.fields,status:'a_confirmer',profession:profs()[0],date:today(),start:'07:00',end:'15:00',pause:30,hours:7.5,empName:'—',values:{}})}

/* users */
function vUsers(m,u){const own=u.role==='agence_proprio';const list=S.data.users.filter(x=>!own||(x.agencyId===u.agencyId&&x.role==='agence_employe')).sort((a,b)=>ROLES.indexOf(a.role)-ROLES.indexOf(b.role)||a.name.localeCompare(b.name));
 const e=S.arg?byId('users',S.arg):null;
 m.innerHTML=`<div class="head"><h1>${esc(own?t('emps'):t('users'))}</h1></div><div class="split" style="grid-template-columns:minmax(0,1fr) minmax(0,380px)">
 <div class="card">${list.length?`<div class="scroll"><table class="stack"><thead><tr><th>${esc(t('name'))}</th>${own?'':`<th>${esc(t('role'))}</th><th>${esc(t('agency'))}</th>`}<th>${esc(t('profession'))}</th><th></th></tr></thead><tbody>
 ${list.map(x=>`<tr><td><b>${esc(x.name)}</b>${x.username?`<br><span class="mute small">${esc(x.username)}</span>`:''}${x.id===u.id?` <span class="mute small">(${esc(t('self'))})</span>`:''}</td>${own?'':`<td>${esc(t('r_'+x.role))}</td><td>${x.agencyId?esc(agname(x.agencyId)):''}</td>`}<td>${esc(x.profession||'')}</td><td class="r"><button class="btn s" data-act="edituser" data-id="${esc(x.id)}">${esc(t('edit'))}</button>${x.id!==u.id?` <button class="btn s d" data-act="deluser" data-id="${esc(x.id)}">${esc(t('del'))}</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:`<p class="empty">—</p>`}</div>
 <form class="card stackf" id="fUser"><h2>${esc(e?e.name:t('newU'))}</h2><label>${esc(t('name'))}<input name="name" required maxlength="80" value="${esc(e?.name||'')}"></label>
 ${own?'':`<label>${esc(t('role'))}<select name="role">${ROLES.map(r=>opt(r,t('r_'+r),(e?.role||'agence_employe')===r)).join('')}</select></label>
 <label>${esc(t('agency'))}<select name="agencyId">${opt('','—',!e?.agencyId)}${S.data.agencies.map(a=>opt(a.id,a.name,e?.agencyId===a.id)).join('')}</select></label>`}
 <label>${esc(t('profession'))}<select name="profession">${opt('','—',!e?.profession)}${profs().map(p=>opt(p,p,e?.profession===p)).join('')}</select></label>
 <label>${esc(t('username'))}<input name="username" required minlength="3" maxlength="30" pattern="[A-Za-z0-9._\-]{3,30}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(e?.username||'')}" autocomplete="off"><span class="mute small" style="font-weight:400">${esc(t('unameH'))}</span></label>
 <label>${esc(e?t('newPw'):t('password'))}<input name="password" type="password" ${e?'':'required '}minlength="8" autocomplete="new-password" placeholder="${e?esc(t('pwKeep')):esc(t('pwMin'))}"></label>
 <p id="uErr" role="alert" style="color:var(--acc);font-weight:600;margin:0"></p>
 <div class="filters"><button class="btn p">${esc(t('save'))}</button>${e?`<button type="button" class="btn" data-act="go" data-v="users">${esc(t('cancel'))}</button>`:''}</div></form></div>`}
async function saveUser(u){const f=$('#fUser'),fd=new FormData(f),e=S.arg?byId('users',S.arg):null,err=$('#uErr');const own=u.role==='agence_proprio';
 const body={name:(fd.get('name')||'').trim(),username:(fd.get('username')||'').trim().toLowerCase(),role:own?'agence_employe':fd.get('role'),agencyId:own?u.agencyId:(fd.get('agencyId')||''),profession:fd.get('profession')||'',password:fd.get('password')||''};
 if(!body.name)return;if(body.role.startsWith('agence')&&!body.agencyId){err.textContent=t('needAg');return}
 if((!e||body.password)&&body.password.length<8){err.textContent=t('pwMin');return}
 if(!body.password)delete body.password;
 if(await write(()=>api(e?'PUT':'POST',e?'/api/users/'+e.id:'/api/users',body),t('saved'))){S.arg=null;render()}}
/* agencies */
function vAgencies(m){const cnt=id=>S.data.users.filter(x=>x.agencyId===id).length;const e=S.arg?byId('agencies',S.arg):null;
 m.innerHTML=`<div class="head"><h1>${esc(t('agencies'))}</h1></div><div class="split" style="grid-template-columns:minmax(0,1fr) minmax(0,380px)"><div class="card">
 ${S.data.agencies.length?`<table class="stack"><thead><tr><th>${esc(t('agName'))}</th><th>${esc(t('phone'))}</th><th class="r">${esc(t('people'))}</th><th></th></tr></thead><tbody>${[...S.data.agencies].sort((a,b)=>a.name.localeCompare(b.name)).map(a=>`<tr><td><b>${esc(a.name)}</b></td><td>${esc(a.phone||'')}</td><td class="r">${cnt(a.id)}</td><td class="r"><button class="btn s" data-act="editag" data-id="${esc(a.id)}">${esc(t('edit'))}</button> <button class="btn s d" data-act="delag" data-id="${esc(a.id)}">${esc(t('del'))}</button></td></tr>`).join('')}</tbody></table>`:'<p class="empty">—</p>'}</div>
 <form class="card stackf" id="fAg"><h2>${esc(e?e.name:t('newA'))}</h2><label>${esc(t('agName'))}<input name="name" required maxlength="80" value="${esc(e?.name||'')}"></label><label>${esc(t('phone'))}<input name="phone" maxlength="30" value="${esc(e?.phone||'')}"></label>
 <div class="filters"><button class="btn p">${esc(t('save'))}</button>${e?`<button type="button" class="btn" data-act="go" data-v="agencies">${esc(t('cancel'))}</button>`:''}</div></form></div>`}

/* ---------- events ---------- */
function armed(btn){if(btn.dataset.armed)return true;btn.dataset.armed='1';btn.textContent=t('sure');setTimeout(()=>{if(btn.isConnected){delete btn.dataset.armed;btn.textContent=t('del')}},3500);return false}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,u=me();
 if(a==='lang'){L=L==='fr'?'en':'fr';LS.set('ft-lang',L);document.documentElement.lang=L;if(S.view==='tpl'||S.view==='new'||S.view==='edit'){S.formKeep=$('#fSheet')?readSheetForm():null}render();return}
 if(a==='logout'){S.filt={period:'30',agency:'',status:'',q:''};await api('POST','/api/logout').catch(()=>{});S.meU=null;S.view=null;S.data={agencies:[],users:[],templates:[],sheets:[]};render();return}
 if(a==='demo'){const f=$('#fLogin');f.elements.username.value=b.dataset.e;f.elements.password.value='demo1234';f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));return}
 if(a==='go'){go(b.dataset.v,b.dataset.id);return}
 if(a==='back'){go(u.role==='agence_employe'?'list':S.prev||'list');return}
 if(a==='open'){go('sheet',b.dataset.id);return}
 if(a==='csv'){const txt=(S.csv||[]).map(r=>r.map(c=>/[",;\n]/.test(String(c))?'"'+String(c).replace(/"/g,'""')+'"':c).join(',')).join('\n');try{await navigator.clipboard.writeText(txt);toast(t('copied'))}catch(er){const ta=document.createElement('textarea');ta.value=txt;b.after(ta);ta.select()}return}
 if(a==='clearpad'){pads[b.dataset.pad]?.clear();return}
 if(a==='confirm'||a==='approve'||a==='return'){b.disabled=true;await decide(a,u);b.disabled=false;return}
 if(a==='delsheet'){if(!armed(b))return;if(await write(()=>api('DELETE','/api/sheets/'+S.arg),t('deleted')))go('list');return}
 if(a==='newtpl'){go('tpl');return}if(a==='edittpl'){go('tpl',b.dataset.id);return}
 if(a==='fadd'){S.tpl.fields.push({id:'c'+Date.now().toString(36),label:'',type:'text',req:false});vTpl($('#main'));return}
 if(a==='fdel'){S.tpl.fields.splice(+b.dataset.i,1);vTpl($('#main'));return}
 if(a==='fup'||a==='fdn'){const i=+b.dataset.i,j=a==='fup'?i-1:i+1,F=S.tpl.fields;if(j<0||j>=F.length)return;[F[i],F[j]]=[F[j],F[i]];vTpl($('#main'));return}
 if(a==='savetpl'){const T=S.tpl;if(!T.name.trim()){$('#tErr').textContent=t('needF')+t('tplName');return}const bad=T.fields.find(f=>!f.label.trim());if(bad){$('#tErr').textContent=t('needF')+t('label');return}
  const doc={name:T.name.trim(),desc:(T.desc||'').trim(),active:T.active!==false,fields:T.fields.map(f=>({id:f.id,label:f.label.trim(),type:f.type,req:!!f.req,...(f.type==='select'?{opts:(f.opts||[]).filter(Boolean)}:{})}))};
  if(await write(()=>api(S.arg?'PUT':'POST',S.arg?'/api/templates/'+S.arg:'/api/templates',doc),t('saved')))go('forms');return}
 if(a==='deltpl'){if(!armed(b))return;if(await write(()=>api('DELETE','/api/templates/'+S.arg),t('deleted')))go('forms');return}
 if(a==='edituser'){S.arg=b.dataset.id;render();return}
 if(a==='deluser'){if(!armed(b))return;await write(()=>api('DELETE','/api/users/'+b.dataset.id),t('deleted'));return}
 if(a==='editag'){S.arg=b.dataset.id;render();return}
 if(a==='delag'){if(!armed(b))return;await write(()=>api('DELETE','/api/agencies/'+b.dataset.id),t('deleted'));return}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('tr.click'))go('sheet',e.target.dataset.id)});
document.addEventListener('input',e=>{const el=e.target;
 if(el.dataset.filt){S.filt[el.dataset.filt]=el.value;if(el.dataset.filt!=='q'){render()}else{clearTimeout(S.qt);S.qt=setTimeout(()=>{const pos=el.selectionStart;render();const n=document.querySelector('[data-filt=q]');if(n){n.focus();n.setSelectionRange(pos,pos)}},250)}return}
 if(el.id==='tplSel'){S.formKeep=readSheetForm();S.formTpl=el.value;vEdit($('#main'),me());return}
 if(el.closest('#fSheet')&&['start','end','pause'].includes(el.name)){upTot();return}
 if(S.tpl){if(el.dataset.tk){S.tpl[el.dataset.tk]=el.type==='checkbox'?el.checked:el.value;prevTpl();return}
  if(el.dataset.fi!=null){const f=S.tpl.fields[+el.dataset.fi],k=el.dataset.fk;if(k==='req')f.req=el.checked;else if(k==='opts')f.opts=el.value.split(',').map(s=>s.trim());else f[k]=el.value;if(k==='type')vTpl($('#main'));else prevTpl()}}});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,u=me(),fd=new FormData(f);
 if(f.id==='fLogin'){const btn=f.querySelector('.btn.p');btn.disabled=true;try{await api('POST','/api/login',{username:String(fd.get('username')||'').trim().toLowerCase(),password:fd.get('password')});S.view=null;await load()}catch(er){$('#pinErr').textContent=er.code==='too_many_attempts'?t('e_too_many_attempts'):t('badpin')}finally{if(btn.isConnected)btn.disabled=false}return}
 if(f.id==='fSetup'){const body={residence:fd.get('res'),name:fd.get('dir'),username:String(fd.get('username')||'').trim().toLowerCase(),password:fd.get('password')};if(String(body.password).length<8){toast(t('pwMin'));return}
  try{await api('POST','/api/setup',body);S.needsSetup=false;await load()}catch(er){toast(errMsg(er))}return}
 if(f.id==='fPw'){if(await write(()=>api('POST','/api/me/password',{current:fd.get('current'),password:fd.get('password')}),t('pwChanged')))f.reset();return}
 if(f.id==='fSheet'){const btn=f.querySelector('.btn.p');btn.disabled=true;await submitSheet(u);if(btn.isConnected)btn.disabled=false;return}
 if(f.id==='fUser'){await saveUser(u);return}
 if(f.id==='fAg'){const e2=S.arg?byId('agencies',S.arg):null;
  if(await write(()=>api(e2?'PUT':'POST',e2?'/api/agencies/'+e2.id:'/api/agencies',{name:(fd.get('name')||'').trim(),phone:(fd.get('phone')||'').trim()}),t('saved'))){S.arg=null;render()}return}
 if(f.id==='fSet'){const list=(fd.get('profs')||'').split('\n').map(s=>s.trim()).filter(Boolean);await write(()=>api('PUT','/api/settings',{name:(fd.get('name')||'').trim(),professions:list}),t('saved'));return}
});

/* ---------- data ---------- */
function onData(){S.offline=false;if(S.editing){const u=me();if(u){const nav=navFor(u);document.querySelectorAll('.tabs button').forEach((b,i)=>{const n=nav[i];if(!n)return;const s=b.querySelector('.n');const v=n[2]||0;if(s){if(v)s.textContent=v;else s.remove()}else if(v)b.insertAdjacentHTML('beforeend',`<span class="n">${v}</span>`)})}return}render()}
(async()=>{document.documentElement.lang=L;render();await load();
 // refresh every 20 s so everyone sees new sheets; skipped while someone is typing or signing
 setInterval(()=>{if(S.meU&&!S.busy&&document.visibilityState==='visible'&&!S.editing)load()},20000);
 document.addEventListener('visibilitychange',()=>{if(S.meU&&document.visibilityState==='visible'&&!S.editing)load()})})();
}
