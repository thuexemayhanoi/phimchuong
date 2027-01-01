// Soát góc máy bị che TRƯỚC khi quay: node xuong/chan.mjs <thư mục phim>   → in các góc mà chủ thể bị người, vật, tường che, hoặc có đầu người khác choán hết khung
import fs from 'node:fs';import path from 'node:path';import {mo} from './trinh-duyet.mjs';
const D=process.argv[2],F=path.join(D,'ra/phim.json'),P=JSON.parse(fs.readFileSync(F,'utf8')),T=await mo(F),p=await T.tab();const R=await p.evaluate(a=>window.chan(a),P.kho[0]/P.kho[1]);await T.dong();
const ten=Object.fromEntries(P.canh.flatMap(c=>[...(c.vai||[]),...(c.do||[])].flatMap(v=>[[v.id,v.ten],['do:'+v.id,v.ten]])));const dich=s=>s.replace(/do:\S+?(?=[ ,])|c\d+[vtd]\d+/g,k=>ten[k]||k);
for(const r of R)console.log(`cảnh ${r.canh} · ${r.t} giây (${r.dai}) · ${r.kieu}: ${r.thay.map(dich).join('; ')}`);console.log(`${R.length} góc cần xem lại`);if(T.loi?.length)console.log(T.loi.slice(0,3));
