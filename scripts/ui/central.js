function setupWorkspace(){
 const {logo,plates,icon}=HFDesign;
 const root=$('dashboard'),ath=$('athleteDashboard'),login=$('loginPanel');
 const header=document.querySelector('.topbar');
 header.firstElementChild.innerHTML='<div class="hfWord">'+logo+'</div>';
 const loginSide=document.createElement('aside');
 loginSide.className='welcome';
 loginSide.innerHTML='<div class="hfWord">'+logo+'</div><div class="pitch"><div class="tagline">HALTEROFILIA</div><h1>Seguimiento<br>deportivo</h1><p>Planificá la semana, analizá cada levantamiento y seguí la evolución de tus marcas.</p></div>'+plates;
 login.prepend(loginSide);
 const loginBox=document.createElement('div');loginBox.className='credentials';
 for(const child of [...login.children])if(child!==loginSide)loginBox.append(child);
 login.append(loginBox);
 loginBox.querySelector('h2').textContent='Iniciá sesión';
 loginBox.querySelector('p').textContent='Ingresá con tu cuenta de coach o atleta.';
 $('email').placeholder='tu@correo.com';$('password').placeholder='Tu contraseña';
 if(window.HF_CENTRAL_CONFIG?.supabasePublishableKey&&window.HF_CENTRAL_CONFIG?.supabaseUrl)loginBox.querySelector(':scope > .notice').hidden=true;
 const error=document.createElement('div');error.id='loginError';error.setAttribute('role','alert');$('loginBtn').after(error);
 for(const id of ['email','password'])$(id).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('loginBtn').click()}});
 const groups=[
  ['inicio','Resumen',['athletes']],
  ['atletas','Atletas',['athletes','athleteCreateForm','accessRequestsPanel']],
  ['plan','Planificación',['planForm']],
  ['analisis','Videoanálisis',['evaluations']],
  ['sesiones','Sesiones',['sessions']],
  ['informes','Marcas y métricas',['measurementForm','csvForm']],
  ['trophy','Competencias',['competitionResultForm']],
  ['biblioteca','Bitácora',['journalList']],
  ['equipo','Coaches',['coaches','coachInvitationAdminPanel']]
 ];
 const rail=document.createElement('nav');rail.className='workspaceNav';rail.setAttribute('aria-label','Secciones del equipo');
 rail.innerHTML='<div class="hfWord">'+logo+'</div><strong>ENTRENAMIENTO</strong>';
 const buttons=new Map();
 for(const [key,name] of groups){
   const b=document.createElement('button');b.type='button';b.innerHTML=icon(key)+name;
   b.dataset.space=key;b.onclick=()=>show(key);buttons.set(key,b);rail.append(b);
 }
 const banner=document.createElement('div');banner.className='workspaceBanner';
 banner.innerHTML='<div><small>ACCESOS RÁPIDOS</small><h3>Entrenamiento del equipo</h3><div><button data-quick="plan">'+icon('plan')+'Crear plan</button><button data-quick="analisis">'+icon('analisis')+'Analizar video</button><button data-quick="atletas">'+icon('add')+'Nuevo atleta</button></div></div>' + plates.replaceAll('id="','id="dash-').replaceAll('url(#','url(#dash-');
 for(const btn of banner.querySelectorAll('button'))btn.onclick=()=>{
   const k=btn.dataset.quick;show(k);
   if(k==='analisis')$('coachVideoAnalysisDetails').open=true;
   const target=$(k==='atletas'?'athleteCreateForm':k==='plan'?'planForm':'coachVideoAnalysisDetails');
   target.scrollIntoView({block:'start'});
 };
 root.prepend(rail);$('stats').after(banner);
 const panes=[...root.querySelectorAll(':scope > section.panel')];
 const assigned=new Set(groups.flatMap(g=>g[2]).map(id=>$(id)?.closest('section.panel')));
 const title=root.querySelector('.toolbar h2');
 const search=$('athleteSearch');
 search.closest('.section-head').querySelector('p').textContent='Buscá una ficha para consultar las evaluaciones.';
 function show(key,scroll=true){
   if(key==='equipo'&&currentRole!=='admin')key='inicio';
   const group=groups.find(g=>g[0]===key);
   const active=group[2].map(id=>$(id)?.closest('section.panel'));
   for(const p of panes)p.classList.toggle('uiInactive',assigned.has(p)&&!active.includes(p));
   banner.hidden=key!=='inicio';$('stats').classList.toggle('uiInactive',key!=='inicio');
   for(const [id,b] of buttons){b.setAttribute('aria-current',id===key?'page':'false');b.hidden=id==='equipo'&&currentRole!=='admin'}
   title.textContent=key==='inicio'?'Resumen del equipo':group[1];
   if(scroll){window.scrollTo(0,0);rail.scrollLeft=Math.max(0,buttons.get(key).offsetLeft-20)}
 }
 $('athletes').addEventListener('click',e=>{if(e.target.closest('[data-view-athlete-evaluations]'))show('analisis')},true);
 const planPanel=$('athletePlans').closest('.panel'),videoPanel=$('athleteEvaluations').closest('.panel');
 const recordPanel=$('athleteVideoForm').closest('.panel'),timeline=$('athleteTimeline').closest('.panel');
 const athleteNav=document.createElement('nav');athleteNav.className='athNav';athleteNav.setAttribute('aria-label','Mi entrenamiento');
 const tabs=[['plan','Mi plan',planPanel],['analisis','Devoluciones',videoPanel],['informes','Evolución',timeline],['add','Registrar',recordPanel]];
 function athleteView(selected){
   for(const [key,,panel] of tabs){
     panel.classList.toggle('uiInactive',key!==selected);
     athleteNav.querySelector('[data-ath="'+key+'"]').setAttribute('aria-current',key===selected?'page':'false');
   }
 }
 for(const [k,name] of tabs){
   const btn=document.createElement('button');btn.dataset.ath=k;btn.innerHTML=icon(k)+name;
   btn.onclick=()=>athleteView(k);athleteNav.append(btn);
 }
 $('athleteSummary').after(athleteNav);
 const sync=()=>{
   document.body.classList.toggle('asCoach',!root.hidden);
   document.body.classList.toggle('asAthlete',!ath.hidden);
   document.body.classList.toggle('asLogin',!login.hidden);
   if(!root.hidden)show('inicio',false);
   if(!ath.hidden)athleteView('plan');
   if(!login.hidden)error.textContent='';
 };
 const obs=new MutationObserver(sync);
 for(const el of [root,ath,login])obs.observe(el,{attributes:true,attributeFilter:['hidden']});
 sync();
}
setupWorkspace();
