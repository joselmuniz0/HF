import fs from 'node:fs';
const file=process.argv[2]||'app-source/src/index.html';
let html=fs.readFileSync(file,'utf8');
const marker='HF_MOBILE_REDESIGN_OPERATIONAL_V1';
if(html.includes(marker)){console.log('HF mobile redesign already applied');process.exit(0)}
const css=`
<style id="${marker}">
/* HF Coach operational mobile redesign — presentation layer only */
:root{--hf-ink:#142a3c;--hf-muted:#63788a;--hf-line:#dce5ec;--hf-bg:#f2f6f9;--hf-card:#fff;--hf-blue:#74acdf;--hf-navy:#17364e;--hf-radius:18px}
html,body{width:100%;max-width:100%;overflow-x:hidden;background:var(--hf-bg)!important;color:var(--hf-ink)!important}
body{font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif!important;line-height:1.45}
*{box-sizing:border-box}
body>main,main{width:100%!important;max-width:1120px!important;margin:0 auto!important;padding:clamp(12px,3vw,26px)!important}
body>main>h1{font-size:clamp(1.25rem,4vw,1.65rem)!important;font-weight:850!important;color:var(--hf-ink)!important;margin:0 0 12px!important}
header,.app-header,.topbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 12px!important}
header h1,.app-header h1,.topbar h1{flex:1;min-width:0;margin:0!important;font-size:1.1rem!important}
nav[aria-label="Secciones"],#tabs,[role="tablist"],.tabs{display:flex;gap:7px;max-width:100%;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;padding:6px 2px 10px}
nav[aria-label="Secciones"]::-webkit-scrollbar,#tabs::-webkit-scrollbar,[role="tablist"]::-webkit-scrollbar,.tabs::-webkit-scrollbar{display:none}
nav[aria-label="Secciones"] button,.tab,[role="tab"],.tabs button{flex:0 0 auto;white-space:nowrap;border:1px solid var(--hf-line)!important;background:#fff!important;color:#334b60!important;border-radius:999px!important;min-height:42px!important;padding:9px 14px!important;font-weight:750!important}
nav[aria-label="Secciones"] .p,.tab.active,[role="tab"][aria-selected="true"],.tabs .active{background:var(--hf-navy)!important;color:white!important;border-color:var(--hf-navy)!important}
.pane{width:100%;min-width:0}
.card,.panel,.box,.section,fieldset,article{background:var(--hf-card)!important;border:1px solid var(--hf-line)!important;border-radius:var(--hf-radius)!important;box-shadow:0 4px 16px rgba(18,42,60,.045)!important;padding:clamp(13px,2.8vw,19px)!important;margin:10px 0!important}
h2,h3,h4{color:var(--hf-ink)!important;line-height:1.2!important;letter-spacing:-.02em}
h2{font-size:clamp(1.1rem,3.7vw,1.35rem)!important;margin:0 0 12px!important}
h3{font-size:1.02rem!important;margin:0 0 9px!important}
p{overflow-wrap:anywhere}
.mut,small,.hint{color:var(--hf-muted)!important}
label{display:block;font-weight:750;margin:0 0 6px}
input,select,textarea{width:100%;max-width:100%;min-height:46px!important;border:1px solid #cbd8e2!important;border-radius:12px!important;background:#fff!important;color:#152c3e!important;padding:11px 12px!important;font:inherit!important}
textarea{min-height:100px}
button,.btn{min-height:44px!important;border-radius:12px!important;padding:10px 14px!important;font-weight:750!important;max-width:100%;white-space:normal;line-height:1.25}
button:not(.secondary):not(.ghost):not(.outline),.primary,#go{background:var(--hf-navy)!important;color:#fff!important;border:1px solid var(--hf-navy)!important}
button.secondary,.secondary,.ghost,.outline{background:#fff!important;color:var(--hf-ink)!important;border:1px solid var(--hf-line)!important}
button:active{transform:scale(.985)}
:focus-visible{outline:3px solid #74acdf!important;outline-offset:2px}
table{width:100%;border-collapse:collapse}
th,td{padding:9px 8px;border-bottom:1px solid var(--hf-line);vertical-align:top}
th{font-size:.82rem;color:var(--hf-muted);text-align:left}
img,video,canvas,iframe{max-width:100%}
video{width:100%;border-radius:14px;background:#0e1720}
.row,.grid{gap:10px;flex-wrap:wrap}
.bad,.error{border-radius:12px}
.tag,.badge{border-radius:999px!important;padding:5px 9px!important}
#out,#results,.analysis-results{width:100%;min-width:0}
#out .card,#results .card{margin:9px 0!important}
#f{max-width:100%}
#go,#analizar,#analyzeVideo{width:100%;min-height:50px!important;font-size:1rem!important}
.hf-home-hero{border-radius:22px!important}
@media(max-width:680px){
 body{padding-bottom:calc(76px + env(safe-area-inset-bottom))!important}
 body>main,main{padding:12px!important}
 nav[aria-label="Secciones"],#tabs,[role="tablist"],.tabs{position:fixed!important;z-index:1000!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;background:rgba(255,255,255,.96)!important;backdrop-filter:blur(16px);border-top:1px solid #dbe5ec!important;padding:8px 10px calc(8px + env(safe-area-inset-bottom))!important;margin:0!important;box-shadow:0 -6px 24px rgba(17,39,56,.08)!important}
 nav[aria-label="Secciones"] button,.tab,[role="tab"],.tabs button{min-height:46px!important;padding:8px 11px!important;font-size:.8rem!important}
 .card,.panel,.box,.section,fieldset,article{padding:13px!important;border-radius:15px!important}
 .hf-home-stats{grid-template-columns:repeat(3,minmax(0,1fr))!important}
 .hf-home-stats article{padding:10px 8px!important}
 .hf-home-stats strong{font-size:1.4rem!important}
 .hf-home-tools{grid-template-columns:1fr!important}
 .hf-home-tool{min-height:66px!important}
 .hf-home-actions{display:grid!important;grid-template-columns:1fr!important}
 #hfAppearanceTrigger{position:static!important}
 /* Lists/cards remain legible and never force the viewport wider */
 table{display:block;overflow-x:auto;white-space:nowrap}
 .row,.grid{display:flex;flex-direction:column}
 .row>*{max-width:100%;width:100%}
 input,select,textarea{font-size:16px!important}
 .pane h2{margin-top:2px!important}
}
/* Screenshot fixes: account shortcut in flow; nav horizontal, not stacked. */
#hfCentralOpen{position:static!important;display:block!important;z-index:auto!important;top:auto!important;right:auto!important;margin:8px 0 12px!important;width:100%!important;max-width:420px!important;box-shadow:none!important}
nav[aria-label="Secciones"].row{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;gap:8px!important;overflow-x:auto!important;overflow-y:hidden!important;white-space:nowrap!important}
nav[aria-label="Secciones"].row button{flex:0 0 auto!important;width:auto!important}
@media(max-width:680px){
 nav[aria-label="Secciones"].row{flex-direction:row!important;flex-wrap:nowrap!important;justify-content:flex-start!important}
 nav[aria-label="Secciones"].row button{flex:0 0 auto!important}
 #hfCentralOpen{margin:6px 0 10px!important}
}
@media(min-width:681px){
 nav[aria-label="Secciones"],#tabs,[role="tablist"],.tabs{position:sticky;top:0;z-index:50;background:var(--hf-bg);padding:8px 0}
}
</style>`;
html=html.replace('</head>',css+'\n</head>');
const js=`<script id="HF_MOBILE_REDESIGN_NAV_V1">
(()=>{const nav=document.querySelector('nav[aria-label="Secciones"],#tabs,[role="tablist"],.tabs');if(!nav)return;
const active=()=>nav.querySelector('.p,.active,[aria-selected="true"]');
const keepVisible=()=>{const a=active();if(a)a.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});};
nav.addEventListener('click',()=>setTimeout(keepVisible,40));
window.addEventListener('resize',keepVisible,{passive:true});
})();
</script>`;
html=html.replace('</body>',js+'\n</body>');
// Remove the literal escaped newline inserted between style blocks in previous APKs.
html=html.replace(/\\\\n(?=<style)/g, '\\n');
// Move the account shortcut from the fixed overlay to normal flow below the title.
const accountStart = html.indexOf('<button id="hfCentralOpen"');
if (accountStart >= 0) {
  const accountEnd = html.indexOf('</button>', accountStart) + '</button>'.length;
  const accountMarkup = html.slice(accountStart, accountEnd);
  html = html.slice(0, accountStart) + html.slice(accountEnd);
  const titleEnd = html.indexOf('</h1>', html.indexOf('<main>')) + '</h1>'.length;
  if (titleEnd > '</h1>'.length) html = html.slice(0, titleEnd) + '\\n' + accountMarkup + html.slice(titleEnd);
}
fs.writeFileSync(file,html,'utf8');
console.log('HF mobile redesign operational: responsive layout, safe-area navigation, accessible controls, card hierarchy and overflow guards.');
