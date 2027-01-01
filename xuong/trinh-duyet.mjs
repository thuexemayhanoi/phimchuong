// Mở Chrome không giao diện, vẽ WebGL bằng CPU. Không cần card đồ họa, không gọi mạng ngoài.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
export const GOC=path.resolve(import.meta.dirname,'..');
const {chromium}=await import(process.env.PLAYWRIGHT||'/opt/npm-tools/node_modules/playwright/index.mjs');
const TY={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.woff2':'font/woff2','.webp':'image/webp','.png':'image/png'};
export async function mo(phim,trang='/xuong/quay.html'){const loi=[];const s=http.createServer((r,e)=>{const u=decodeURIComponent(r.url.split('?')[0]);if(u==='/favicon.ico'){e.writeHead(204);return e.end();}const f=u==='/phim.json'?phim:path.join(GOC,path.normalize(u));if(u!=='/phim.json'&&!f.startsWith(GOC)){e.writeHead(403);return e.end();}fs.readFile(f,(x,d)=>{e.writeHead(x?404:200,{'content-type':TY[path.extname(f)]||'application/octet-stream'});e.end(d);});}).listen(0,'127.0.0.1');await new Promise(r=>s.once('listening',r));
 const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage','--no-proxy-server']});
 const tab=async()=>{const p=await(await b.newContext()).newPage();p.setDefaultTimeout(600000);p.on('pageerror',e=>{loi.push(e.message);console.log('LỖI TRANG',e.message.slice(0,400));});p.on('console',m=>{if(m.type()==='error'){loi.push(m.text());console.log('LỖI',m.text().slice(0,300));}});await p.goto(`http://127.0.0.1:${s.address().port}${trang}`);await p.waitForFunction('window.xong',null,{timeout:180000});return p;};
 return{tab,loi,dong:async()=>{await b.close();s.close();}};}
