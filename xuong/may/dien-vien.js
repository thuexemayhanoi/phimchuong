// Diễn viên: lấy nhân vật của kho, chồng nhiều lớp diễn lên nhau rồi mới ra thế của một khung.
//   lam  động tác của kho, chuyển sang nhau bằng hòa thế      di    đi theo điểm, nhịp chân khớp quãng đường nên không trượt chân
//   khoa xê dịch, xoay, co giãn theo khóa                     mat   nét mặt, tự chớp mắt      nhin  quay đầu theo người hay điểm
//   loi  nhép miệng theo khẩu hình đo từ tiếng thật, đầu gật theo tiếng, tay minh họa khi đang đứng không
import {THREE,V,sin,cos,PI,min,max,abs,hypot,atan2,kep,tron,doan,em,EM,khoa,gocNgan,ngau,nhieu,bamChu} from './nen.js';
import {DT} from '../../tai-san/kho/lang/dong-tac.js';
import {NV} from './bien-the.js';
import {NM,the as gopThe} from '../../tai-san/kho/lang/khung.js';
import {Mat,khauTai} from './mieng.js';
import {dienKhac,dsChan} from './khung-khac.js';
import {giam} from './giam-luoi.js';
// giây bên trong động tác mà cú đánh chạm đích: khóa "trung" trong kịch sẽ canh cho đúng mốc này
export const CHAM={'Tung chưởng một tay':1.16,'Đẩy chưởng hai tay':1.16,'Rút kiếm bên hông':.85,'Xoay người đá':.65,'Bị chưởng đánh bay':.05,'Ngất lăn quay':.6,'Phi thân khinh công':.8,'Giậm chân ăn vạ':.12,'Thu công hạ tay':1.9};
// giữ thế ở giây nào khi động tác chỉ làm một lần
export const GIU={'Tung chưởng một tay':1.6,'Đẩy chưởng hai tay':1.7,'Rút kiếm bên hông':1.6,'Xoay người đá':1.25,'Bị chưởng đánh bay':1.15,'Ngất lăn quay':1.9,'Thu công hạ tay':2.3,'ngã':1.6,'Trượt lùi vì nội công':1.75};
const BUOC={'đi':.865,'chạy':2.36,'rón rén':.5},KHOP=['hong','than','co','dau','vaiP','vaiT','khuyuP','khuyuT','banP','banT','chanP','chanT','goiP','goiT'],XA={khuyuP:.035,khuyuT:.035,banP:.06,banT:.06,dau:.03,co:.02},_v=new THREE.Vector3(),_w=new THREE.Vector3();
// riêng cho phim: nét mặt ngáp (nhắm mắt, há miệng) và động tác vươn vai ngáp
NM.ngap={mieng:'het',mat:'v'};
DT['ngáp']=(J,t)=>{const a=min(1,t/2.0),k=sin(a*PI)**.8;for(const q of KHOP)J[q]?.rotation.set(0,0,0);J.than.rotation.set(-.16*k,0,.03*sin(t*2));J.dau?.rotation.set(-.34*k,0,0);J.vaiP?.rotation.set(-1.5*k,0,-.95*k-.06);J.vaiT?.rotation.set(-.5*k,0,1.05*k+.06);J.khuyuP?.rotation.set(-1.75*k,0,.35*k);J.khuyuT?.rotation.set(-1.3*k,0,0);return{y:.02*k,m:k>.35?'ngap':'ngu'};};
DT['nắm áo']=(J,t)=>{for(const q of KHOP)J[q]?.rotation.set(0,0,0);J.vaiP?.rotation.set(-1.25+.04*sin(t*2.3),0,.10);J.khuyuP?.rotation.set(-.18,0,0);J.vaiT?.rotation.set(-.15,0,.16);J.than.rotation.set(.05,0,.02*sin(t*1.7));J.dau?.rotation.set(.06,0,0);return{};};
const netMat=m=>typeof m==='string'?(NM[m]||{}):(m||{});
// bo: nhún thân, gập, lắc đầu, tay; đơn vị rad hoặc mét. Kho tài sản giữ nguyên, lớp này chỉ cộng thêm lúc diễn.
const THEM={
 'Chống nạnh cười ha hả':(J,R,t)=>{const n=abs(sin(t*8.5));R.y+=.045*n;J.than.rotation.x-=.13*n;J.dau.rotation.x-=.12*n;J.dau.rotation.z+=.07*sin(t*4.2);J.vaiP.rotation.z-=.10*n;J.vaiT.rotation.z+=.10*n;},
 'cười ôm bụng':(J,R,t)=>{const n=abs(sin(t*9));R.y+=.04*n;J.than.rotation.x+=.16*n;J.dau.rotation.x-=.14*n;J.dau.rotation.z+=.08*sin(t*4.5);},
 'khóc':(J,R,t)=>{const n=max(0,sin(t*6.5));R.y+=.025*n;J.than.rotation.x+=.10*n;J.dau.rotation.x+=.12*n;J.dau.rotation.z+=.06*sin(t*2.2);},
 'ngủ':(J,R,t)=>{const b=sin(t*1.5);J.than.rotation.x+=.06*b;J.than.scale.y*=1+.03*b;J.dau.rotation.x+=.12*b+.10*max(0,sin(t*.75))**6;},
 'Vận công gồng mình':(J,R,t)=>{const r=sin(t*43)*.02,k=.5+.5*sin(t*2.6);R.y-=.03*k;J.than.rotation.x+=.06*k+r;J.vaiP.rotation.z-=.14*k;J.vaiT.rotation.z+=.14*k;J.khuyuP.rotation.x-=.16*k+r*2;J.khuyuT.rotation.x-=.16*k-r*2;J.dau.rotation.x+=.05*k+r;},
 'Đứng tấn trung bình':(J,R,t)=>{const k=sin(t*1.7);R.y+=.018*k;J.than.rotation.x+=.04*k;J.khuyuP.rotation.x-=.12*(1+k)*.5;J.khuyuT.rotation.x-=.12*(1+k)*.5;J.dau.rotation.y+=.12*nhieu(t*.6,3);},
 'Ngồi thiền tụ khí':(J,R,t)=>{const k=sin(t*1.5);J.than.rotation.x+=.05*k;J.than.scale.y*=1+.025*k;J.vaiP.rotation.z-=.12*(1+k)*.5;J.vaiT.rotation.z+=.12*(1+k)*.5;J.dau.rotation.x-=.05*k;},
 'Truyền công áp tay':(J,R,t)=>{const k=.5+.5*sin(t*2.3),r=sin(t*39)*.022;J.than.rotation.x+=.10*k;J.khuyuP.rotation.x-=.20*(1-k)+r;J.khuyuT.rotation.x-=.20*(1-k)-r;J.dau.rotation.x+=.05*k+r;},
 'run sợ':(J,R,t)=>{const r=sin(t*37)*.035;J.than.rotation.z+=r;J.dau.rotation.y+=.20*nhieu(t*1.4,4);J.goiP.rotation.x+=.10+r*2;J.goiT.rotation.x+=.10-r*2;},
};
// thế giữ nguyên thì cộng nhịp sống nhẹ: liếc, dồn trọng tâm, tay thở theo
const GIU_THE=new Set(['cầm đồ','ôm','quỳ','ngồi','lái xe máy','đạp xe','bế em bé','gõ cửa','Khoanh tay lườm','Đứng một chân gà','Trượt lùi vì nội công','Xoa bụng đói','Gãi đầu ngơ ngác','viết','ăn','Vận công gồng mình','Ngồi thiền tụ khí','Truyền công áp tay','Đứng tấn trung bình']);
export class DienVien{
 constructor(c,tuoi=0){this.c=c;this.id=c.id;const f=NV[c.ten];if(!f)throw Error('không có nhân vật: '+c.ten);this.p=f();this.g=new THREE.Group();this.trong=new THREE.Group();this.g.add(this.trong);this.trong.add(this.p.g);this.seed=bamChu(c.id+c.ten)%9973;
  this.k0=this.p.g.scale.clone();this.v0=this.p.g.position.clone();this.q0=this.p.g.rotation.clone();const J=this.p.J||{};this.coKhop=!!J.than&&!!J.chanP&&!!J.vaiP&&!!J.khuyuP;if(this.coKhop)for(const k of KHOP)J[k]??=new THREE.Object3D();if(p_(this.p)&&c.net!==1)this.luoi=giam(this.p.g,c.net||.055,300);this.hong0=J.hong?.position.x||0;this.J0={};for(const k in J)if(J[k]?.rotation)this.J0[k]=J[k].quaternion.clone();
  const b=new THREE.Box3().setFromObject(this.p.g);this.cao=b.max.y*(c.co||1);this.rong=(b.max.x-b.min.x)*(c.co||1);this.mat=this.p.J?.matLC&&this.p.doiMat&&this.p.lc?new Mat(this.p):null;if(this.p.J?.dau)this.dau0=this.p.J.dau.scale.clone();this.chuanDuong();}
 // quãng đường: cộng dồn để nhịp chân chạy theo mét đã đi chứ không theo giây
 chuanDuong(){const c=this.c,cho=c.cho||[0,0,0],D=[];let x=cho[0],z=cho[2],h=c.huong||0,s=0;for(const d of c.di||[]){const tr=D.at(-1);if(tr&&d.t<tr.t+tr.T){this.D=D;const p=this.duong(d.t);x=p.x;z=p.z;h=p.h;s=p.s;}const[X,Z]=d.den,L=hypot(X-x,Z-z),v=d.v||(BUOC[d.kieu||'đi']||1)*(d.kieu==='chạy'?1.15:1.25)*(c.co||1),T=d.trong||L/v;const g=d.lui?atan2(x-X,z-Z):atan2(X-x,Z-z);D.push({...d,x,z,X,Z,L,T,s,h0:h,g:L>.01?g:h,h1:d.huong??(L>.01?g:h)});x=X;z=Z;s+=L;h=d.huong??g;}this.D=D;}
 duong(t){const c=this.c,cho=c.cho||[0,0,0];let r={x:cho[0],z:cho[2],h:c.huong||0,s:0,v:0,kieu:'đi'};for(const d of this.D){if(t<d.t)break;const u=kep((t-d.t)/d.T),w=EM[d.e||'em'](u),xoay=min(.3,d.T*.3)/d.T;let h=d.h0+gocNgan(d.h0,d.g)*em(u/xoay);const cuoi=em((t-d.t-d.T)/.35);h+=gocNgan(d.g,d.h1)*cuoi;const e=.02;r={x:tron(d.x,d.X,w),z:tron(d.z,d.Z,w),h,s:d.s+d.L*w,v:u>0&&u<1?d.L*(EM[d.e||'em'](kep(u+e))-EM[d.e||'em'](kep(u-e)))/(2*e*d.T):0,kieu:d.kieu||'đi',lui:d.lui};}if(c.xoay)h1(r,khoa(c.xoay,t,k=>k.h,r.h));return r;}
 tuThe(ten,t){const J=this.p.J,o={};if(ten==='đứng yên')ten=null;let r={};for(const k of KHOP)if(J[k])J[k].quaternion.copy(this.J0[k]);if(ten){if(!DT[ten])throw Error('không có động tác: '+ten);r=DT[ten](J,max(0,t))||{};}for(const k of KHOP)if(J[k])o[k]=J[k].quaternion.clone();return{o,r:{x:r.x||0,y:(r.y||0)+(r.nam?.24:0),z:r.z||0,rx:(r.rx||0)+(r.nam?-1.5:0),ry:r.ry||0,rz:r.rz||0},m:r.m};}
 // một việc trong lớp "lam" tại giây t; phần ngọn tay, đầu đi sau thân một nhịp cho có quán tính
 viec(l,t){const ten=l.dt,nh=l.nhip||1,ct=CHAM[ten];let dau=l.t;if(l.trung!=null&&ct)dau=l.trung-ct/nh;let T=(l.tu||0)+(t-dau)*nh;const g=l.giu===true?GIU[ten]:l.giu;if(g!=null)T=min(T,g);const a=this.tuThe(ten,T);if(ten)for(const k in XA){const b=max(0,T-XA[k]*nh);(this._x??={})[b]??=this.tuThe(ten,b).o;if(a.o[k])a.o[k]=this._x[b][k];}this._x=null;return l.ngoi?this.ngoiVao(a,l.ngoi):a;}
 // ngồi: 1 = trên ghế, 2 = bệt dưới đất. Chân và hông theo thế ngồi, thân và tay vẫn làm việc đang làm (ăn, chỉ, cười…)
 ngoiVao(a,kieu){const J=this.p.J;this._n??={};const n=this._n[kieu]??=(()=>{const e=(x,y=0,z=0)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z)),hg=(J.hong?.position.y??.5);return kieu===1?{q:{chanP:e(-1.5,0,-.08),chanT:e(-1.5,0,.08),goiP:e(1.45),goiT:e(1.45)},y:-.12}:{q:{chanP:e(-1.34,0,-.26),chanT:e(-1.34,0,.26),goiP:e(.16),goiT:e(.16)},y:.15-hg};})();const o={...a.o};for(const k in n.q)if(J[k])o[k]=this.J0[k]?this.J0[k].clone().multiply(n.q[k]):n.q[k].clone();return{o,r:{...a.r,x:0,z:0,y:n.y,rx:0,rz:0},m:a.m};}
 hoa(a,b,k){if(k<=0)return a;if(k>=1)return b;const o={};for(const q in a.o)o[q]=a.o[q].clone().slerp(b.o[q],k);const r={};for(const q in a.r)r[q]=tron(a.r[q],b.r[q],k);return{o,r,m:k>.5?b.m:a.m};}
 dat(t,ctx){const c=this.c,p=this.p,J=p.J||{},D=this.duong(t),L=(c.lam||[{t:-9,dt:'đứng thở'}]),co=c.co||1;const noi=ctx.loiCua(this.id,t),K=noi?khauTai(noi.khau,t-noi.t):null,to=K?K[0]:0;let m;
  p.g.position.copy(this.v0);p.g.rotation.copy(this.q0);p.g.scale.copy(this.k0);p.g.rotation.order='YXZ';let R={x:0,y:0,z:0,rx:0,ry:0,rz:0},dung=1;
  if(this.coKhop){let i=0;const mo=l=>l.trung!=null&&CHAM[l.dt]?min(l.t??1e9,l.trung-CHAM[l.dt]/(l.nhip||1)):l.t;while(i+1<L.length&&t>=mo(L[i+1]))i++;const l=L[i];let a=this.viec({...l,t:mo(l)},t);{const nq=x=>x?.dt==='nhìn quanh'?1:0;this._nq=tron(nq(L[i-1]),nq(l),em((t-mo(l))/(l.tron??.24)));}const tr=l.tron??.24;if(i>0&&t<mo(l)+tr){const l0=L[i-1];a=this.hoa(this.viec({...l0,t:mo(l0)},t),a,em((t-mo(l))/tr));}
   const ranh=l.dt==='đứng thở'||l.dt==='nhìn quanh'||!l.dt;if(noi&&ranh&&c.tayNoi!==false){const k=.85*em((t-noi.t+.12)/.25)*(1-em((t-noi.t-noi.giay)/.3));if(k>0)a=this.hoa(a,this.tuThe('nói chuyện',t+this.seed),k);}
   if(D.v>.02){const v0=(BUOC[D.kieu]||.865)*co,w=kep(D.v/(v0*.35)),ph=D.s/v0*(D.lui?-1:1)+40,b=this.tuThe(DT[D.kieu]?D.kieu:'đi',ph);for(const q of ['vaiP','vaiT','khuyuP','khuyuT','banP','banT','than','dau','co'])if(l.giuTay&&b.o[q])b.o[q]=a.o[q];a=this.hoa(a,b,w);dung=1-w;}
   for(const k in a.o)J[k].quaternion.copy(a.o[k]);J.than.scale.y=1;R={...a.r};m=a.m;
   if(D.v<.02){THEM[l.dt]?.(J,R,t);const gt=GIU_THE.has(l.dt)?1.35:ranh||/^(ngủ|ngã|Ngất|Bị chưởng|Phi thân|đi|chạy)/.test(l.dt||'')||noi?0:.4;if(gt){const q=gt;J.dau.rotation.y+=.26*q*nhieu(t*.6,this.seed);J.dau.rotation.x+=.10*q*nhieu(t*.75,this.seed+2);J.than.rotation.y+=.10*q*nhieu(t*.5,this.seed+5);J.than.rotation.z+=.035*q*sin(t*1.1+this.seed);J.vaiP.rotation.x+=.10*q*nhieu(t*.8,this.seed+7);J.vaiT.rotation.x+=.10*q*nhieu(t*.8,this.seed+8);R.y+=.008*sin(t*1.9+this.seed);}}
   // hơi thở, dồn trọng tâm
   const n=sin(t*1.9+this.seed);J.than.rotation.x+=.014*n;J.than.scale.y*=1+.010*n;if(ranh&&D.v<.02){J.hong.rotation.z+=.018*sin(t*.8+this.seed);J.than.rotation.z-=.022*sin(t*.8+this.seed);const q=noi?.35:1;J.dau.rotation.y+=.24*q*nhieu(t*.55,this.seed);J.dau.rotation.x+=.07*q*nhieu(t*.7,this.seed+2);J.than.rotation.y+=.10*q*nhieu(t*.42,this.seed+5);J.vaiP.rotation.x+=.10*q*nhieu(t*.6,this.seed+7);J.vaiT.rotation.x+=.10*q*nhieu(t*.6,this.seed+8);}
   // dồn hông luôn đặt lại theo t: trước đây chỉ đặt lúc rảnh nên lúc khác giữ số của khung vẽ trước, hai Chrome quay hai khúc thì lệch nhau gần 2 cm
   J.hong.position.x=this.hong0+.018*sin(t*.8+this.seed)*dung;
   J.dau.scale.copy(this.dau0);if(noi){J.dau.scale.y*=1+.045*to;J.dau.scale.x*=1-.018*to;J.dau.rotation.x+=-.085*to+.03*sin(t*7+this.seed);J.dau.rotation.z+=.035*nhieu(t*2.4,this.seed);J.than.rotation.x-=.022*to;}}
  else{for(const k in this.J0)J[k].quaternion.copy(this.J0[k]);/* con vật: trả mọi khớp về gốc trước khi diễn, kẻo thân xoay dồn từ khung này sang khung khác */R=dienKhac(this,t,{v:D.v,s:D.s,to,soi:kep(khoa(c.soi,t,q=>q.k,c.soiNoi||0)),seed:this.seed,co,bay:c.bay||0});p.g.scale.copy(this.k0);p.g.scale.y*=1+.03*to;if(c.the4&&J.chanTP)this.bonChan(t,R);for(const l of c.the4?[]:c.lam||[])if(l.dt&&t>=l.t&&t<l.t+(l.trong||1.2)){const u=(t-l.t)/(l.trong||1.2);R.y+=.35*sin(u*PI);R.rz+=.25*sin(u*PI*4)*(1-u);}}
  // nhìn theo ai
  if(c.nhin?.length&&J.dau?.rotation){let gy=0,gx=0;const h=D.h+R.ry;const gocT=n=>{if(!n||n.ai==null&&!n.diem)return[0,0];const q=n.diem||ctx.dau(n.ai);if(!q)return[0,0];const dx=q[0]-D.x,dz=q[2]-D.z,dy=q[1]-this.cao*.8;const M=c.nhinToi,hh=gocNgan(0,h),g=gocNgan(h,atan2(dx,dz));return[M&&abs(hh)<.9?kep(g,-M-hh,M-hh):kep(g,-1.15,1.15),kep(-atan2(dy,hypot(dx,dz)),-.5,.5)];};let i=-1;while(i+1<c.nhin.length&&t>=c.nhin[i+1].t)i++;const a=gocT(c.nhin[i]),b=i>0?gocT(c.nhin[i-1]):[0,0],k=em((t-(c.nhin[i]?.t??0))/.35);gy=tron(b[0],a[0],k);gx=tron(b[1],a[1],k);if(c.nhinToi)gy*=1-.8*(this._nq||0);J.dau.rotation.y+=gy*.66;J.dau.rotation.x+=gx*.7;if(J.co)J.co.rotation.y+=gy*.2;if(J.than)J.than.rotation.y+=gy*.14;}
  // xê dịch tay của đạo diễn
  const k=c.khoa,f=(n,mac=0)=>khoa(k,t,q=>q[n],mac),x=f('x'),y=f('y'),z=f('z'),sx=f('sx',1),sy=f('sy',1);this.g.rotation.order='YXZ';this.g.position.set(D.x+x,(c.cho?.[1]||0)+y,D.z+z);this.g.rotation.set(0,D.h+f('ry'),0);this.g.scale.setScalar(co);
  this.trong.rotation.order='YXZ';const tx=f('tam',0);this.trong.position.set(0,tx,0);this.trong.rotation.set(f('rx'),0,f('rz'));p.g.position.x+=R.x;p.g.position.y+=R.y-tx;p.g.position.z+=R.z;p.g.rotation.x+=R.rx;p.g.rotation.y+=R.ry;p.g.rotation.z+=R.rz;this.trong.scale.set(sx,sy,sx);
  if(this.coKhop&&J.giayP&&J.giayT){this.g.updateMatrixWorld(true);const day=min(J.giayP.getWorldPosition(_v).y,J.giayT.getWorldPosition(_w).y)-this.g.position.y,can=.030*co*this.k0.y;if(day<can)p.g.position.y+=(can-day)/(co*max(.2,sy));}
  this.g.visible=!(c.an||[]).some(([a,b])=>t>=a&&t<b);
  // nét mặt + chớp mắt + miệng
  if(this.mat){let e={...netMat(m)};const M=c.mat||[];let i=-1;while(i+1<M.length&&t>=M[i+1].t)i++;if(i>=0&&M[i].nm!=null)e={...netMat(M[i].nm)};let ch=null;for(let a=-1,s=this.seed;a<t+1;s++){const d=2.1+2.6*ngau(s,3);a+=d;if(t>=a&&t<a+.15){ch=(t-a)/.15;break;}}if(ch!=null&&typeof(e.mat??1)==='number')e={...e,mat:(e.mat??1)*(ch<.35||ch>.75?.45:.06)};if(c.quang)e={...e,quang:2};this.mat.dat(e,K&&!noi.ngam?K:null);this.to=to;}
 }
 // con bốn chân: nằm cuộn ngủ, ngồi chồm hổm; bắt đầu đi thì tự đứng dậy
 bonChan(t,R){const c=this.c,J=this.p.J,T=c.the4;let i=-1;while(i+1<T.length&&t>=T[i+1].t)i++;if(i<0)return;const k=em((t-T[i].t)/.45),di=q=>this.D.some(d=>d.t>q.t-.05&&t>=d.t)?0:1,h=(J.chanTP.getWorldPosition(_v).y-this.p.g.getWorldPosition(_w).y)/this.g.scale.y||.16;
  const lam=(q,w)=>{if(!q||w<=0)return;if(q.dt==='ngủ'){for(const n of['chanTP','chanTT'])J[n].rotation.x-=1.45*w;for(const n of['chanSP','chanST'])J[n].rotation.x-=1.3*w;R.y-=(h-.035)*w;J.dau.rotation.x+=(.20+.05*sin(t*1.5))*w;J.dau.rotation.z+=.10*w;}else if(q.dt==='ngồi'){for(const n of['chanTP','chanTT'])J[n].rotation.x+=.42*w;for(const n of['chanSP','chanST'])J[n].rotation.x-=.85*w;R.rx-=.42*w;R.y+=.012*w;J.dau.rotation.x+=.36*w;}};
  lam(T[i-1],(1-k)*di(T[i-1]||T[i]));lam(T[i],k*di(T[i]));this.mi??=this.miMat();if(this.mi)this.mi.visible=T[i].dt==='ngủ'&&k>.6&&!!di(T[i])||T[i].dt!=='ngủ'&&T[i-1]?.dt==='ngủ'&&k<.3;}
 miMat(){if(!/Mèo/.test(c_(this)))return null;const G=new THREE.Group(),a=new THREE.MeshStandardMaterial({color:'#c98a4a',roughness:.9}),b=new THREE.MeshStandardMaterial({color:'#33180a',roughness:.8});for(const x of[-1,1]){const m=new THREE.Mesh(new THREE.SphereGeometry(.071,18,12),a);m.position.set(x*.115,.19,.186);G.add(m);const d=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.052,.012,.050],[-.025,-.010,.068],[0,-.016,.073],[.025,-.010,.068],[.052,.012,.050]].map(q=>new THREE.Vector3(...q))),16,.009,8),b);d.position.copy(m.position);G.add(d);}G.visible=false;this.p.J.dau.add(G);return G;}
 // tọa độ khớp để soát chuyển động
 doKhop(){const J=this.p.J||{},o={},v=V();this.g.updateMatrixWorld(true);for(const k of['hong','dau','banP','banT','giayP','giayT'])if(J[k]?.getWorldPosition){J[k].getWorldPosition(v);o[k]=[v.x,v.y,v.z].map(q=>+q.toFixed(4));}if(!this.coKhop){const N=this.p.nhip||this.p.g.children.filter(c=>c.type==='Group').slice(0,6);N.forEach((g,i)=>{g.getWorldPosition(v);o['n'+i]=[v.x,v.y,v.z].map(q=>+q.toFixed(4));});(J.chan?dsChan(J.chan):[]).slice(0,8).forEach((g,i)=>{g.localToWorld(v.set(.45,-.15,.05));o['c'+i]=[v.x,v.y,v.z].map(q=>+q.toFixed(4));});for(const k of['chanTP','chanTT','chanP','chanT','canhP','canhT','duoi','dau'])if(J[k]?.localToWorld){J[k].localToWorld(v.set(0,-.2,.2));o['k'+k]=[v.x,v.y,v.z].map(q=>+q.toFixed(4));}}if(!o.hong){this.p.g.getWorldPosition(v);o.hong=[v.x,v.y,v.z].map(q=>+q.toFixed(4));}return o;}
}
const c_=d=>d.c.ten;
const p_=p=>!!p.nhip;   // đám đông thì giảm lưới
const h1=(r,h)=>{r.h=h;};
