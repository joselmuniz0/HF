import fs from 'node:fs';
const file='app-source/src/index.html';
let html=fs.readFileSync(file,'utf8');
if(!html.includes('width=device-width,initial-scale=1'))throw Error('Unexpected viewport');
html=html.replace('width=device-width,initial-scale=1','width=device-width,initial-scale=1,viewport-fit=cover');
html=html.replace('</body>',`<style id="hf-ios-insets">
body>main{padding-top:calc(max(24px,env(safe-area-inset-top,0px)) + 12px)!important;padding-left:calc(env(safe-area-inset-left,0px) + 12px)!important;padding-right:calc(env(safe-area-inset-right,0px) + 12px)!important}
#hfCentralModal.open{padding-top:max(24px,env(safe-area-inset-top,0px))!important;padding-bottom:env(safe-area-inset-bottom,0px)}
#hfAthletePlanModal.open{padding-top:calc(8px + env(safe-area-inset-top,0px))!important;padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))!important}
#hfAthletePlanDialog{max-height:100%!important}
</style></body>`);
fs.writeFileSync(file,html);
