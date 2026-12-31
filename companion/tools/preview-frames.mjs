// Preview baked Prism frames (standalone concept sheet, not used by DSH).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const data = JSON.parse(readFileSync(join(root, 'src', 'prism-frames.json'), 'utf8'));
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;width:1320px;height:780px;overflow:hidden;font-family:"Microsoft YaHei",sans-serif;}
.stage{width:1320px;height:780px;display:flex;flex-direction:column;background:#0f1245;}
.row{flex:1;display:flex;align-items:center;justify-content:center;gap:26px;padding:18px;}
.row.light{background:linear-gradient(150deg,#d9ecff,#fff7ea);}
.cell{display:flex;flex-direction:column;align-items:center;gap:7px;}
.lab{font-size:12px;color:#b8c6ff;letter-spacing:.4px;white-space:nowrap;}
.light .lab{color:#36537a;}
.pv{display:flex;align-items:flex-end;height:60px;gap:10px;}
.pv svg{display:block;overflow:visible;}
</style></head><body><div class="stage">
<div class="row dark" id="d"></div>
<div class="row light" id="l"></div>
</div><script>
const DATA=${JSON.stringify(data)};
function svgFor(kind,name,scale){
  const k=DATA.frames[kind], px=DATA.px*scale, rects=k.frames[name]||[];
  let out='';
  for(const r of rects) out+='<rect x="'+(r[1]*px)+'" y="'+(r[2]*px)+'" width="'+(r[3]*px)+'" height="'+(r[4]*px)+'" fill="'+k.palette[r[0]]+'"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+(k.width*px)+'" height="'+(k.height*px)+'" viewBox="0 0 '+(k.width*px)+' '+(k.height*px)+'" shape-rendering="crispEdges">'+out+'</svg>';
}
function fill(id,scale,names,light){
  const host=document.getElementById(id);
  for(const kind of ['cat','whale']) for(const name of names[kind]){
    const d=document.createElement('div'); d.className='cell';
    d.innerHTML='<div class="lab">'+kind+' · '+name+'</div><div class="pv">'+svgFor(kind,name,scale)+'</div>';
    host.appendChild(d);
  }
}
const names={cat:['idle0','idle1','idle2','blink','earL','pet','happy','tilt','salute','wow','walkA'],whale:['idle0','idle1','idle2','blink','happy','spout0','spout1','spout2','wow0','salute']};
fill('d',1,names,false);
const lightNames={cat:['idle0','pet','tilt','salute','walkA','wow'],whale:['idle0','blink','happy0','spout1','spout2','wow1']};
fill('l',2,lightNames,true);
</script></body></html>`;
writeFileSync(join(root, 'mockups', 'frames-preview.html'), html);
console.log('frames preview written');
