const weekly=hfWeekUI();
let requestSerial=0;
async function loadWeeks(id){
  const request=++requestSerial,root=$('athletePlans');
  root.textContent='Consultando semanas…';
  try{
    const plans=await hfReadPlans(getClient(),id);
    if(request===requestSerial&&athleteAccount?.athlete_id===id)weekly.render(root,plans);
  }catch(e){if(request===requestSerial)root.textContent='No se pudo consultar el plan. Tocá Actualizar para reintentar. '+e.message}
}
let dispatching;
function notifyActor(){
  if(dispatching)return dispatching.then(()=>notifyActor());
  dispatching=getClient().functions.invoke('dispatch-hf-notifications',{body:{}})
    .then(({data,error})=>{if(error||data?.configurationMissing||data?.failed)console.warn('Hay notificaciones pendientes')})
    .catch(()=>console.warn('Avisos pendientes')).finally(()=>dispatching=null);
  return dispatching;
}
async function publish(id){
  const r=await getClient().rpc('publish_training_plan',{p_plan_id:id});
  if(r.error)throw r.error;
  notifyActor();
}
$('plansList').addEventListener('click',async e=>{
  const b=e.target.closest('[data-publish-plan]');if(!b)return;
  b.disabled=true;
  try{await publish(b.dataset.publishPlan);await loadData();message('Planificación publicada.','success')}
  catch(err){message(err.message,'error');b.disabled=false}
});
const fields=['SessionTitle','Week','Day','Exercise','Sets','Reps','Load','Percent','Rpe'];
const form=$('planForm');
const base=fields.map(k=>$('plan'+k).closest('label'));
const rows=document.createElement('div');rows.className='wide hfRows';
base[0].before(rows);
function addRow(original=false){
  const row=document.createElement('fieldset');row.className='hfRow';
  for(const label of base){
    const node=original?label:label.cloneNode(true),input=node.querySelector('input');
    input.dataset.key=input.id.slice(4);
    if(!original){input.removeAttribute('id');input.value=input.defaultValue}
    if(['Exercise','Week','Day','SessionTitle','Sets','Reps'].includes(input.dataset.key))input.required=true;
    row.append(node);
  }
  if(!original){
    const remove=document.createElement('button');remove.type='button';remove.textContent='Quitar ejercicio';remove.onclick=()=>row.remove();row.append(remove);
  }
  rows.append(row);
}
addRow(true);
const more=document.createElement('button');more.type='button';more.textContent='+ Agregar ejercicio o día';
more.onclick=()=>addRow();rows.after(more);
form.addEventListener('reset',()=>[...rows.children].slice(1).forEach(r=>r.remove()));
async function createAthleteTrainingPlan(event){
  event.preventDefault();
  const button=form.querySelector('[type=submit]');if(button.disabled)return;
  button.disabled=true;
  let id;
  try{
    const sessions=new Map(),v=k=>$('plan'+k).value.trim();
    for(const row of rows.children){
      const x=Object.fromEntries([...row.querySelectorAll('input')].map(i=>[i.dataset.key,i.value.trim()]));
      const key=[x.Week,x.Day,x.SessionTitle].join('/');
      if(!sessions.has(key)){
        const dt=new Date(v('Start')+'T12:00:00Z');
        dt.setUTCDate(dt.getUTCDate()+7*(x.Week-1)+Number(x.Day)-1);
        const scheduled_date=dt.toISOString().slice(0,10);
        if(v('End')&&scheduled_date>v('End'))throw Error('Hay una sesión posterior al fin del plan.');
        sessions.set(key,{week_number:+x.Week,day_number:+x.Day,session_title:x.SessionTitle,scheduled_date,
          session_order:1+[...sessions.values()].filter(s=>s.week_number===+x.Week&&s.day_number===+x.Day).length,exercises:[]});
      }
      sessions.get(key).exercises.push({exercise_name:x.Exercise,sets:x.Sets,reps:x.Reps,target_load_kg:x.Load,target_percent_rm:x.Percent,target_rpe:x.Rpe});
    }
    const active=v('Status')==='active';
    const r=await getClient().rpc('create_training_plan_atomic',{p_athlete_id:v('Athlete'),p_name:v('Name'),p_training_phase:v('Phase'),p_start_date:v('Start'),p_end_date:v('End')||null,p_objective:v('Objective')||null,p_notes:v('Notes')||null,p_status:'draft',p_sessions:[...sessions.values()]});
    if(r.error||!r.data)throw r.error||Error('No se recibió el identificador del plan.');
    id=r.data;form.reset();
    if(active)await publish(id);
    await loadData();message(active?'Planificación publicada.':'Borrador guardado.','success');
  }catch(e){
    if(id)await loadData();
    message((id?'Plan guardado. Revisá su estado antes de volver a publicar. ':'')+e.message,'error');
  }finally{button.disabled=false}
}
function mountPreferences(user){
  const parent=$(currentRole==='athlete'?'athleteDashboard':'dashboard');
  document.getElementById('hfPrefs')?.remove();
  const panel=document.createElement('details');panel.id='hfPrefs';
  panel.innerHTML='<summary>Avisos por correo o WhatsApp</summary><label>Canal<select><option value="email">Correo de mi cuenta</option><option value="whatsapp">WhatsApp</option><option value="off">Desactivados</option></select></label><label hidden>Número internacional<input type="tel" placeholder="+54911…"></label><button type="button">Guardar preferencias</button><p role="status"></p>';
  parent.querySelector('.toolbar')?.after(panel);
  if(!panel.isConnected)parent.prepend(panel);
  const select=panel.querySelector('select'),phone=panel.querySelector('input'),save=panel.querySelector('button'),msg=panel.querySelector('p');
  let old;
  select.onchange=()=>{phone.parentElement.hidden=select.value!=='whatsapp';msg.textContent=select.value==='email'?user.email:select.value==='off'?'No se enviarán avisos.':'Solo se envían avisos a números verificados.'};
  save.disabled=true;
  getClient().from('notification_preferences').select('*').eq('user_id',user.id).maybeSingle().then(({data,error})=>{
    if(error){msg.textContent=error.message;return}
    old=data;select.value=data?.enabled===false?'off':data?.channel||'email';phone.value=data?.whatsapp_number||'';select.onchange();save.disabled=false;
  });
  save.onclick=async()=>{
    save.disabled=true;
    try{
      const wa=select.value==='whatsapp',num=phone.value.replace(/[\s()-]/g,'');
      if(wa&&!/^\+[1-9]\d{7,14}$/.test(num))throw Error('Usá el código de país y el número completo con +.');
      const pref={user_id:user.id,channel:wa?'whatsapp':'email',enabled:select.value!=='off',email_address:user.email,email_verified:!!user.email_confirmed_at};
      if(wa){pref.whatsapp_number=num;pref.whatsapp_verified=!!old?.whatsapp_verified&&old.whatsapp_number===num}
      const r=await getClient().from('notification_preferences').upsert(pref).select().single();
      if(r.error)throw r.error;
      old=r.data;
      msg.textContent=wa&&!old.whatsapp_verified?'Número guardado. Verificación pendiente. No se enviarán avisos por WhatsApp.':'Preferencia guardada.';
    }catch(e){msg.textContent=e.message}finally{save.disabled=false}
  };
}
