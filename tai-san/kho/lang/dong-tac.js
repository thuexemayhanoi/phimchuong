// Động tác võ công của Làng Chưởng (26) + 39 động tác dùng lại của kho Bi. Mỗi động tác: (J,t giây) → {x,y,z,rx,ry,rz,m}; m là nét mặt (xem NM trong khung.js).
import {DONGTAC as BI} from '../nhan-vat.js';
const {sin:S,cos:C,PI,min,max,abs}=Math,k01=x=>min(1,max(0,x)),em=x=>{x=k01(x);return x*x*(3-2*x);};
const KH=['than','co','dau','vaiP','vaiT','khuyuP','khuyuT','banP','banT','chanP','chanT','goiP','goiT','hong'];
const d=(J,o)=>{for(const k of KH)J[k]?.rotation.set(0,0,0);for(const k in o)J[k]?.rotation.set(...o[k]);};
const tan=(s=1)=>({chanP:[-.35*s,0,-.42*s],chanT:[-.35*s,0,.42*s],goiP:[.55*s,0,0],goiT:[.55*s,0,0]});
export const LC={
'Tung chưởng một tay':(J,t)=>{const a=(t%2)/2,g=em(a/.45),p=em((a-.5)/.08),h=em((a-.85)/.15);const q=p*(1-h);d(J,{...tan(.7),than:[.10*q,.85*g*(1-p)-.55*q,0],vaiP:[.35*g*(1-p)-1.6*q,0,-.25*g*(1-p)-.05],khuyuP:[-2.0*g*(1-p)-.05*q,0,0],banP:[-.9*q,0,0],vaiT:[-.5,0,.5],khuyuT:[-1.5,0,0]});return{z:.28*q-.10*g*(1-p),y:-.06,rx:.12*q-.08*g*(1-p),m:q>.5?'het':'gan'};},
'Đẩy chưởng hai tay':(J,t)=>{const a=(t%2)/2,g=em(a/.45),p=em((a-.5)/.08)*(1-em((a-.88)/.12));d(J,{...tan(.8),than:[-.18*g*(1-p)+.22*p,0,0],vaiP:[-.5*g*(1-p)-1.5*p,0,-.12],vaiT:[-.5*g*(1-p)-1.5*p,0,.12],khuyuP:[-2.1*g*(1-p)-.05*p,0,0],khuyuT:[-2.1*g*(1-p)-.05*p,0,0],banP:[-.9*p,0,0],banT:[-.9*p,0,0]});return{z:.28*p-.12*g*(1-p),y:-.06,rx:.14*p-.10*g*(1-p),m:p>.5?'het':'gan'};},
'Vận công gồng mình':(J,t)=>{const r=S(t*46)*.02;d(J,{...tan(1),than:[.06+r,0,r],vaiP:[-.15,0,-1.25+r],vaiT:[-.15,0,1.25+r],khuyuP:[0,0,-1.55],khuyuT:[0,0,1.55],dau:[.12,0,r]});return{y:-.08,x:r*.3,m:'gian'};},
'Thu công hạ tay':(J,t)=>{const k=em((t%2.4)/1.9);d(J,{...tan(.6*(1-k)),vaiP:[-2.3*(1-k),0,-.5*(1-k)-.12],vaiT:[-2.3*(1-k),0,.5*(1-k)+.12],khuyuP:[-.9*(1-k),0,0],khuyuT:[-.9*(1-k),0,0],dau:[.10*S(k*PI),0,0]});return{m:'ngut'};},
'Phi thân khinh công':(J,t)=>{const a=(t%1.6)/1.6,h=4*a*(1-a);d(J,{than:[.45,0,0],co:[-.35,0,0],vaiP:[.9,0,-.7],vaiT:[.9,0,.7],chanP:[-1.3*h,0,0],goiP:[1.5*h,0,0],chanT:[.7*h,0,0],goiT:[.3*h,0,0]});return{y:.95*h,rx:.15*h,m:'vui'};},
'Đứng tấn trung bình':(J,t)=>{const r=S(t*30)*.012*k01(t/2);d(J,{...tan(1.5),vaiP:[-1.5,0,-.05],vaiT:[-1.5,0,.05],khuyuP:[r*3,0,0],khuyuT:[r*3,0,0],than:[r,0,r]});return{y:-.17,m:'gan'};},
'Đứng một chân gà':(J,t)=>{const s=S(t*2.2)*.06;d(J,{than:[0,0,s],chanP:[-1.45,0,-.1],goiP:[1.6,0,0],vaiP:[-.3,0,-1.9+s],vaiT:[-.3,0,1.9+s],khuyuP:[0,0,-.5],khuyuT:[0,0,.5],banP:[0,0,-.9],banT:[0,0,.9],dau:[0,0,-s]});return{rz:s*.6,m:'gan'};},
'Ôm quyền chào':(J,t)=>{const k=.5-.5*C(t*2.2);d(J,{than:[.28*k,0,0],co:[.12*k,0,0],vaiP:[-1.25,0,.18],vaiT:[-1.25,0,-.18],khuyuP:[-.95,0,.75],khuyuT:[-.95,0,-.75]});return{m:'cuoi'};},
'Bái sư dập đầu':(J,t)=>{const k=max(0,S(t*3.2));d(J,{goiP:[1.55,0,0],goiT:[1.55,0,0],than:[.35+.75*k,0,0],co:[.25*k,0,0],vaiP:[-1.5-.9*k,0,0],vaiT:[-1.5-.9*k,0,0],khuyuP:[-.35*(1-k),0,.3],khuyuT:[-.35*(1-k),0,-.3]});return{y:-.27,m:'ngut'};},
'Rút kiếm bên hông':(J,t)=>{const k=em(((t%1.8)-.5)/.35);d(J,{...tan(.5),than:[.05,.50*(1-k)-.35*k,0],vaiP:[-.75*(1-k)-2.0*k,0,.55*(1-k)-.6*k],khuyuP:[-1.0*(1-k)-.1*k,0,.9*(1-k)],vaiT:[-.1,0,.25],khuyuT:[-.9,0,-.5]});return{y:-.03,m:k>.6?'gian':'gan'};},
'Múa kiếm vòng':(J,t)=>{const a=t*6;d(J,{...tan(.5+.3*S(a*.5)),than:[.08,.5*S(a*.5),0],vaiP:[-1.4+.9*S(a),0,-.7+.7*C(a)],khuyuP:[-.45+.35*S(a+1),0,0],vaiT:[-.6,0,1.1],khuyuT:[-.3,0,0],dau:[0,-.3*S(a*.5),0]});return{y:-.04,ry:.45*S(a*.5),m:'gan'};},
'Xoay người đá':(J,t)=>{const a=(t%1.3)/1.3,k=S(k01((a-.2)/.6)*PI);d(J,{than:[-.25*k,0,.25*k],chanP:[-1.45*k,0,-.35*k],goiP:[.1,0,0],chanT:[.1*k,0,.05],goiT:[.25*k,0,0],vaiP:[.5*k,0,-.9*k-.1],vaiT:[-.6*k,0,1.2*k+.1],khuyuP:[-.7*k,0,0],khuyuT:[-.5*k,0,0]});return{ry:em(a)*2*PI,y:.12*k,m:k>.5?'het':'gan'};},
'Bị chưởng đánh bay':(J,t)=>{const a=k01((t%1.8)/1.1);d(J,{than:[.35,0,0],co:[.3,0,0],vaiP:[-1.6,0,-.25],vaiT:[-1.6,0,.25],khuyuP:[-.2,0,0],khuyuT:[-.2,0,0],chanP:[-1.1,0,-.12],chanT:[-1.0,0,.12]});return{z:-1.3*em(a),y:.75*S(a*PI),rx:-.55*a,m:'het'};},
'Ngất lăn quay':(J,t)=>{const k=em((t%2.2)/.6);d(J,{vaiP:[-.3,0,-1.5*k],vaiT:[-.3,0,1.5*k],chanP:[-.25*k,0,-.25*k],chanT:[-.1*k,0,.3*k],goiP:[.4*k,0,0]});return{rx:-1.5*k,y:.24*k,z:-.2*k,m:{mieng:'meo',mat:'x'}};},
'Ngồi thiền tụ khí':(J,t)=>{const b=S(t*1.7);d(J,{chanP:[-1.45,.55,-.55],chanT:[-1.45,-.55,.55],goiP:[1.9,0,.5],goiT:[1.9,0,-.5],vaiP:[-.6,0,-.35-.03*b],vaiT:[-.6,0,.35+.03*b],khuyuP:[-.7,0,0],khuyuT:[-.7,0,0],than:[.02*b,0,0]});return{y:-.29+.04*max(0,b),m:'ngut'};},
'Truyền công áp tay':(J,t)=>{const r=S(t*40)*.015;d(J,{...tan(.9),than:[.18,0,r],vaiP:[-1.5+r,0,.05],vaiT:[-1.5-r,0,-.05],khuyuP:[-.1,0,0],khuyuT:[-.1,0,0],banP:[-1.1,0,0],banT:[-1.1,0,0]});return{y:-.06,m:'gan'};},
'Điểm huyệt liên hoàn':(J,t)=>{const a=abs(S(t*9)),b=abs(C(t*9));d(J,{...tan(.5),than:[.12,.25*S(t*9),0],vaiP:[-1.45,0,.25*(1-a)],khuyuP:[-1.5*(1-a),0,0],vaiT:[-1.45,0,-.25*(1-b)],khuyuT:[-1.5*(1-b),0,0]});return{y:-.03,m:'ranh'};},
'Phất tay áo quay đi':(J,t)=>{const k=em((t%2)/1.0);d(J,{vaiP:[-.6*S(k*PI),0,-.15-1.5*S(k*PI)],khuyuP:[-.6*S(k*PI),0,0],vaiT:[.35*k,0,.05],khuyuT:[-.5*k,0,-.45*k],dau:[-.14*k,0,0],than:[-.05*k,0,0]});return{ry:2.5*k,m:'kieu'};},
'Chống nạnh cười ha hả':(J,t)=>{const s=S(t*13)*.05;d(J,{than:[-.20+s,0,0],co:[-.18+s,0,0],vaiP:[.25,0,-.95],vaiT:[.25,0,.95],khuyuP:[-.5,0,1.75],khuyuT:[-.5,0,-1.75],chanP:[0,0,-.15],chanT:[0,0,.15]});return{m:'vui'};},
'Gãi đầu ngơ ngác':(J,t)=>{d(J,{vaiP:[-2.6,0,-.30],khuyuP:[-1.7+.22*S(t*13),0,.35],vaiT:[0,0,.16],dau:[.06,.25*S(t*1.6),.14]});return{m:'lac'};},
'Xoa bụng đói':(J,t)=>{const a=t*5;d(J,{than:[.18,0,0],co:[.15,0,0],vaiP:[-.55+.10*S(a),0,.10],khuyuP:[-1.35,0,.85+.14*C(a)],vaiT:[.1,0,.12],chanP:[0,0,-.05],chanT:[0,0,.05],goiP:[.12,0,0],goiT:[.12,0,0]});return{m:'buon'};},
'Ngửa người né chưởng':(J,t)=>{const k=S(k01((t%1.8)/1.4)*PI);d(J,{than:[-.95*k,0,0],co:[-.25*k,0,0],vaiP:[.5*k,0,-.9*k],vaiT:[.5*k,0,.9*k],chanP:[-.45*k,0,-.15],chanT:[-.45*k,0,.15],goiP:[.95*k,0,0],goiT:[.95*k,0,0]});return{y:-.11*k,m:k>.4?'ngo':undefined};},
'Giậm chân ăn vạ':(J,t)=>{const s=S(t*13);d(J,{chanP:[-.75*max(0,s),0,0],goiP:[1.0*max(0,s),0,0],chanT:[-.75*max(0,-s),0,0],goiT:[1.0*max(0,-s),0,0],vaiP:[-.35+.55*s,0,-.35],vaiT:[-.35-.55*s,0,.35],khuyuP:[-1.2,0,0],khuyuT:[-1.2,0,0],dau:[-.15,0,.10*s]});return{m:'het'};},
'Khoanh tay lườm':(J,t)=>{d(J,{vaiP:[-.75,0,.10],vaiT:[-.75,0,-.10],khuyuP:[-.75,0,1.25],khuyuT:[-.95,0,-1.25],than:[-.05,.04*S(t*1.5),0],dau:[.08,.30*S(t*1.1),0],chanP:[0,0,-.1],chanT:[0,0,.1]});return{m:'liec'};},
'Chạy tại chỗ trên không':(J,t)=>{const o=BI['chạy'](J,t*1.5);const a=k01((t%2)/1.5);return{y:.75+(a>.95?-.4:0)+.02*S(t*30),m:a>.7?'so':'het'};},
'Trượt lùi vì nội công':(J,t)=>{const a=em((t%1.8)/1.3);d(J,{...tan(.9),than:[.35,0,0],co:[-.2,0,0],vaiP:[-1.5,0,.35],vaiT:[-1.5,0,-.35],khuyuP:[-.9,0,.6],khuyuT:[-.9,0,-.6]});return{z:-1.1*a,y:-.08,m:'so'};},
};
export const DT={...LC,...BI};
// áp một động tác lên nhân vật p (từ NV) ở giây t
export const dienDT=(p,ten,t)=>{const r=DT[ten](p.J,t)||{};p.g.rotation.order='YXZ';p.g.position.set(r.x||0,r.y||0,r.z||0);p.g.rotation.set((r.rx||0)+(r.nam?-1.5:0),r.ry||0,r.rz||0);if(r.nam)p.g.position.y+=.24;return r;};
