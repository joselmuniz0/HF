(()=>{
 const {icon,logo,plates}=HFDesign,$=s=>document.querySelector(s),nav=$('nav[aria-label="Secciones"]');
 const labels={inicio:'Inicio',atletas:'Atletas',analisis:'Análisis',sesiones:'Sesiones',equipo:'Equipo',biblioteca:'Biblioteca',intercambio:'Sincronización',informes:'Informes'};
 document.body.classList.add('phone');
 $('main h1').innerHTML=logo;
 const sheet=document.createElement('dialog');
 sheet.id='hfMore';
 sheet.innerHTML='<header><strong>Más opciones</strong><button aria-label="Cerrar menú">'+icon('close')+'</button></header>';
 document.body.append(sheet);
 const more=document.createElement('button');
 more.className='tabMore';more.setAttribute('aria-haspopup','dialog');more.innerHTML=icon('mas')+'Más';
 more.onclick=()=>sheet.showModal();
 sheet.querySelector('button').onclick=()=>sheet.close();
 sheet.onclick=e=>{if(e.target===sheet||e.target.closest('.tab'))sheet.close()};
 const primary=['inicio','atletas','analisis','sesiones'];
 for(const id of Object.keys(labels)){
   const b=$('[data-tab="'+id+'"]');
   b.innerHTML=icon(id)+'<span>'+labels[id]+'</span>';
   (primary.includes(id)?nav:sheet).append(b);
 }
 nav.append(more);
 const go=window.showTab;
 window.showTab=id=>{
   go(id);more.classList.toggle('p',!primary.includes(id));
   for(const b of document.querySelectorAll('.tab'))b.setAttribute('aria-current',b.dataset.tab===id?'page':'false');
 };
 const day=new Date().toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
 $('main h1').insertAdjacentHTML('beforeend','<small>'+day+'</small>');
 const hero=$('.hf-home-hero');
 hero.insertAdjacentHTML('afterbegin',plates);
 $('.hf-home-kicker').textContent='VIDEOANÁLISIS';
 hero.querySelector('h2').innerHTML='Revisá tu<br>levantamiento';
 hero.querySelector('p').remove();
 $('.hf-home-primary').innerHTML=icon('analisis')+'Analizar video';
 hero.insertAdjacentHTML('afterend','<div class="twoActions"></div>');
 const actions=$('.twoActions');
 actions.append($('#hfCentralOpen'),$('.hf-home-secondary'));
 $('#hfCentralOpen').innerHTML=icon('plan')+'<span>Mi planificación</span>';
 $('.hf-home-secondary').innerHTML=icon('add')+'<span>Registrar sesión</span>';
 const stats=$('.hf-home-stats');
 stats.querySelectorAll('article').forEach((a,i)=>{
   a.querySelector('span').textContent=['Atletas','Sesiones','Análisis'][i];
   a.insertAdjacentHTML('afterbegin',icon(['atletas','sesiones','analisis'][i]));
 });
 const tools=$('.hf-home-tools'),head=$('.hf-home-section-head');
 head.querySelector('span').remove();
 for(const b of tools.querySelectorAll('button[data-hf-home-tab]')){
   const k=b.dataset.hfHomeTab;
   if(primary.includes(k)){b.hidden=true;b.classList.add('shortcutDuplicate');continue}
   b.innerHTML=icon(k)+'<strong>'+labels[k]+'</strong>'+icon('next');
 }
 const appearance=$('#hfAppearanceTrigger');if(appearance){appearance.classList.add('hf-home-tool');appearance.innerHTML=icon('palette')+'<strong>Apariencia</strong>'+icon('next');tools.append(appearance)}
 const recent=$('.hf-home-recent');stats.after(recent.previousElementSibling,recent);
 $('.hf-home-empty')&&($('.hf-home-empty').textContent='Todavía no hay actividad. Registrá una sesión o analizá un levantamiento para comenzar.');
 for(const [s,t] of [['#analysisAth','Atleta'],['#lift','Levantamiento'],['#f','Video del levantamiento']]){
   const input=$(s),label=document.createElement('label');label.htmlFor=input.id;label.textContent=t;input.before(label);
 }
 $('#analisis .card').insertAdjacentHTML('afterbegin','<h2>Videoanálisis</h2>');
 $('#go').innerHTML=icon('analisis')+'Analizar video';
 $('#analisis .mut').textContent='Filmá de costado, con el cuerpo completo y la cámara fija. Usá un solo intento de hasta 20 segundos.';
 $('#analisis .card').insertAdjacentHTML('beforeend','<p class="localNotice">El análisis se hace en este dispositivo. Para compartir el video, autorizá el envío y sincronizá.</p>');
 window.showTab('inicio');
})();
