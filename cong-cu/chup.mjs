// Chụp ảnh mẫu tài sản Làng Chưởng. Chạy từ gốc repo, sau khi `cd tai-san/kho && npm install`.
//   node cong-cu/chup.mjs <thư mục ra> NV001,DO020,HU        mã lẻ hoặc cả nhóm (NV SV DD BT DO BC HU DT)
//   CHROME=/đường/dẫn/chrome, PLAYWRIGHT=/đường/dẫn/playwright/index.mjs nếu máy không có sẵn
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const goc=path.resolve(import.meta.dirname,'..'),kho=path.join(goc,'tai-san/kho'),[ra='ra',chon='']=process.argv.slice(2),loc=chon.split(',').filter(Boolean);
if(!fs.existsSync(path.join(kho,'node_modules/three'))){console.error('Chưa có three.js: cd tai-san/kho && npm install');process.exit(1);}
const {chromium}=await import(process.env.PLAYWRIGHT||'playwright');
const DM=JSON.parse(fs.readFileSync(path.join(goc,'tai-san/danh-muc.json'))).filter(d=>!/^(AT|AL|NH)/.test(d.ma)&&(!loc.length||loc.some(l=>d.ma===l||(l.length===2&&d.ma.startsWith(l)))));
const C={NV:['NVi',{W:420,H:460}],SV:['NVi',{W:420,H:460}],BT:['NVi',{W:480,H:460}],DD:['NVi',{W:720,H:460,goc:[.2,.35,1]}],DO:['VATi',{W:360,H:360}],BC:['CANHi',{W:960,H:540}],HU:['HUi',{W:320,H:240,N:7}],DT:['DTi',{W:230,H:230,N:6}]};
const ty={'.html':'text/html','.js':'text/javascript','.json':'application/json','.woff2':'font/woff2'};
const srv=http.createServer((q,s)=>{const f=path.join(kho,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(kho)){s.writeHead(403);return s.end();}fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);return s.end();}s.writeHead(200,{'content-type':ty[path.extname(f)]||'application/octet-stream'});s.end(d);});}).listen(0,'127.0.0.1');
await new Promise(r=>srv.once('listening',r));fs.mkdirSync(ra,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-proxy-server']});
const mo=async()=>{const p=await b.newPage({viewport:{width:300,height:300}});p.setDefaultTimeout(300000);p.on('pageerror',e=>console.error('LỖI',e.message.slice(0,200)));await p.goto(`http://127.0.0.1:${srv.address().port}/lang/to.html`);await p.waitForFunction('window.xong',null,{timeout:120000});return p;};
let p=await mo(),n=0;const DO={};
for(const d of DM){const[l,o]=C[d.ma.slice(0,2)];if(++n%70===0){await p.close();p=await mo();}try{const r=await p.evaluate(([l,t,o])=>window.mot(l,t,o),[l,d.ten,o]);fs.writeFileSync(path.join(ra,d.ma+'.webp'),Buffer.from(r.u.split(',')[1],'base64'));DO[d.ma]=r.so;if(r.so.nan)console.log('SỐ HỎNG',d.ma,d.ten);}catch(e){DO[d.ma]={loi:String(e.message).slice(0,160)};console.log('HỎNG',d.ma,d.ten,DO[d.ma].loi);p=await mo();}}
fs.writeFileSync(path.join(ra,'do.json'),JSON.stringify(DO));console.log('xong',n,'món');await b.close();srv.close();
