// Ảnh mẫu cho bộ khung dùng chung (BK): thân, mặt, tóc, trang phục, phụ kiện, động tác, vật liệu.
import * as L from './loi.js';
import * as N from './nhan-vat.js';
import {thu,mat2} from './con-vat.js';
import DO from './do-vat-1.js';
import DC from './do-vat-2.js';
const vat={...DO,...DC};
const {THREE,dung}=L;
const cam=new THREE.PerspectiveCamera(26,1,.05,300);
export const ten2=d=>d.ten.slice(d.ten.indexOf(': ')+2);
const MANH={toc:null,phuc:{ao:'#e4e9f0',quan:'#a9b7c9'},da:'#efc39a',mat:{mieng:'cuoi'}};
export const dem=o=>{let tg=0,luoi=0;o.traverse(m=>{if(m.isMesh){luoi++;tg+=(m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count)/3*(m.isInstancedMesh?m.count:1);}});return{tg:Math.round(tg),luoi};};
export function anhVat(M,obj,o={}){const s=L.phongChup(o.nen||'#cfe6c6');const B=new THREE.Box3().setFromObject(obj);if(o.day!==false&&B.min.y<0)obj.position.y-=B.min.y;s.add(obj);const box=o.box?o.box(obj):new THREE.Box3().setFromObject(obj);const k=L.canhMay(cam,obj,{goc:o.goc,le:o.le||1.12,box});const S=Math.max(...box.getSize(new THREE.Vector3()).toArray());const dc=cam.position.distanceTo(k.c);s.fog.near=Math.max(14,dc*1.35);s.fog.far=Math.max(40,dc*3.4);return M.chup(s,cam,{N:o.N||9,R:Math.max(S*1.05+.05,o.R||0),tam:k.c.toArray(),xa:S*3+3,...(o.den||{})});}
const boxDau=(d=.06,duoi=.0)=>p=>{const J=p.userData.J;const b=new THREE.Box3().setFromObject(J.dau);b.min.y-=duoi;return b.expandByScalar(d);};
// ghép nhiều khung vào một ảnh
export function luoi(M,n,ve,cot=2){const S=320,w=S/cot,h=S/Math.ceil(n/cot),c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');M.co(w*1.0,h);for(let i=0;i<n;i++){const e=ve(i,w,h);x.drawImage(e,i%cot*w,Math.floor(i/cot)*h,w,h);}x.fillStyle='#fff';for(let i=1;i<cot;i++)x.fillRect(i*w-1.5,0,3,S);for(let j=1;j<Math.ceil(n/cot);j++)x.fillRect(0,j*h-1.5,S,3);M.co(320,320);return c;}
export function khungThan(ten){if(ten.includes('bốn chân'))return thu({m:'#e4e9f0%',m2:'#fbfcff%',mChan:'#c9d3e0%',dau:`b .20,.15,.18@0,.03,.20,.04:#fbfcff%;s .03,.8@0,.13,.30:#25160f;${mat2(.10,.19,.17,.05)};b .09,.20,.07@.19,.24,-.02:#c9d3e0% mx`,duoi:'w .04,0,0,0,0,.12,-.12,0,.28,-.12:#c9d3e0%'}).g;return N.vaiDien({...MANH,khung:ten}).g;}
export const DOCU={ // đồ đi kèm từng động tác: tay phải, tay trái, hoặc đặt trong cảnh
 hop:p=>{N.cam(p,'banP','b .40,.30,.30@.19,-.08,.10:#d9b078;b .41,.05,.31@.19,.10,.10:#ffd98a');},
 thung:p=>p.g.add(dung('b .8,.9,.7@0,0,.92:#c9925a&;b .84,.08,.74@0,0,.92:gd;b .84,.08,.74@0,.82,.92:gd;b .08,.9,.74@.38,0,.92:gd mx')),
 thang:p=>p.g.add(dung('b .07,2.6,.07@.30,-.5,.42:gs mx;b .60,.06,.05@0,-.2,.42:gs n8,0,.32,0')),
 gau:p=>p.J.than.add(dung('s .17@0,.10,.30:long();s .14@0,.34,.30:long();s .05@.10,.44,.28:long() mx;s .02@.05,.38,.43:#25160f mx;s .05,.7@0,.32,.42:#fff3dc;s .07@.13,.14,.38:long() mx;s .08@.08,-.02,.40:long() mx')),
 bat:p=>{N.cam(p,'banT','l 0,-.02,.06,-.02,.15,.06,.17,.12,.15,.12,.06,.02@-.10,0,.10:su;s .13,.45@-.10,.09,.10:#fff');N.cam(p,'banP','c .010,.34@.02,-.06,.06/0,0,-20:gs;c .010,.34@.06,-.06,.06/0,0,-20:gs');},
 ban:p=>{p.g.add(dung('b 1.1,.07,.55@0,.70,.52:gs;b .08,.70,.08@.48,0,.32:gd mx;b .08,.70,.08@.48,0,.72:gd mx;b .40,.02,.28@-.05,.77,.45/0,-8,0:#fff8e6'));N.cam(p,'banP','c .014,.30,.006@0,-.05,.07/-24,0,0:#ffb23e');},
 choi:p=>{N.cam(p,'banP','c .018,1.15@.06,-.55,.10/14,0,-8:tre();n .42,.22,.10,.1,.9@.16,-.50,.02/190,0,-12:rom()');},
 nuoc:p=>p.g.parent?.add?.(new THREE.Group()),
 thuyen:p=>{p.g.add(dung('x .62,-1.15,.34,-.85,.04,.85,.04,1.15,.34,.95,.30,.75,.12,-.75,.12,-.95,.30@0,-.02,.05/0,90,0:gs;b .60,.05,.22@0,.30,-.10:gd;q 2.6,3.2@0,-.0,0:nuoc'));N.cam(p,'banP','c .02,1.5@0,-.95,.15/-34,0,28:gd;b .16,.40,.03@-.42,-1.0,.62/-34,0,28:gs');},
 xemay:p=>p.g.add(XE('xemay')),xedap:p=>p.g.add(XE('xedap')),
 micro:p=>N.cam(p,'banT','c .03,.24,.042@0,-.06,.06:#33363d;s .06@0,.17,.06:bac'),
 trong:p=>{p.g.add(dung('c .34,.44,.34@0,.28,.56:#d9432f;d .345,.03@0,.70,.56:vang;d .345,.03@0,.30,.56:vang;c .32,.02@0,.71,.56:#fff3dc;b .05,.34,.05@.24,0,.40:gd mx;b .05,.34,.05@.24,0,.72:gd mx'));for(const b of['banP','banT'])N.cam(p,b,'c .018,.42@0,-.12,.18/70,0,0:gs;s .035@0,.10,.38:gs');},
 bong:p=>p.g.add(dung('s .12@-.25,1.95,.45:#ff5d3c;t .121,.008@-.25,1.95,.45:#fff')),
 bongda:p=>{const b=vat['Quả bóng đá']||vat['Bóng đá'];const g=b?(typeof b==='string'?dung(b):b()):dung('s .16@0,0,0:#fff');const B=new THREE.Box3().setFromObject(g),s=.32/(B.max.y-B.min.y);g.scale.setScalar(s);g.position.set(-.12,0,.62);p.g.add(g);},
 be:p=>{const b=N.vaiDien({khung:'em bé',toc:null,da:'#ffd0a8',ti:.62,phuc:{ao:'#fff3c9',quan:'#fff3c9',tayDai:true,dai:true},mat:{matKieu:'cung',mieng:'cuoi'}});b.g.rotation.set(0,Math.PI/2,.0);b.g.rotation.z=1.15;b.g.position.set(-.26,.16,.30);const q=new THREE.Group();q.add(b.g);p.J.than.add(q);q.add(dung('e .34,.30,.20,3@.02,.02,.30:#8fd0f0%'));},
 cua:p=>p.g.add(dung('b 1.0,1.9,.08@-.12,0,.74:go;b .10,2.0,.12@.42,0,.74:gd;b .10,2.0,.12@-.66,0,.74:gd;b 1.18,.10,.12@-.12,1.92,.74:gd;s .04@-.48,.85,.66:vang')),
};
const XE=k=>{const ten=k==='xemay'?['Xe máy','Xe máy cũ','Xe máy giao hàng']:['Xe đạp','Xe đạp cũ'];for(const t of ten){const f=vat[t];if(f){const g=typeof f==='string'?dung(f):f();g.updateMatrixWorld(true);return g;}}return dung(k==='xemay'?'c .24,.12@0,.24,.62/0,0,90:#25262b;c .24,.12@0,.24,-.55/0,0,90:#25262b;b .28,.24,.9@0,.30,.0,.08:#d9432f;b .24,.10,.62@0,.62,-.22,.05:#25262b;w .03,0,.24,.62,0,.70,.46,0,1.02,.38:bac;w .025,-.30,1.06,.32,0,1.02,.40,.30,1.06,.32:#33363d;b .24,.30,.10@0,.72,.46/-14,0,0:#d9432f;s .08@0,.92,.50:#fff6cf*':'t .30,.025@0,.30,.58/0,90,0:#25262b;t .30,.025@0,.30,-.55/0,90,0:#25262b;w .025,0,.30,-.55,0,.36,-.02,0,.78,.40:#2f8f86;w .025,0,.36,-.02,0,.78,-.18,0,.78,.40:#2f8f86;w .02,0,.30,.58,0,.98,.42:bac;w .02,-.26,1.0,.32,0,.98,.42,.26,1.0,.32:bac;b .18,.06,.24@0,.80,-.20:#4a2a1a');};
export function dienDongTac(ten,t,o={}){const f=N.DONGTAC[ten];const p=N.vaiDien({toc:'bi',phuc:'bi',seed:7,tocMau:'#17131a',...o});const J=p.J;const r=f(J,t)||{};if(r.do)DOCU[r.do]?.(p);
 const g=new THREE.Group();const than=new THREE.Group();than.add(p.g);g.add(than);than.position.set(r.x||0,r.y||0,r.z||0);than.rotation.x=r.rx||0;than.rotation.z=r.rz||0;
 // đồ đặt trong cảnh không đi theo người khi thân dời: bù lại độ dời
 for(const c of [...p.g.children])if(c!==J.hong){p.g.remove(c);g.add(c);if(['xemay','xedap','thuyen'].includes(r.do))c.position.y=0;}
 if(r.ghe)g.add(dung('b .60,.07,.55@0,.28,-.06:gs;b .07,.28,.07@.25,0,.14:gd mx;b .07,.28,.07@.25,0,-.26:gd mx;b .60,.60,.07@0,.35,-.34:gs'));
 if(r.nam){than.rotation.x=-Math.PI/2;than.position.set(0,.42,.80);g.add(dung('b 1.1,.22,2.1@0,0,0,.05:gs;b 1.0,.14,2.0@0,.20,0,.05:#fff%;e .7,.18,.4,3@0,.32,-.72:#ffd98a%;b 1.04,.16,1.05@0,.40,.42,.06:#4aa3df$'));}
 if(r.do==='nuoc'){const q=dung('q 2.6,2.6@0,.30,0:nuoc');g.add(q);}
 g.userData={r,J,p};return g;}
const mk=(d,M,c,them={})=>({anh:c.toDataURL('image/webp',.86),nan:0,co:[0,0,0],day:0,roi:null,mau:99,...them});
export const BK={
'Khung thân nhân vật':(d,M)=>{const g=khungThan(ten2(d));return mk(d,M,anhVat(M,g,{nen:'#c9d7e6',goc:[.4,.16,1]}),dem(g));},
'Biểu cảm mặt':(d,M)=>{const p=N.vaiDien({toc:'bi',phuc:'bi',seed:7,tocMau:'#17131a',cam:ten2(d)});p.g.userData.J=p.J;return mk(d,M,anhVat(M,p.g,{nen:'#ffd98a',goc:[.10,.02,1],le:.98,box:boxDau(0)}),dem(p.g));},
'Kiểu tóc người qua đường':(d,M)=>{const t=ten2(d),m={'tóc bạc ngắn':'#d9d6d0','tóc bạc búi':'#e3e0da','tóc xoăn':'#4a2a1a','tóc đuôi ngựa':'#5a3216','tóc bím hai bên':'#8a4a1a','tóc nấm':'#5a3a22','tóc vuốt ngược':'#25201e','tóc xù':'#6b3a1a','tóc tém':'#7a3a2a','tóc nhuộm':'#2a1f2a','đầu hói':'#5a4a42','tóc dài thẳng':'#2a1812','tóc tết dài':'#3a2114'};const p=N.vaiDien({...MANH,toc:t,tocMau:m[t]||'#1d1716'});p.g.userData.J=p.J;const sau=/đuôi ngựa|tết dài/.test(t)?1:t==='tóc bạc búi'?2:0;return mk(d,M,anhVat(M,p.g,{nen:'#e6d4f0',goc:sau===1?[1.1,.25,-.35]:sau?[1,.25,.75]:[.55,.22,1],le:1.0,box:boxDau(.02)}),dem(p.J.toc));},
'Trang phục người qua đường':(d,M)=>{const t=ten2(d);const p=N.vaiDien({toc:N.PHUC[t].khongToc?null:'tóc ngắn rẽ ngôi',tocMau:'#3a2418',da:'#efc39a',mat:{mieng:'cuoi'},phuc:t,khung:'người lớn dáng gầy'});return mk(d,M,anhVat(M,p.g,{nen:'#bfe3ea',goc:[.45,.14,1],le:1.05}),dem(p.g));},
'Phụ kiện':(d,M)=>{const t=ten2(d);const p=N.vaiDien({toc:t==='râu dài'?'tóc bạc ngắn':'tóc ngắn rẽ ngôi',tocMau:t==='râu dài'?'#eceae4':'#3a2418',da:'#efc39a',mat:{mieng:t==='râu dài'?'khong':'cuoi'},phuc:MANH.phuc,pk:[t],the:t.includes('đồng hồ')?{vaiT:[-1.0,0,-.2],khuyuT:[-1.1,0,-.9]}:null});p.g.userData.J=p.J;const than=/ba lô|túi|tạp|cà vạt|đồng hồ|khăn quàng/.test(t);return mk(d,M,anhVat(M,p.g,{nen:'#ffe2b8',goc:t==='ba lô'?[.9,.25,-1]:[.5,.16,1],le:1.0,box:than?q=>new THREE.Box3().setFromObject(q.userData.J.than):boxDau(.02,.1)}),dem(p.g));},
'Động tác':(d,M)=>{const t=ten2(d);let k;const T={'đi':.483,'chạy':.286,'đạp xe':.52,'bơi':.63}[t]||.62;const c=luoi(M,4,i=>{const g=dienDongTac(t,.18+i*T/2);const r=g.userData.r;if(r.cam||r.cam2){const e=typeof r.cam==='string'?N.BIEUCAM[r.cam]:r.cam2;doiMat(g.userData.p,e);}k=dem(g);return anhVat(M,g,{nen:['#cfe6c6','#ffe2b8','#bfe3ea','#ffd9d0'][i],goc:/đi|chạy|đẩy|rón|đạp|lái|chèo|bơi|cúi|viết|gõ|trèo|quỳ/.test(t)?[1,.24,.62]:t==='ngủ'?[1,.95,.75]:[.45,.18,1],le:1.02,N:6,day:!['bơi','lơ lửng','nhảy','chèo thuyền'].includes(t)});});return mk(d,M,c,k);},
'Vật liệu bề mặt':(d,M)=>{const t2=ten2(d),v=VATLIEU[t2];const g=dung(RIENG[t2]||`s .42@-.42,0,.25:${v};b .72,.72,.72@.45,0,-.15,.05:${v};c .22,.62,.22@-.62,0,-.62:${v}`);return mk(d,M,anhVat(M,g,{nen:t2==='kính'?'#7f9bc4':'#d9d6f2',goc:[.4,.5,1]}),dem(g));},
};
import {veMat} from './nguoi.js';
export function doiMat(p,e){const m=p.J.matVe;const o={...(p.o?.mat||{}),...e};const t=L.tex(veMat(o));m.material=m.material.clone();m.material.map=t;m.material.needsUpdate=true;}
export const VATLIEU={'gỗ':'go','ngói đỏ':'ngoi()!2','vữa tường vàng':'vua(#f2c14e)','gạch':'gachdo()!2','đất và cỏ':'co()!2','vải':'#e8503a%','đường nhựa':'nhua()','lát đá':'latda()','nước':'nuoc','kính':'kinh','kim loại':'bac','lá cây':'la','gạch bông':'gachbong()!2','tre nứa':'tre()!2','cát':'cat()','đá núi':'da','tuyết':'tuyet()','mây':'maylua()','giấy':'giay()','vàng':'vang','rơm rạ':'rom()!2','gốm sứ':'su','da động vật':'long()','nhựa bóng':'#ff5d73'};
const RIENG={'đất và cỏ':'b .95,.46,.95@.42,0,-.05,.05:datn();b .99,.16,.99@.42,.42,-.05,.05:co();g 60,.42,.20,.05,3@.42,.58,-.05:#6fb342;b .40,.30,.40@-.50,0,.30,.05:datn();b .43,.12,.43@-.50,.27,.30,.04:co()','mây':'s .34,.8@-.45,.0,0:maylua();s .42,.85@.0,.05,.05:maylua();s .34,.8@.46,.0,0:maylua();s .24,.8@.80,.0,.05:maylua();s .24,.8@-.78,.0,.05:maylua();s .30@.12,.40,-.05:maylua();s .24@-.24,.34,-.05:maylua()','giấy':'b .70,.03,.90@-.35,0,.05/0,12,0:giay() n7,.01,.032,.0;b .55,.75,.03@.55,.02,-.1/-14,-12,0:giay();b .40,.03,.03@.56,.55,-.02/-14,-12,0:#3a7fc4;b .32,.03,.03@.52,.42,.01/-14,-12,0:#8fa3b8;b .36,.03,.03@.53,.30,.04/-14,-12,0:#8fa3b8','kính':'b .10,1.0,.9@-.30,0,0,.02:kinh;s .30@.50,.0,.0:kinh;s .16@-.62,.1,-.1:#ff5d3c;c .16,.55,.20@.55,0,-.65:kinh;b .30,.30,.30@.15,0,-.75:#ffd23e'};
