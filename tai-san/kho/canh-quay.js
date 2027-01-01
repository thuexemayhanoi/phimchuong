// Ghép bối cảnh + bầu trời + ánh sáng + máy quay thành cảnh quay hoàn chỉnh; ảnh mẫu BC và phần còn lại của BK.
import * as L from './loi.js';
import {bauTroi,TROI,DEN,themDen} from './troi.js';
import {CANH} from './boi-canh.js';
import {vaiDien,DONGTAC,PHUC} from './nhan-vat.js';
import {VAI} from './dan-vai.js';
import {luoi,dem,ten2,dienDongTac} from './bo-khung.js';
const {THREE}=L;
export const biMau=(o={})=>vaiDien({toc:'bi',phuc:'bi',seed:7,da:'#efae7c',tocMau:'#17131a',mat:{mieng:'cuoiTo',nhin:[.1,0],may:.4},the:{vaiT:[-.1,0,.35],vaiP:[-.1,0,-.3]},...o});
// cảnh quay: trả về {sc,cam,may} — may = thông số cho MayChup.chup
export function canhQuay(ten,o={}){const c=typeof ten==='string'?CANH[ten]():ten;const sc=new THREE.Scene();const troi=o.troi===undefined?c.troi:o.troi,den=o.den||c.den;let may={...DEN[den]};
 if(troi){const t=bauTroi(troi,o.xoay??.35);sc.add(t);const T=t.userData;sc.fog=new THREE.Fog(T.suong,o.suong?.[0]??17,o.suong?.[1]??66);sc.background=new THREE.Color(T.suong);if(!o.den&&(den==='ngoài trời ấm'||den==='trong nhà ban ngày'))may={...may,...T.den};else if(o.troi&&!o.den)may={...may,...T.den};}
 else sc.background=new THREE.Color(o.nen||(den==='trong nhà ban ngày'?'#dfe9f2':'#1a1930'));
 sc.add(c.g);{const k=/ban đêm|ma mị|đường|kịch|lễ hội/.test(den)?.16:1;if(k!==1)c.g.traverse(m=>{if(m.name==='tran')m.material.emissiveIntensity*=k;});}themDen(sc,[...(c.diem||[]),...(o.diem||[]),...(may.diem&&!c.diem?may.diem:[])]);
 const K=c.cam;const cam=new THREE.PerspectiveCamera(K[6]||44,1,.05,200);cam.position.set(K[0],K[1],K[2]);cam.lookAt(K[3],K[4],K[5]);
 const tr=!!troi;return{sc,cam,c,tam:new THREE.Vector3(K[3],K[4],K[5]),may:{R:tr?10:6.2,tam:[0,tr?1:1.2,tr?-2.4:-.6],xa:26,mo:.06,...may,...(o.may||{})}};}
const mk=(d,M,c,them={})=>({anh:c.toDataURL('image/webp',.88),nan:0,co:[0,0,0],day:0,roi:null,mau:99,...them});
export function giai(sc){const g=new Set();sc.traverse(m=>{if(m.isMesh)g.add(m.geometry);});}
export const BC=(d,M,o={})=>{const q=canhQuay(d.ten,o);if(o.bi!==false){const b=biMau();b.g.position.set(o.bx??.0,0,o.bz??.55);b.g.rotation.y=.12;q.sc.add(b.g);}const e=M.chup(q.sc,q.cam,{N:o.N||9,...q.may});let nan=0;q.c.g.traverse(m=>{if(m.isMesh){const p=m.geometry.attributes.position.array;for(let i=0;i<p.length;i+=7)if(!isFinite(p[i]))nan++;if(!isFinite(m.position.x+m.position.y+m.position.z))nan++;}});return mk(d,M,e,{...dem(q.c.g),nan});};
export const MAUDO='#ff2d2d';
const NUI='Đường làng';
export const BK2={
'Bầu trời và thời tiết':(d,M)=>{const t=ten2(d);const q=canhQuay(t==='bầu trời giấc mơ'?'Thế giới giấc mơ':t==='mùa thu'?'Công viên, vườn hoa – công viên mùa thu':t==='bão'||t==='mưa'?'Bến sông và cầu gỗ':'Đường làng',{troi:t});q.cam.position.set(0,1.3,7.4);q.cam.lookAt(.4,3.0,-3);q.cam.fov=56;const b=biMau();b.g.position.set(-.5,0,1.4);q.sc.add(b.g);const T=bauTroi(t);return mk(d,M,M.chup(q.sc,q.cam,{N:9,...q.may}),{tg:2976,luoi:T.children.length});},
'Kiểu chiếu sáng':(d,M)=>{const t=ten2(d);const nha=/trong nhà|kịch|ma mị/.test(t);const canh={'ngoài trời ấm':'Sân vườn nhà Bi','trong nhà ban ngày':'Phòng khách nhà Bi','trong nhà ban đêm':'Phòng khách nhà Bi','đêm đèn đường':'Phố thị trấn','kịch tính':'Phòng ngủ của Bi – phòng gác mái','ma mị nhẹ':'Căn nhà cũ số 13','lễ hội':'Chợ','ánh sáng ký ức':'Nhà ông bà ở quê'}[t];const q=canhQuay(canh,{den:t,troi:nha||t==='ánh sáng ký ức'?null:t==='ngoài trời ấm'?'nắng trưa':'đêm đầy sao',nen:t==='trong nhà ban ngày'?'#dfe9f2':'#1a1930',diem:t==='trong nhà ban đêm'?[[-1.4,2.3,-.4,'#ffc27a',14,6]]:[]});const b=biMau();b.g.position.set(0,0,1.2);q.sc.add(b.g);return mk(d,M,M.chup(q.sc,q.cam,{N:9,...q.may}),{tg:0,luoi:0});},
};
// ---------- máy quay: hàm theo u (0..1), A = {p: vị trí nhân vật, cao: tầm mắt} -> {o: vị trí máy, n: điểm nhìn, f: góc mở, nhoe, nghieng} ----------
const V=(...a)=>new THREE.Vector3(...a),kep=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),em=t=>{t=kep(t);return t*t*(3-2*t);},{sin,cos,PI}=Math;
export const MAY={
 'đẩy vào chậm':{giay:2.5,di:(u,A)=>({o:V(A.p.x+.5-.35*em(u),A.cao+.25-.15*em(u),A.p.z+5.6-3.1*em(u)),n:V(A.p.x,A.cao-.12+.10*em(u),A.p.z),f:40})},
 'cận mặt':{giay:1.5,di:(u,A)=>({o:V(A.p.x+.22,A.cao+.02,A.p.z+2.35-.25*u),n:V(A.p.x,A.cao+.04,A.p.z),f:32})},
 'góc thấp':{giay:1.8,di:(u,A)=>({o:V(A.p.x-.9+.3*u,.22,A.p.z+2.5-.3*u),n:V(A.p.x,A.cao+.05,A.p.z),f:46})},
 'lia nhanh':{giay:.6,di:(u,A)=>{const k=em(u*1.35-.12);return{o:V(A.p.x,A.cao+.1,A.p.z+4.2),n:V(A.p.x-5.5*(1-k),A.cao-.1,A.p.z-1.4*(1-k)),f:38,nhoe:sin(kep(u*1.35-.12)*PI)};}},
 'bám theo nhân vật':{giay:3,di:(u,A)=>({o:V(A.p.x+1.9,A.cao+.15+.02*sin(u*30),A.p.z+3.6),n:V(A.p.x+.35,A.cao-.25,A.p.z),f:38})},
 'vòng quanh':{giay:3,di:(u,A)=>{const a=-.9+u*1.8;return{o:V(A.p.x+sin(a)*3.7,A.cao+.35,A.p.z+cos(a)*3.7),n:V(A.p.x,A.cao-.18,A.p.z),f:38};}},
 'nhìn từ trên cao':{giay:2.4,di:(u,A)=>({o:V(A.p.x+.4,7.6-2.6*em(u),A.p.z+5.6-1.6*em(u)),n:V(A.p.x,.5,A.p.z-.4),f:44})},
 'rung tay':{giay:1,di:(u,A)=>{const t=u*9;return{o:V(A.p.x+.4+.10*sin(t*5.1)+.05*sin(t*11),A.cao+.1+.08*sin(t*6.3+1),A.p.z+3.0),n:V(A.p.x+.10*sin(t*7.7),A.cao-.05+.10*sin(t*5.7+2),A.p.z),f:40,nghieng:.055*sin(t*4.9)};}},
 'kéo ra xa':{giay:2.4,di:(u,A)=>({o:V(A.p.x+.3+.9*em(u),A.cao+.05+2.4*em(u),A.p.z+2.2+7.4*em(u)),n:V(A.p.x,A.cao-.1+.3*em(u),A.p.z-1.2*em(u)),f:40})},
 'qua vai':{giay:2,hai:true,di:(u,A)=>({o:V(A.p.x+.98-.10*u,A.cao+.36,A.p.z+3.7),n:V(A.p.x+.18,A.cao-.12,A.p.z),f:38})},
 'lao tới':{giay:.5,di:(u,A)=>{const k=u**2.2;return{o:V(A.p.x+.2-.1*k,A.cao+.1,A.p.z+6-4.1*k),n:V(A.p.x,A.cao+.02,A.p.z),f:34+16*k,vet:k};}},
 'chuyển cảnh theo vật':{giay:1.4,hai2:true,di:(u,A)=>{const b=V(A.p.x-.34,.86,A.p.z+.46);const k=u<.5?em(u*2):em((1-u)*2);const xa=V(A.p.x+.3,A.cao+.05,A.p.z+4.2);const gan=b.clone().add(V(0,0,.52));return{o:xa.lerp(gan,k),n:V(A.p.x,A.cao-.2,A.p.z).lerp(b,k),f:40};}},
};
export function datMay(cam,r){cam.position.copy(r.o);cam.fov=r.f;cam.up.set(0,1,0);cam.lookAt(r.n);if(r.nghieng)cam.rotateZ(r.nghieng);cam.updateProjectionMatrix();}
const vetToc=(x,W,H,k)=>{x.save();x.translate(W/2,H/2);const r=L.rng(5);x.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<46;i++){const a=r()*6.283,R0=W*(.60-.16*k+r()*.1);x.save();x.rotate(a);x.beginPath();x.moveTo(R0,0);x.lineTo(W,-W*(.006+r()*.012)*k);x.lineTo(W,W*(.006+r()*.012)*k);x.fill();x.restore();}x.restore();};
BK2['Mẫu máy quay và chuyển cảnh']=(d,M)=>{const t=ten2(d),m=MAY[t];const lam=ten=>{const q=canhQuay(ten);return q;};const C1=lam('Phố thị trấn'),C2=m.hai2?lam('Sân trường và cổng trường'):null;
 const c=luoi(M,4,(i,w,h)=>{const u=[.04,.36,.66,.97][i],q=C2&&u>.5?C2:C1;const b=biMau(m.hai2?{the:{vaiP:[-.9,0,-.1],khuyuP:[-.7,0,.1],vaiT:[-.1,0,.3]}}:{});const p=V(0,0,.4);if(t==='bám theo nhân vật'){p.x=-1.9+u*2.9;DONGTAC['đi'](b.J,u*1.7);b.g.rotation.y=PI/2*.86;}b.g.position.copy(p);const g=new THREE.Group();g.add(b.g);
  if(m.hai){const k=VAI['Tí, bạn thân']();k.g.position.set(p.x+1.28,0,p.z+1.75);k.g.rotation.y=PI+.42;g.add(k.g);}if(m.hai2){const bg=L.dung('s .20@0,-.20,0:#ff5d3c;t .202,.016@0,-.216,0:#fff;t .202,.016@0,-.216,0/0,90,0:#fff');bg.position.set(p.x-.34,.86,p.z+.46);g.add(bg);}
  q.sc.add(g);const A={p,cao:1.32};const may={...q.may,N:7};let e;const r=m.di(u,A);
  if(r.nhoe>.1){const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');for(let j=0;j<7;j++){datMay(q.cam,m.di(kep(u+(j-3)*.018),A));const f=M.chup(q.sc,q.cam,{...may,N:3});x.globalAlpha=1/(j+1);x.drawImage(f,0,0,w,h);}e=k;}
  else{datMay(q.cam,r);e=M.chup(q.sc,q.cam,may);if(r.vet>.08){const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');x.drawImage(e,0,0,w,h);vetToc(x,w,h,r.vet);e=k;}}
  q.sc.remove(g);return e;});return mk(d,M,c,{tg:0,luoi:0});};
// ---------- chữ và khung hình (vẽ trên canvas 1080 rộng) ----------
const chuVien=(x,t,X,Y,co,m,v='#111',dv=.20,nghieng=0)=>{x.save();x.translate(X,Y);x.rotate(nghieng);x.font=`800 ${co}px Baloo, "Baloo 2", sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle=v;x.lineWidth=co*dv;x.strokeText(t,0,0);x.fillStyle=m;x.fillText(t,0,0);x.restore();};
const rongChu=(x,t,co)=>{x.font=`800 ${co}px Baloo, "Baloo 2", sans-serif`;return x.measureText(t).width;};
export const CHU={
 // phụ đề: từ đang đọc sáng vàng và nảy nhẹ; từ khóa màu đỏ
 'phụ đề từng chữ':(x,W,H,u,{cau='Bi mở cửa ra và bỗng thấy',khoa=[]}={})=>{const w=cau.split(' '),n=w.length,i0=Math.min(n-1,Math.floor(u*n)),k=u*n%1;let co=W*.088;const D=[];let d=[],r=0;w.forEach((t,i)=>{const q=rongChu(x,t+' ',co);if(r+q>W*.86&&d.length){D.push([d,r]);d=[];r=0;}d.push([t,i,q]);r+=q;});D.push([d,r]);D.forEach(([d,r],j)=>{let X=W/2-r/2;for(const[t,i,q]of d){const on=i===i0,s=on?1+.16*Math.sin(Math.min(1,k*3)*PI*.75):1;const do_=khoa.includes(t);if(i<=i0)chuVien(x,t,X+q/2-co*.12,H*.70+j*co*1.18,co*s,do_?MAUDO:on?'#ffe14a':'#ffffff','#14121a',.24);X+=q;}});},
 // chữ nhấn: bật to, viền trắng, nền xiên
 'chữ nhấn màu đỏ':(x,W,H,u,{chu='GỌI TÊN EM?!'}={})=>{const k=u<.35?1+2.2*(1-u/.35)**2:1+.02*sin(u*40),co=Math.min(W*.20,W*.90/(rongChu(x,chu,100)/100));x.globalAlpha=Math.min(1,u*8);chuVien(x,chu,W/2+W*.008,H*.34+W*.012,co*k,'#7a0a12','#7a0a12',.34,-.06);chuVien(x,chu,W/2,H*.34,co*k,'#ff2436','#ffffff',.26,-.06);x.globalAlpha=1;},
 'ảnh bìa':(x,W,H,u,{d1='CÁI BÓNG',d2='KHÔNG CHỊU VỀ',tap='TẬP 1'}={})=>{const g=x.createLinearGradient(0,0,0,H*.5);g.addColorStop(0,'rgba(20,16,50,.72)');g.addColorStop(1,'rgba(20,16,50,0)');x.fillStyle=g;x.fillRect(0,0,W,H*.5);const co=Math.min(W*.19,W*.90/(rongChu(x,d1,100)/100)),c2=Math.min(W*.125,W*.90/(rongChu(x,d2,100)/100));chuVien(x,d1,W/2,H*.13,co,'#ffe14a','#14121a',.20);chuVien(x,d2,W/2,H*.13+co*.82,c2,'#ffffff',MAUDO,.24);x.fillStyle=MAUDO;x.beginPath();x.roundRect(W*.05,H*.88,W*.26,H*.085,W*.03);x.fill();chuVien(x,tap,W*.18,H*.925,W*.070,'#fff','#8a0a14',.06);},
 'thẻ cuối video':(x,W,H,u,{kenh='Bi Đến Rồi'}={})=>{x.fillStyle='rgba(24,18,60,.50)';x.fillRect(0,0,W,H);const k=u<.3?kep(1+2.7*(u/.3-1)**3+1.7*(u/.3-1)**2,0,1.2):1;chuVien(x,kenh,W/2,H*.17,W*.155*k,'#ffe14a','#14121a',.20);x.save();x.translate(W/2,H*.33);x.scale(k*(1+.03*sin(u*22)),k*(1+.03*sin(u*22)));x.fillStyle=MAUDO;x.beginPath();x.roundRect(-W*.27,-H*.058,W*.54,H*.116,H*.058);x.fill();x.lineWidth=W*.010;x.strokeStyle='#fff';x.stroke();x.restore();chuVien(x,'ĐĂNG KÝ',W/2,H*.335,W*.092*k,'#ffffff','#a80f1c',.05);const h=H*.225,w=W*.42;for(const[s,t]of[[-1,'Tập trước'],[1,'Tập tiếp theo']]){const X=W/2+s*W*.235-w/2,Y=H*.70;x.fillStyle='rgba(255,255,255,.16)';x.strokeStyle='#ffffff';x.lineWidth=W*.010;x.setLineDash([W*.03,W*.02]);x.beginPath();x.roundRect(X,Y,w,h,W*.03);x.fill();x.stroke();x.setLineDash([]);x.fillStyle='#fff';x.beginPath();const cx=X+w/2,cy=Y+h*.44,r=W*.045;x.moveTo(cx-r*.7,cy-r);x.lineTo(cx+r,cy);x.lineTo(cx-r*.7,cy+r);x.fill();chuVien(x,t,cx,Y+h*.84,W*.052,'#fff','#14121a',.18);}},
};
BK2['Mẫu chữ và khung hình']=(d,M)=>{const t=ten2(d);const q=canhQuay({'phụ đề từng chữ':'Phòng khách nhà Bi','chữ nhấn màu đỏ':'Lớp học','ảnh bìa':'Phố thị trấn – phố đêm đèn lồng','thẻ cuối video':'Sân vườn nhà Bi'}[t]);const nhieu=t==='phụ đề từng chữ'||t==='chữ nhấn màu đỏ';
 const cam={'phụ đề từng chữ':'bình thường','chữ nhấn màu đỏ':'sợ','ảnh bìa':'ngạc nhiên','thẻ cuối video':'cười to'}[t];const b=biMau({cam,mat:null,the:t==='ảnh bìa'?{vaiT:[-.9,0,.75],vaiP:[-.9,0,-.75],khuyuT:[-1.3,0,0],khuyuP:[-1.3,0,0]}:t==='thẻ cuối video'?{vaiT:[-.1,0,2.4]}:null});b.g.position.set(0,0,t==='ảnh bìa'?1.6:.8);q.sc.add(b.g);if(t==='ảnh bìa'){const s=VAI['Cái bóng']();s.g.position.set(1.35,0,.6);s.g.rotation.y=-.3;q.sc.add(s.g);}
 q.cam.position.set(.2,1.5,t==='ảnh bìa'?5.0:5.2);q.cam.lookAt(t==='ảnh bìa'?.35:0,t==='ảnh bìa'?1.35:1.15,0);if(t==='thẻ cuối video'){b.g.position.z=.2;q.cam.position.set(0,1.7,8.2);q.cam.lookAt(0,1.30,0);}
 const ve=(e,w,h,u)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');x.drawImage(e,0,0,w,h);CHU[t](x,w,h,u,t==='phụ đề từng chữ'?{cau:'Bi mở cửa ra và thấy MA',khoa:['MA']}:{});return k;};
 if(nhieu)return mk(d,M,luoi(M,4,(i,w,h)=>ve(M.chup(q.sc,q.cam,{N:7,...q.may}),w*2,h*2,[.12,.42,.70,.98][i])),{tg:0,luoi:0});M.co(640,640);const e=M.chup(q.sc,q.cam,{N:9,...q.may});const c=ve(e,640,640,.8);M.co(320,320);return mk(d,M,c,{tg:0,luoi:0});};
// ---------- hiệu ứng ----------
import {HU as HIEU} from './hieu-ung.js';
const camH=new THREE.PerspectiveCamera(28,1,.05,300);
export const HU=(d,M,o={})=>{const f=(o.bang||HIEU)[d.ten],nho=new Map();let k;const c=luoi(M,4,(i,w,h)=>{const u=(o.u||[.10,.36,.62,.90])[i];const s=L.phongChup(f.nen);const S={nho,g:new THREE.Group(),p:null};f.ve(u,S);s.add(S.g);if(S.nen0)s.getObjectByName('nen').visible=false;if(f.day===false||S.day===false){const n=s.getObjectByName('nen');if(n&&d.ten!=='Nặng trĩu, lún xuống đất')n.visible=false;}if(S.day===false)s.getObjectByName('nen')&&(s.getObjectByName('nen').position.y=.0);const box=S.box?new THREE.Box3(V(...S.box[0]),V(...S.box[1])):undefined;const q=L.canhMay(camH,S.g,{goc:S.goc||(S.nen0?[.1,.12,1]:[.20,.20,1]),le:1.0,box});const toi=new THREE.Color(f.nen).getHSL({}).l<.45;const e=M.chup(s,camH,{N:7,R:3.2,tam:q.c.toArray(),xa:12,...(toi?{sunI:1.5,sunMau:'#cfd8ff',troi:'#8f9ae0',troiI:1.3,expo:1.05}:{})});k=dem(S.g);if(S.lop){const v=document.createElement('canvas');v.width=w;v.height=h;const x=v.getContext('2d');x.drawImage(e,0,0,w,h);const a=document.createElement('canvas');a.width=w;a.height=h;a.getContext('2d').drawImage(e,0,0,w,h);S.lop(x,w,h,a);return v;}return e;});return mk(d,M,c,k);};
