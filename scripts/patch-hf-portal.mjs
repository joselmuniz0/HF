import fs from 'node:fs';
const dir='.hf-central/admin/',read=f=>fs.readFileSync(f,'utf8');
let app=read(dir+'app.js'),html=read(dir+'index.html');
function change(a,b){
 if(!app.includes(a))throw Error('Missing Central hook: '+a);
 app=app.replace(a,()=>b);
}
function between(a,b,s){
 const start=app.indexOf(a),end=app.indexOf(b,start);
 if(start<0||end<start)throw Error(a);
 app=app.slice(0,start)+s+'\n'+app.slice(end);
}
between('async function createAthleteTrainingPlan','async function createAthleteCompetition',
 ['hf-plans.js','hf-week.js','hf-portal.js'].map(x=>read('scripts/'+x)).join('\n'));
change('await loadData(); applyRoleBasedInterface(); return;', 'mountPreferences(auth.user);await loadData(); applyRoleBasedInterface(); return;');
change('await loadAthletePortal(); return;','mountPreferences(auth.user);await loadAthletePortal(); return;');
change('const id = athleteAccount.athlete_id;', 'const id = athleteAccount.athlete_id;loadWeeks(id);');
change('currentRole = null; currentUserId = null;', 'requestSerial++;$("athletePlans").replaceChildren();$("hfPrefs")?.remove();athletePortalData={};currentRole = null; currentUserId = null;');
between('  $("athletePlans").innerHTML','  $("athleteEvaluations").innerHTML','');
between('      sb.from("training_plans").select("*").eq("athlete_id",id)', '      sb.from("evaluations")',
 '      sb.from("training_plans").select("id").eq("athlete_id",id).eq("status","active").not("published_at","is",null),{data:[]},{data:[]},');
change('    for (const q of queries)', '    if(athleteAccount?.athlete_id!==id)return;\n    for (const q of queries)');
change('esc(p.status) +',`esc(p.status) + (p.status==="draft"?'<button type="button" data-publish-plan="'+esc(p.id)+'">Publicar planificación</button>':'') +`);
change('if (meta.error) throw meta.error;', 'if (meta.error) throw meta.error;notifyActor();');
change('button.dataset.saveReview);','button.dataset.saveReview).select("id").single();');
change('const found = data.evaluations.find','notifyActor();const found = data.evaluations.find');
change('send.dataset.hfSendAthleteComment);if(r.error)throw r.error;', 'send.dataset.hfSendAthleteComment).select("id").single();if(r.error)throw r.error;notifyActor();');
change('save.dataset.hfSaveExercises);if(r.error)throw r.error;', 'save.dataset.hfSaveExercises).select("id").single();if(r.error)throw r.error;notifyActor();');
change('#evaluations [data-open-evaluation-video]','#evaluations [data-save-review]');
change('id=button.dataset.openEvaluationVideo','id=button.dataset.saveReview');
change('section.append(label,save,status);',`if(record.athlete_comment){const note=document.createElement('p');note.textContent='Comentario del atleta: '+record.athlete_comment;section.append(note)}section.append(label,save,status);`);
change(`return '<div class="timeline-row"><b>' + esc(e.lift)`,`return '<div class="timeline-row" data-hf-eval="'+esc(e.id)+'"><b>' + esc(e.lift)`);
change('#athleteEvaluations [data-open-athlete-evaluation-video]','#athleteEvaluations [data-hf-eval]');
change("const card=button.closest('.evaluation,article')||button.parentElement,id=button.dataset.openAthleteEvaluationVideo","const card=button,id=button.dataset.hfEval");
html=html.replace('value="active">Activo</option>','value="active">Publicar al guardar</option>').replace('Primera sesión<input','Sesión<input').replace('Ejercicio inicial<input','Ejercicio<input').replace('placeholder="5x3"','placeholder="3"').replace('<label>Sesión<input id="planSessionTitle"','<p class="wide">El día 1 corresponde al inicio del plan. Usá la misma semana, día y título para agrupar ejercicios.</p><label>Sesión<input id="planSessionTitle"');
fs.writeFileSync(dir+'index.html',html);
fs.appendFileSync(dir+'styles.css',`
#hfPrefs{margin:12px 0;padding:12px;background:white;border:1px solid #d6e2ec;border-radius:12px}
#hfPrefs summary{cursor:pointer;font-weight:650;color:#16436a}
#hfPrefs label,#hfPrefs button{margin-top:10px}
.hfRows{grid-column:1/-1;min-width:0}
.hfRow{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(140px,100%),1fr));gap:10px;min-width:0;margin:10px 0;border:1px solid #d1dfeb;border-radius:12px;padding:12px}
.hfRow>*{min-width:0}
#athleteDashboard{color:#162f46;overflow-wrap:anywhere}
#athleteDashboard .panel{border:1px solid #dce6ef;box-shadow:0 3px 16px #13325008;border-radius:16px}
#athleteDashboard .panel h3{color:#163e60}
#athleteDashboard .timeline-row{padding:14px 0}
.hf-athlete-feedback textarea,.hf-coach-correction-box textarea{display:block;width:100%;min-height:84px;margin:10px 0}
@media(max-width:760px){
html,body,.shell,#athleteDashboard{min-width:0;max-width:100%}
.shell{padding:10px}
#athleteDashboard{padding:0;margin:10px 0 32px}
#athleteDashboard .toolbar,.topbar{flex-wrap:wrap;gap:8px}
#athleteDashboard .toolbar{display:grid;grid-template-columns:1fr}
#athleteDashboard .actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#athleteDashboard .panel{padding:12px;margin:12px 0}
#athleteDashboard .stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#athleteDashboard .stat{min-width:0;padding:12px}
#athleteDashboard button{min-height:44px;white-space:normal}
#athleteDashboard input,#athleteDashboard select,#athleteDashboard textarea,.session-label,.panel,.stack-form,.form-grid-two>*{min-width:0;max-width:100%;overflow-wrap:anywhere}
#athleteDashboard .form-grid-two{grid-template-columns:minmax(0,1fr)}
}`);
change("['Cambio de tronco', metrics.torso_change_deg",`['Codo (2D)', metrics.elbow_angle_deg, '°'], ['Dip',metrics.dip_knee_deg,'°'],
      ['Dip a drive',metrics.dip_to_drive_seconds,' s'], ['Drive a recepción',metrics.drive_to_receive_seconds,' s'],
      ['Cambio de tronco', metrics.torso_change_deg`);
change("setConfigInputs();",`setConfigInputs();
if(window.HF_CENTRAL_CONFIG?.supabaseUrl && window.HF_CENTRAL_CONFIG?.supabasePublishableKey){
  for(const field of ['supabaseUrl','supabaseKey']){
    const input=$(field);
    input.readOnly=true;
    input.closest('label').hidden=true;
  }
}`);
fs.writeFileSync(dir+'app.js',app);
const uiSource=name=>read('scripts/ui/'+name);
change('async function signIn() {',`async function signIn() {
  $('loginError').textContent='';
  $('loginBtn').disabled=true;`);
change('  } catch (error) { message(error.message || String(error), "error"); }\n}\nasync function loadData()',`  } catch(error) {
    if($('dashboard').hidden&&$('athleteDashboard').hidden&&$('athleteAccessPanel').hidden){
      $('loginPanel').hidden=false;
      $('loginError').textContent=error.message==='Invalid login credentials'?'Revisá el correo y la contraseña.':error.message||'No se pudo iniciar sesión.';
    }else message(error.message||String(error),'error');
  } finally { $('loginBtn').disabled=false; }
}

async function loadData()`);
change('`Actualizado: ${data.athletes.length} atletas, ${data.evaluations.length} evaluaciones y ${data.sessions.length} sesiones.`', "'Datos del equipo actualizados.'");
fs.writeFileSync(dir+'app.js',app+'\n'+uiSource('brand.js')+'\n'+uiSource('central.js'));
fs.appendFileSync(dir+'styles.css','\n'+uiSource('central.css'));
