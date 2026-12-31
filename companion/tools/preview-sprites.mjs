// Generate a stand-alone sprite sheet preview for the pixel artists.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const sprites = JSON.parse(readFileSync(join(root, 'src', 'sprites.json'), 'utf8'));
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;width:1200px;height:680px;overflow:hidden;font-family:"Microsoft YaHei",sans-serif;}
.stage{width:1200px;height:680px;display:flex;flex-direction:column;background:#0e1240;}
.row{flex:1;display:flex;align-items:center;justify-content:center;gap:70px;}
.row.light{background:linear-gradient(160deg,#d9edff,#fff8ec);}
.card{display:flex;flex-direction:column;align-items:center;gap:8px;}
.label{font-size:13px;color:#b9c7ff;letter-spacing:1px;}
.light .label{color:#36537a;}
.zoom1 svg{width:auto;height:auto;}
.big svg{transform:scale(3);transform-origin:center;margin:70px 120px;}
.type{font-size:14px;color:#8feaff;letter-spacing:2px;}
</style></head><body><div class="stage">
<div class="row dark"><div class="card"><div class="label">1x · 深色星空底</div><div class="pet" id="a1"></div></div><div class="card"><div class="label">1x · 叠罗汉</div><div class="pet" id="a2" style="position:relative;height:120px;width:210px"></div></div><div class="card"><div class="label">3x · 像素检查</div><div class="pet big" id="a3"></div></div></div>
<div class="row light"><div class="card"><div class="label">1x · 浅色底</div><div class="pet" id="b1"></div></div><div class="card"><div class="label">3x · 像素检查</div><div class="pet big" id="b2"></div></div></div>
</div><script>
const SPR = ${JSON.stringify(sprites)};
function svgFor(kind){
  const def=SPR[kind]; const W=def.width*def.px,H=def.height*def.px;
  const G={normal:[],eyes:[],tail:[],spout:[]};
  for(const r of def.rects){const ch=r[0];const rect='<rect x="'+(r[1]*def.px)+'" y="'+(r[2]*def.px)+'" width="'+(r[3]*def.px)+'" height="'+(r[4]*def.px)+'" fill="'+def.palette[ch]+'"/>';
    if(ch==='T')G.tail.push(rect); else if(ch==='E'||ch==='O')G.eyes.push(rect); else if(ch==='S')G.spout.push(rect); else G.normal.push(rect);}
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" shape-rendering="crispEdges">'+
    '<g class="tail">'+G.tail.join('')+'</g><g class="body">'+G.normal.join('')+'</g><g class="eyes">'+G.eyes.join('')+'</g><g class="spout">'+G.spout.join('')+'</g></svg>';
}
document.getElementById('a1').innerHTML=svgFor('whale')+' '+svgFor('cat');
document.getElementById('a2').innerHTML='<div style="position:absolute;left:54px;top:38px">'+svgFor('whale')+'</div><div style="position:absolute;left:62px;top:5px">'+svgFor('cat')+'</div>';
document.getElementById('a3').innerHTML=svgFor('cat');
document.getElementById('b1').innerHTML=svgFor('whale')+' '+svgFor('cat');
document.getElementById('b2').innerHTML=svgFor('whale');
</script></body></html>`;
writeFileSync(join(root, 'mockups', 'sprite-preview.html'), html);
console.log('sprite preview written');
