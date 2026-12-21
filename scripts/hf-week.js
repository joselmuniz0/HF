// Shared by Central and the local Capacitor roster. No external PDF service.
function hfWeekUI(){
  const el=(tag,parent,text,cls)=>{
    const x=document.createElement(tag);if(text!=null)x.textContent=text;
    if(cls)x.className=cls;parent.append(x);return x;
  };
  const style=el('style',document.head);
  style.textContent=`
  .hf-week{color:#162f46;text-align:left;line-height:1.48;overflow-wrap:anywhere;min-width:0;font:15px/1.48 system-ui}
  .hf-week *{box-sizing:border-box;min-width:0}
  .hf-week article{margin:12px 0 22px;background:white;border:1px solid #d4e1ec;border-radius:16px;overflow:hidden}
  .hf-week .weekHead{padding:16px;background:#122e47;color:white}
  .hf-week .weekHead strong{display:block;font-size:20px;color:white}
  .hf-week .weekHead small{color:#a8dbff;font-weight:700;letter-spacing:.05em}
  .hf-week .weekHead p{margin:5px 0;color:#e2f0fa}
  .hf-week .weekHead button[type=button]{display:block;width:100%;margin:14px 0 0;background:#bde5ff!important;color:#112d44!important;min-height:44px;border:none!important;font-weight:750;border-radius:10px}
  .hf-week details{padding:0 14px;border-top:1px solid #dce6ef}
  .hf-week summary{padding:15px 0;font-weight:750;cursor:pointer;color:#143b5c}
  .hf-week .work{border-top:1px solid #edf1f6;padding:11px 0}
  .hf-week .dose{font-variant-numeric:tabular-nums;color:#254f70;margin-top:4px}
  .hf-week .note{color:#50637a;font-size:14px;white-space:pre-line}
  .hf-week .notice{background:#eef6fd;padding:12px;border-radius:10px;color:#184263}
  `;
  function pdf(lines){
    // WinAnsi, byte offsets and bounded lines for A4.
    const rows=[];
    for(const [level,value] of lines){
      const s=String(value).replace(/[–—]/g,'-').replace(/[^ -~\xa0-\xff]/g,' ').trim();
      let rest=s;
      const limit=level===2?39:level?51:66;
      while(rest){let n=rest.length>limit?rest.lastIndexOf(' ',limit):rest.length;
        if(n<1)n=limit; rows.push([level,rest.slice(0,n)]);rest=rest.slice(n).trim();}
    }
    const objs=['','<< /Type /Catalog /Pages 2 0 R >>','',...['Helvetica','Helvetica-Bold'].map(f=>'<< /Type /Font /Subtype /Type1 /BaseFont /'+f+' /Encoding /WinAnsiEncoding >>')],kids=[];
    function label(x,y,size,bold,str){
      const hex=Array.from(str,c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join('');
      return 'BT /F'+(bold?2:1)+' '+size+' Tf '+x+' '+y+' Td <'+hex+'> Tj ET\n';
    }
    while(rows.length){
      let body='0.08 0.18 0.29 rg 0 778 595 64 re f 1 1 1 rg\n'+label(40,803,15,1,'HF COACH   /   PLANIFICACIÓN SEMANAL')+'0.08 0.18 0.29 rg\n';
      let y=748;
      while(y>66&&rows.length){const [l,v]=rows.shift();body+=label(l?40:51,y,[10,12,15][l],l,v);y-=[15,21,26][l]}
      body+=label(40,32,10,0,'HF Coach   /   '+(kids.length+1));
      kids.push(objs.length+' 0 R');
      objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+(objs.length+1)+' 0 R >>','<< /Length '+body.length+' >>\nstream\n'+body+'endstream');
    }
    objs[2]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+kids.length+' >>';
    let file='%PDF-1.4\n',xref='xref\n0 '+objs.length+'\n0000000000 65535 f \n';
    for(let i=1;i<objs.length;i++){xref+=String(file.length).padStart(10,'0')+' 00000 n \n';file+=i+' 0 obj\n'+objs[i]+'\nendobj\n'}
    return file+xref+'trailer\n<< /Size '+objs.length+' /Root 1 0 R >>\nstartxref\n'+file.length+'\n%%EOF\n';
  }
  async function save(file,name){
    if(window.HFNative?.isNative)return window.HFNative.exportText(name,btoa(file));
    if(window.parent!==window && new URLSearchParams(location.search).get('source')==='android'){
      const origin=new URL(document.referrer||'https://localhost').origin;
      if(!['https://localhost','http://localhost'].includes(origin))throw Error('Abrí HF Central en el navegador para descargar.');
      return new Promise((resolve,reject)=>{
        const id=crypto.randomUUID();
        const done=err=>{clearTimeout(timer);window.removeEventListener('message',ack);err?reject(Error(err)):resolve()};
        const ack=e=>{if(e.origin===origin&&e.source===parent&&e.data?.hfAck===id)done(e.data.error)};
        const timer=setTimeout(()=>done('Actualizá la APK o descargá desde el navegador.'),60000);
        window.addEventListener('message',ack);parent.postMessage({hfPdf:id,file,name},origin);
      });
    }
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([file],{type:'application/pdf'}));a.download=name;
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  const fmt=s=>s?String(s).slice(0,10).split('-').reverse().join('/'):'';
  const day=(date,n)=>{const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
  function dose(b){
    const pct=b.target_percent_rm??(b.intensity_type==='percent'?b.intensity_value:null);
    const rpe=b.target_rpe??(b.intensity_type==='rpe'?b.intensity_value:null);
    const kg=b.target_load_kg??(b.intensity_type==='kg'?b.intensity_value:null);
    return [b.sets||b.reps?(b.sets||'—')+' × '+(b.reps||'—'):'',kg!=null?kg+' kg':'',pct!=null?pct+'% RM':'',b.reference_exercise,rpe!=null?'RPE '+rpe:'',b.rest_seconds?'Pausa '+b.rest_seconds+' s':'',b.tempo?'Tempo '+b.tempo:'',b.notes].filter(Boolean).join(' · ');
  }
  function render(root,plans){
    root.replaceChildren();root.classList.add('hf-week');
    const today=new Date().toLocaleDateString('sv-SE'),weeks=[];
    for(const p of plans.filter(p=>p.status==='active'&&p.published_at)){
      for(const w of p.weeks){
        const start=day(p.start_date,(w.week_number-1)*7),end=[day(start,6),p.end_date||'9999'].sort()[0];
        weeks.push({p,w,start,end,state:today<start?1:today>end?2:0});
      }
    }
    weeks.sort((a,b)=>a.state-b.state||(a.state===1?1:-1)*a.start.localeCompare(b.start));
    if(!weeks.length)return el('p',root,'No hay semanas publicadas para esta ficha.','notice');
    if(weeks[0].state)el('p',root,'No hay planificación vigente para hoy.','notice');
    for(const {p,w,start,end,state} of weeks){
      const card=el('article',root),h=el('div',card,null,'weekHead'),lines=[];
      function put(tag,parent,text,level=0,cls){if(text){lines.push([level,text]);return el(tag,parent,text,cls)}}
      put('small',h,['EN CURSO','PRÓXIMA','HISTORIAL'][state]+' · SEMANA '+w.week_number,1);
      put('strong',h,p.name,2);put('p',h,fmt(start)+' al '+fmt(end)+' · '+w.sessions.length+(w.sessions.length===1?' sesión':' sesiones'));
      for(const n of [p.objective,p.notes,w.notes])put('p',h,n);
      const btn=el('button',h,'Descargar planificación PDF');btn.type='button';
      const status=el('div',h);status.setAttribute('role','status');
      btn.onclick=async()=>{btn.disabled=true;status.textContent='';try{await save(pdf(lines),'HF-'+start+'-S'+w.week_number+'.pdf')}catch(e){status.textContent=e.message}finally{btn.disabled=false}};
      w.sessions.forEach((s,k)=>{
        const d=el('details',card);d.open=(card===root.querySelector('article')&&k===0)||s.scheduled_date===today;
        put('summary',d,['Día '+s.day_number,s.session_title,fmt(s.scheduled_date)].filter(Boolean).join(' · '),1);
        put('div',d,s.focus,0,'note');
        for(const i of s.exercises){
          const box=el('div',d,null,'work');put('strong',box,i.exercise_name_snapshot,1);
          for(const b of i.blocks.length?i.blocks:[i])put('div',box,dose(b),0,'dose');
          put('div',box,i.original_notation,0,'note');if(i.blocks.length)put('div',box,i.notes,0,'note');
        }
        put('div',d,s.notes,0,'note');
      });
    }
  }
  return {render,pdf};
}
