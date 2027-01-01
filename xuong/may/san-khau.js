// Sân khấu: nhận phim.json đã chốt giờ, dựng cảnh một lần, rồi diễn lại đúng mọi thứ của giây t bất kỳ (người, đồ, cờ, hiệu ứng, máy quay).
import {THREE,V,sin,cos,PI,min,max,kep,em,khoa,tron} from './nen.js';
import {bienChu} from './bien-the.js';
import {canhQuay} from '../../tai-san/kho/canh-quay.js';
import {vat,xep} from '../../tai-san/kho/boi-canh.js';
import {giam} from './giam-luoi.js';
import * as KL from '../../tai-san/kho/lang/khuon-lang.js';
import {CANH} from '../../tai-san/kho/lang/tong.js';
import {DienVien} from './dien-vien.js';
import {mayTai} from './may-quay.js';
import {HieuUng} from './hieu-ung.js';
import {TROI,DEN} from '../../tai-san/kho/troi.js';
// L08: đêm mà còn một mặt trời cam treo trên trời
DEN['đêm cam']={sun:[.55,1.0,.75],sunI:2.6,sunMau:'#ff9a4a',troi:'#8a62b8',troiI:1.25,vien:.18,expo:1.08};DEN['khuya cam']={sun:[.9,1.0,.7],sunI:2.3,sunMau:'#ff9648',troi:'#7a5aa8',troiI:1.15,vien:.24,expo:1.08};
TROI['đêm cam']={g:[[0,'#1a1246'],[.24,'#4a2a72'],[.40,'#a8486a'],[.5,'#f08a52'],[1,'#e07a4a']],sao:130,may:['#8a4a7a','#5a3070',8],suong:'#b8607a',den:DEN['đêm cam']};
DEN['đêm sương']={sun:[.5,1.1,.7],sunI:1.25,sunMau:'#c4d0ff',troi:'#7684c0',troiI:1.45,vien:.22,expo:1.12,diem:[[-1.6,2.4,1.2,'#ffc878',20,9]]};
TROI['đêm sương']={g:[[0,'#1c2550'],[.30,'#3a4678'],[.5,'#6a76a4'],[1,'#6a76a4']],sao:60,suong:'#66729e',den:DEN['đêm sương']};
// giờ ghi trong kịch bản → bầu trời và ánh sáng; cảnh trong nhà giữ đèn riêng của nó
export const gioTroi=g=>{g=(g||'').toLowerCase();if(/khuya|đêm|tối|gần sáng/.test(g)&&!/chiều tối/.test(g))return{troi:'đêm đầy sao',den:'đêm đèn đường'};if(/mưa/.test(g))return{troi:'mưa làng'};if(/hoàng hôn|chiều/.test(g))return{troi:'nắng chiều'};return{};};
export class SanKhau{
 constructor(P){this.P=P;this.i=-1;}
 canhTai(t){const C=this.P.canh;let i=0;while(i+1<C.length&&t>=C[i+1].t)i++;return i;}
 async dung(i){if(i===this.i)return;this.bo();const c=this.P.canh[i];if(!CANH[c.boi_canh])throw Error('không có bối cảnh: '+c.boi_canh);const goc=CANH[c.boi_canh]();const Q=canhQuay(goc,c.bien||(/sương/.test(c.gio||'')&&goc.troi?{troi:'đêm sương',den:'đêm sương',suong:[5,24]}:/bình minh/.test(c.gio||'')&&goc.troi?{troi:'bình minh'}:/cam/.test(c.gio||'')?(goc.troi?{troi:'đêm cam',den:'đêm cam'}:{den:'khuya cam'}):goc.troi==='nắng trưa'||goc.troi==='mưa làng'&&c.boi_canh==='Bờ đê'&&c.gio&&!/mưa/.test(c.gio.toLowerCase())?{troi:'nắng trưa',...gioTroi(c.gio)}:goc.troi==='nắng chiều'?(/sáng|trưa/.test((c.gio||'').toLowerCase())&&!/gần sáng/.test(c.gio.toLowerCase())?{troi:'nắng trưa'}:gioTroi(c.gio)):{}));this.Q=Q;this.c=c;this.i=i;
  // bày thêm cho góc máy quay ngược lại phía không có sẵn cảnh: xep = đồ vật, nui/nha/rom/cay = nền làng
  for(const a of c.them||[]){const G=new THREE.Group();G.name=a.ten||'';if(a.cho)G.position.set(...a.cho);G.rotation.y=(a.huong||0)*PI/180;if(a.xep)xep(G,a.xep);if(a.nui)KL.nui(G,{sd:a.nui});for(const h of a.nha||[])KL.N(G,...h);for(const h of a.rom||[])KL.R(G,...h);if(a.cay)KL.cayT(G,a.cay);if(a.tuong)for(const w of a.tuong)KL.tuong(G,...w);if(a.cong){const g=KL.cong();g.scale.setScalar(a.cong);G.add(g);}Q.c.g.add(G);}
  if(c.net!==1)this.luoi=giam(Q.c.g,c.net||.035,1500);
  for(const n of c.cat||[])Q.c.g.traverse(m=>{if(m.name===n)m.visible=false;});Q.c.g.updateMatrixWorld(true);Q.c.g.traverse(m=>{m.matrixAutoUpdate=false;});
  this.V=new Map();for(const v of c.vai||[]){const d=new DienVien(v);this.V.set(v.id,d);Q.sc.add(d.g);}
  this.Do=new Map();for(const d of c.do||[]){const g=new THREE.Group();g.add(d.chu?bienChu(d.chu):vat(d.ten));g.scale.setScalar(d.co||1);if(d.tu_dat!=null&&!d.cho){const b=new THREE.Box3().setFromObject(g),w=b.getSize(V()),r=max(w.x,w.z)/2,t=d.tu_dat%2?1:-1,to=w.y>1.5||r>.8,i=d.tu_dat>>1;d.cho=[t*((to?1.7:1.05)+r*.8+i*.9),-b.min.y,to?-1.5-r*.5:-.15-.5*i];d.huong??=-t*.35;}const hw=new THREE.Box3().setFromObject(g).getSize(V());this.Do.set(d.id||d.ten,{d,g,hop:{r:max(hw.x,hw.z)/2,cao:hw.y}});Q.sc.add(g);}
  this.coTen=new Set((c.them||[]).map(a=>a.ten).filter(Boolean));this.co=null;if(c.co){const{CoNguoi}=await import('./co-nguoi.js');this.co=new CoNguoi(c.co);Q.sc.add(this.co.g);}
  this.hu=new HieuUng(Q.sc);this.may={...Q.may,...(Q.c.may||{}),...(c.sang||{})};const s=this;this.ctx={rung:c.rung||[],loiCua:(id,t)=>s.P.loi.find(l=>l.ai===id&&t>=l.t-.15&&t<l.t+l.giay+.3),man:(x,y,d=1.15)=>s.man(x,y,d),than:(i,t)=>s.than(i,t),nguoi:t=>[...s.V.values()].filter(d=>!/^Đám|^Dân làng bên|^Lính huyện|^Toán|^Đệ tử|^Dàn|^14|^Trẻ con|^Du khách|^Cao thủ|^Mười bốn|^Cả làng/.test(d.c.ten)&&!(d.c.an||[]).some(([a,b])=>t>=a&&t<b)).map(d=>d.id),dau:i=>s.dau(i),diem:(r,t)=>s.diem(r,t)};}
 bo(){if(!this.Q)return;this.Q.sc.traverse(m=>{if(m.isMesh&&m.geometry)m.geometry.dispose();});this.Q=null;}
 than(i,t){if(i.startsWith('do:')){const q=this.Do.get(i.slice(3));if(!q)throw Error('máy quay tìm đồ lạ: '+i);if(q.d.gan?.ai&&this.V.has(q.d.gan.ai)){const o=this.than(q.d.gan.ai,t),tr=q.d.gan.khop==='dau'?.95:.30;return{x:o.x,y:o.y+o.cao*tr,z:o.z+.2,r:max(.2,q.hop.r),cao:max(.3,min(q.hop.cao,.9))};}/* đồ cầm trên tay: ngắm vào người cầm, kẻo máy giật theo bàn tay */const p=q.d.gan?q.g.getWorldPosition(V()).toArray():[0,1,2].map(j=>(q.d.cho||[0,0,0])[j]+khoa(q.d.khoa,t,a=>a['xyz'[j]],0));return{x:p[0],y:p[1],z:p[2],r:max(.2,q.hop.r),cao:max(.3,q.hop.cao)};}if(i.includes(':')){const p=this.diem(i,t);return{x:p[0],y:p[1]-.15,z:p[2],r:.32,cao:.4};}const d=this.V.get(i);if(!d)throw Error('máy quay tìm người lạ: '+i);const q=d.duong(t),k=d.c.khoa;let l=null,l0=null;for(const w of d.c.lam||[])if((w.trung!=null&&w.t==null?w.trung:w.t)<=t+.05){l0=l;l=w;}const hn=w=>w?.ngoi===2?.76:w?.ngoi===1||w?.dt==='ngồi'?.92:1,nga=kep(-khoa(k,t,a=>a.rx,0)/1.5),ha=tron(tron(hn(l0||l),hn(l),em(kep((t+.05-(l?.t??0))/.6))),.42,nga);/* người đang ngồi, nằm thì khung hình hạ theo, hạ từ từ cho máy khỏi giật */return{x:q.x+khoa(k,t,a=>a.x,0),y:(d.c.cho?.[1]||0)+khoa(k,t,a=>a.y,0),z:q.z+khoa(k,t,a=>a.z,0),r:min(.9,max(.34,d.rong*.5))*khoa(k,t,a=>a.sx??1,1),cao:d.cao*ha*khoa(k,t,a=>a.sy??1,1)};}
 dau(i){if(i.includes(':'))return this.diem(i,this.t);const q=this.than(i,this.t);return[q.x,q.y+q.cao*.8,q.z];}
 diem(r,t){if(Array.isArray(r))return r;if(/^(quan|o):/.test(r))return this.co.diem(r,t);if(r.startsWith('do:')){const p=this.Do.get(r.slice(3)).g.position;return p.toArray();}const[id,phan='nguc']=r.split('.'),d=this.V.get(id);if(!d)throw Error('điểm lạ: '+r);const J=d.p.J||{},v=V();d.g.updateMatrixWorld(true);if(phan==='chan'){d.g.getWorldPosition(v);return v.toArray();}
  if(phan==='tay'&&J.banP){const w=V();J.banP.localToWorld(v.set(0,-.14,.10));J.banT.localToWorld(w.set(0,-.14,.10));return v.add(w).multiplyScalar(.5).toArray();}if((phan==='tayP'||phan==='tayT')&&J.banP){J[phan==='tayP'?'banP':'banT'].localToWorld(v.set(0,-.14,.10));return v.toArray();}
  if(phan==='dau'&&J.dau){J.dau.localToWorld(v.set(0,.62,0));return v.toArray();}if(phan==='nguc'&&J.than){J.than.localToWorld(v.set(0,.30,.18));return v.toArray();}const q=this.than(id,t);return[q.x,q.y+q.cao*(phan==='dau'?1:.5),q.z];}
 // điểm nằm trên khung hình: x,y từ -1 tới 1, cách máy d
 man(x,y,d){const k=this.Q.cam,h=Math.tan(k.fov*PI/360)*d,w=h*k.aspect,v=V(x*w,y*h,-d).applyQuaternion(k.quaternion).add(k.position);return{p:v.toArray(),rong:w*2};}
 gocTai(t){const G=this.c.goc;let i=0;while(i+1<G.length&&t>=G[i+1].t)i++;return[G[i],G[i+1]?.t??this.ketThuc(),i];}
 ketThuc(){return this.P.canh[this.i+1]?.t??this.P.dai;}
 // đặt mọi thứ vào đúng chỗ của giây t; he = có dựng hiệu ứng không (soát chuyển động thì bỏ cho nhanh)
 dat(t,asp,he=true){this.t=t;const{Q,c}=this;if(this.co)this.co.dat(t);for(const d of this.V.values())d.dat(t,this.ctx);
  for(const{d,g}of this.Do.values()){const k=d.khoa,f=(n,m=0)=>khoa(k,t,q=>q[n],m);if(d.gan){const J=this.V.get(d.gan.ai)?.p.J?.[d.gan.khop];if(!J)throw Error(`cảnh ${c.id}: không gắn được "${d.ten}" vào ${d.gan.khop} của ${this.V.get(d.gan.ai)?.c.ten}`);J.add(g);g.position.set(...(d.gan.cho||[0,-.06,.04]));g.rotation.set(...(d.gan.xoay||[0,0,0]));}else{const p=d.cho||[0,0,0];g.position.set(p[0]+f('x'),p[1]+f('y'),p[2]+f('z'));g.rotation.set(f('rx'),(d.huong||0)+f('ry'),f('rz'));const k_=max(.0001,(d.co||1)*f('k',1));g.scale.set(k_,k_,max(.0001,k_*f('kz',1)));if(/^Mặt trời|^Chùm bóng|^Mây/.test(d.ten)){const s0=(p[0]*7.3)%6;g.position.y+=.045*(d.co||1)*sin(t*1.3+s0);g.rotation.z+=.045*sin(t*.9+s0);}/* vật lơ lửng thì nhấp nhô nhẹ */}g.visible=!(d.an||[]).some(([a,b])=>t>=a&&t<b);}
  const[s,t1,gi]=this.gocTai(t),m=mayTai(s,t,t1,this.ctx,asp),cam=Q.cam;cam.aspect=asp;cam.fov=m.f;cam.position.set(...m.o);cam.up.set(0,1,0);cam.lookAt(...m.n);if(m.ng)cam.rotateZ(m.ng);cam.near=.06;cam.far=160;cam.updateProjectionMatrix();cam.updateMatrixWorld(true);this.m=m;this.gi=gi;this.sangGoc=s.sang;for(const g of Q.c.g.children)if(g.name&&this.coTen?.has(g.name))g.visible=!(s.giau||[]).includes(g.name);if(he)this.hu.dat(c.hu||[],t,this.ctx,cam.quaternion);}
 // số đo để soát: máy quay, khớp từng người, từng quân cờ
 do(t,asp){this.dat(t,asp,false);const o={t:+t.toFixed(4),canh:this.i,goc:this.gi,may:[...this.m.o,...this.m.n,this.m.f].map(x=>+x.toFixed(4)),vai:{},co:null};for(const[k,d]of this.V)o.vai[k]={...d.doKhop(),mieng:+(d.to||0).toFixed(3),hien:d.g.visible};o.do=Object.fromEntries([...this.Do].filter(([,q])=>q.g.visible&&!q.d.gan).map(([k,q])=>[k,[...q.g.position.toArray(),q.g.rotation.y,q.g.rotation.z,q.g.scale.x,q.g.scale.z].map(x=>+x.toFixed(4))]));if(this.co)o.co=this.co.Q.map(q=>q.g.visible?q.g.position.toArray().map(x=>+x.toFixed(3)):null);return o;}
}
