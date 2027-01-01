// Khuôn dùng chung cho kho phim dài: nhân vật, nhóm người, áo mũ, tư thế, robot.
import {THREE,dung,vl,mat,mix,cv,tex,vlBong,rng,chuVua} from '../loi.js';
import {vaiDien,dat,gan,cam,PHUC,PHUKIEN,TOC,DONGTAC,BIEUCAM,tranhAo as A} from '../nhan-vat.js';
import {VAI,N as GOC} from '../dan-vai.js';
import {MATKIEU,MIENG,THEM,veMat} from '../nguoi.js';
import {mat2,thu,SV} from '../con-vat.js';
export {THREE,dung,vl,mat,mix,cv,tex,vlBong,rng,chuVua,vaiDien,dat,gan,cam,PHUC,PHUKIEN,TOC,DONGTAC,BIEUCAM,A,VAI,GOC,mat2,thu,SV,MATKIEU,MIENG,THEM,veMat};
export const V3=(...a)=>new THREE.Vector3(...a),nhom=(...L)=>{const G=new THREE.Group();if(L.length)G.add(...L);return G;};
export const KH={g:'người lớn dáng gầy',r:'người lớn dáng tròn',y:'người già',t:'trẻ em',e:'em bé'};
export const TK={dinh:'đầu đinh',re:'tóc ngắn rẽ ngôi',xoan:'tóc xoăn',bui:'tóc búi',duoi:'tóc đuôi ngựa',bim:'tóc bím hai bên',bac:'tóc bạc ngắn',bang:'tóc mái bằng',dai:'tóc dài thẳng',cao:'tóc búi cao',cua:'tóc húi cua',xu:'tóc xù',vuot:'tóc vuốt ngược',bacbui:'tóc bạc búi',tem:'tóc tém',hoi:'đầu hói',nam:'tóc nấm',tet:'tóc tết dài',nhuom:'tóc nhuộm',chom:'tóc chỏm thời xưa',bi:'bi',buic:'bui'};
GOC.ong=GOC.ong||{khung:'người già',toc:'tóc bạc ngắn',tocMau:'#e8e6e0',da:'#e3a877',phuc:{ao:'#a8854a',quan:'#5a4a3a',dai:true,tayDai:true,veAo:PHUC['áo bà ba'].veAo},pk:['râu dài'],mat:{mieng:'khong',matKieu:'cung',mauMay:'#e8e6e0'},the:{vaiP:[-.65,0,-.1],khuyuP:[-.45,0,0]}};
export const DEN='#18141a',NAU='#3a2114',SAM='#241814',BAC='#d9d6d0',TRANG='#f4f2ec',D1='#efae7c',D2='#e3a273',D3='#d39763',D4='#f3b98a',D5='#f8cda8';
// tư thế
export const THE={
 tha:{vaiT:[-.1,0,.22],vaiP:[-.1,0,-.22]},nanh:{vaiP:[0,0,-.75],khuyuP:[-.1,0,1.45],vaiT:[0,0,.75],khuyuT:[-.1,0,-1.45]},
 khoanh:{vaiP:[-.7,0,.1],vaiT:[-.7,0,-.1],khuyuP:[-1.3,0,.7],khuyuT:[-1.3,0,-.7]},chao:{vaiT:[-.15,0,2.5],vaiP:[-.1,0,-.2]},
 chi:{vaiT:[-.55,0,1.48],vaiP:[0,0,-.75],khuyuP:[-.1,0,1.45]},chitruoc:{vaiP:[-1.5,0,-.1],khuyuP:[-.05,0,0],vaiT:[-.1,0,.25]},gio2:{vaiT:[-.2,0,2.6],vaiP:[-.2,0,-2.6]},
 gio2v:{vaiT:[-.3,0,2.1],vaiP:[-.3,0,-2.1],khuyuT:[-.5,0,0],khuyuP:[-.5,0,0]},dang:{vaiT:[-.1,0,1.5],vaiP:[-.1,0,-1.5]},moi:{vaiT:[-.5,0,1.0],khuyuT:[-.6,0,0],vaiP:[-.5,0,-1.0],khuyuP:[-.6,0,0]},
 thu:{vaiP:[-1.0,0,.12],khuyuP:[-1.75,0,.25],vaiT:[-1.15,0,-.12],khuyuT:[-1.55,0,-.25],chanT:[-.3,0,.08],goiT:[.3,0,0],chanP:[.2,0,-.08]},
 cp:{vaiP:[-.85,0,-.1],khuyuP:[-.7,0,0],vaiT:[-.1,0,.2]},ct:{vaiT:[-.85,0,.1],khuyuT:[-.7,0,0],vaiP:[-.1,0,-.2]},c2:{vaiP:[-.85,0,.02],khuyuP:[-.75,0,.2],vaiT:[-.85,0,-.02],khuyuT:[-.75,0,-.2]},
 lung:{vaiP:[.5,0,-.1],khuyuP:[-.5,0,.9],vaiT:[.5,0,.1],khuyuT:[-.5,0,-.9]},nga:{vaiT:[-.9,0,.75],vaiP:[-.9,0,-.75],khuyuT:[-1.3,0,0],khuyuP:[-1.3,0,0],than:[-.12,0,0]},
 omdau:{vaiP:[-.6,0,-1.9],khuyuP:[-.2,0,-1.7],vaiT:[-.6,0,1.9],khuyuT:[-.2,0,1.7]},nghi:{vaiT:[-1.05,0,-.1],khuyuT:[-1.9,0,-.35],vaiP:[-.7,0,.1],khuyuP:[-1.3,0,.7]},
 gay:{vaiP:[-.65,0,-.1],khuyuP:[-.45,0,0],vaiT:[.5,0,.1],khuyuT:[-.6,0,-.6]},doc:{vaiT:[-.9,0,-.05],khuyuT:[-1.0,0,-.25],vaiP:[-.1,0,-.2]},cung:{vaiP:[-.95,0,.05],khuyuP:[-1.1,0,.55],vaiT:[-.95,0,-.05],khuyuT:[-1.1,0,-.55],than:[.14,0,0]},
 dien:{vaiT:[-.3,0,1.9],khuyuT:[-.2,0,.4],vaiP:[-.8,0,-.6],khuyuP:[-.7,0,0]},het:{vaiP:[-1.5,0,.25],khuyuP:[-1.5,0,.2],vaiT:[-1.5,0,-.25],khuyuT:[-1.5,0,-.2],than:[-.08,0,0]},
 tan:{chanP:[-.55,0,-.35],chanT:[-.55,0,.35],goiP:[.75,0,0],goiT:[.75,0,0],vaiP:[-1.1,0,.05],khuyuP:[-.8,0,.3],vaiT:[-1.1,0,-.05],khuyuT:[-.8,0,-.3]},
 thaicuc:{chanP:[-.5,0,-.3],goiP:[.7,0,0],chanT:[-.15,0,.3],goiT:[.25,0,0],vaiP:[-1.3,0,-.35],khuyuP:[-.4,0,0],vaiT:[-.9,0,.7],khuyuT:[-.6,0,0]},
};
// áo mũ
export const aochung=(c,v)=>`b .54,.46,.36@0,-.44,0,.05:${c}%${v?`;b .56,.05,.37@0,-.44,0,.02:${v}%`:''}`,dai=(c)=>`b .54,.07,.34@0,-.01,0:${c}%`,choang=(c,l=.90)=>`b .60,${l},.04@0,${(.46-l).toFixed(2)},-.21/6,0,0:${c}%;d .19,.045@0,.45,0:${c}%`;
export const vaisat=(c)=>`s .15,.75,1@.31,.36,0:${c} mx`,non=(s)=>s;
export const mupt=(c,b='#ffd23e')=>`c .54,.035@0,.50,-.01:${c}%;k .37,.72@0,.52,-.01:${c}%;d .355,.04@0,.53,-.01:${b}%`,mucao=(c,b='#d9432f')=>`c .46,.035@0,.50,-.01:${c};c .32,.40,.34@0,.52,-.01:${c};c .328,.07@0,.54,-.01:${b}`,
 muvua=(c='vang')=>`c .35,.10@0,.49,-.01:${c};k .055,.17,4@.29,.58,0:${c} r8;s .03@.30,.60,0:#d9432f r8`,mubep='c .33,.20@0,.48,-.01:#fff%;s .36,.55@0,.60,-.01:#fff%',khanbuoc=(c)=>`d .345,.04@0,.42,-.01:${c}%`,
 mubao=(c,b='#ffd23e')=>`b .76,.32,.68@0,.43,-.01,.15:${c};b .82,.045,.76@0,.42,0,.02:${c};b .46,.04,.22@0,.42,.42:${c};b .08,.05,.56@0,.735,-.01:${b}`,mukepi=(c,b)=>`b .74,.13,.66@0,.52,-.01,.05:${c};b .80,.08,.72@0,.60,-.01,.035:${b};b .50,.03,.20@0,.52,.38/10,0,0:#25262b;x .02,-.05,.02,0,-.05,.05,.02,.04,.06,-.04,.06@0,.60,.36:vang`,
 rau=(c)=>`n .46,.30,.14,.16,.12@0,.20,.26/176,0,0:${c};n .34,.18,.12,.14,.12,.2@.13,.20,.24/176,0,-8:${c};n .34,.18,.12,.14,.12,-.2@-.13,.20,.24/176,0,8:${c};e .22,.09,.07,3@.09,.17,.31/0,0,-18:${c} mx`,ria=(c)=>`e .22,.10,.07,3@.09,.16,.30/0,0,-14:${c} mx`,
 nonca='s .43,1.08,1.05@0,-.10,0:#dff4ff^;d .33,.05@0,-.03,0:#e3e8ee;c .05,.05@.42,.24,0/0,0,90:#ff8a3c mx',sung='k .055,.24@.18,.55,.02/0,0,-22:#f3ead6 mx';
// dựng người nhanh: dáng, tóc, màu tóc, da, áo, quần, tùy chọn
export const n=(k,toc,tm,da,ao,quan,o={})=>()=>vaiDien({khung:KH[k],toc:toc?(TK[toc]||toc):null,tocMau:tm||DEN,da,phuc:{ao,quan,dai:!o.ng,tayDai:!o.tn,vay:o.vay,mauVay:o.mv,veAo:o.v,veQuan:o.vq,than:o.th,hong:o.ho,dau:o.d,mu:o.mu,la:o.la,dep:o.dep,khongToc:o.kt},pk:o.pk,ti:o.ti,seed:o.sd,mat:{mieng:'cuoi',ma:k==='t',...o.m},cam2:o.cp,camT:o.ct,the:typeof o.the==='string'?THE[o.the]:o.the});
export const Bi=(o={})=>()=>vaiDien({...GOC.bi,...o,the:typeof o.the==='string'?THE[o.the]:o.the,mat:{...GOC.bi.mat,...(o.mat||{})}});
export const X=(k,o={})=>()=>vaiDien({...GOC[k],...o,the:typeof o.the==='string'?THE[o.the]:o.the,mat:{...GOC[k].mat,...(o.mat||{})}});
export const goi=q=>typeof q==='function'?q():VAI[q]?VAI[q]():SV[q]();
// nhóm người đứng thành hàng
export const cho=(i,N,o={})=>{const c=o.cot||Math.min(4,Math.ceil(N/(N>4?2:1))),h=Math.floor(i/c),k=Math.min(c,N-h*c);return[((i%c)-(k-1)/2+(h%2&&k===c?.5:0))*(o.dx||.98),.45-h*(o.dz||.95)];};
export const bo=(L,o={})=>()=>{const G=new THREE.Group(),ds=[];let J;L.forEach((f,i)=>{const p=goi(f),c=o.v?.[i]||cho(i,L.length,o);p.g.position.set(c[0],c[2]||0,c[1]);p.g.rotation.y=c[3]??-c[0]*.12;G.add(p.g);ds.push(p);J=J||p.J;});if(o.s)G.add(dung(o.s));return{g:G,J,ds};};
// dân thường ngẫu nhiên nhưng cố định theo số
const TT=[['re',DEN],['bui',SAM],['xoan',NAU],['dai',DEN],['bac','#cfcac2'],['duoi','#2a1a12'],['cua',DEN],['bacbui','#dcd8d0'],['tem','#5a3216'],['nam','#4a2a1a'],['dinh',DEN],['bang',NAU]],DA=[D1,D4,D3,D2,D5,'#c98a5a'],AO=['#d9643a','#4a8fd4','#7fb35a','#e8b23c','#a86ab5','#46b5a5','#e8708a','#8a9a5a','#c9763a','#5a78b5'],QU=['#4a4038','#3f5570','#5a4a6a','#33363d','#6b4a34'],VE=[()=>A.hoa(),()=>A.soc('#ffffff55','#00000000',10),()=>A.cham('#ffffff',14),c=>A.so(c,null),c=>A.baba(c),()=>null];
export const dan=(i,o={})=>{const r=rng(i*37+5),q=a=>a[(r()*a.length)|0];r();const t=TT[i%TT.length],ao=o.ao||AO[(i*3+1)%AO.length];return n(o.k||(t[0].startsWith('bac')?'y':i%3?'g':'r'),o.toc===undefined?t[0]:o.toc,o.tm||t[1],o.da||DA[i%DA.length],ao,o.q||QU[i%QU.length],{v:VE[i%VE.length](ao),tn:i%2,sd:i+3,m:{mieng:['cuoiTo','cuoi','o','cuoi'][i%4],may:.3},the:['tha','chao','nanh','cung','moi','tha'][i%6],...o});};
// robot có khớp như người: mặt là màn hình
export const robo=(o={})=>()=>{const c={m:'#b9c6d2',v:'#46a7f0',mt:'#7df0ff',mieng:'cuoi',k:'t',ti:1,...o};const R=o.R||1;const mm={cuoi:`w .014,-.09,.17,.335,0,.13,.34,.09,.17,.335:${c.mt}*`,thang:`b .18,.025,.02@0,.15,.33:${c.mt}*`,o:`c .045,.02@0,.13,.325/90,0,0:${c.mt}*`,buon:`w .014,-.09,.12,.335,0,.16,.34,.09,.12,.335:${c.mt}*`,ngu:`w .012,-.05,.15,.335,0,.14,.34,.05,.15,.335:${c.mt}*`}[c.mieng];
 const mt=c.ngu?`w .014,.07,.30,.335,.13,.26,.34,.19,.30,.335:${c.mt}* mx`:c.cung?`w .016,.07,.27,.335,.13,.33,.34,.19,.27,.335:${c.mt}* mx`:c.mot?`c .11,.03@0,.22,.32/90,0,0:${c.mt}*;c .05,.035@0,.28,.325/90,0,0:#12202e`:`b .09,.14,.02,.02@.13,.24,.33:${c.mt}* mx`;
 const p=vaiDien({khung:KH[c.k],toc:null,da:c.m,ti:c.ti,seed:3,phuc:{ao:c.ao||c.m,quan:c.quan||mix(c.m,'#33425e',.35),dai:true,tayDai:true,dep:c.dep||c.v,
  dau:`b .60,.44,.05,.05@0,.07,.285:#16202c;${mt};${c.mot?'':mm};b .06,.16,.16@.36,.22,0:${c.v} mx;${c.dau??`c .015,.16@0,.57,0:sat;s .045@0,.71,0:${c.v}*`}`,than:`b .34,.24,.03@0,.20,.155:${mix(c.m,'#ffffff',.35)};${c.nguc??`s .03,1,.5@-.09,.28,.175:#ff5d5d*;s .03,1,.5@0,.28,.175:#ffd23e*;s .03,1,.5@.09,.28,.175:#7dffa0*`};d .27,.03@0,.0,0:sat;${c.than||''}`.replace(/;$/,''),hong:c.hong,khuyuT:`o .11,.05,.11,.03@0,-.20,0:${c.v}`,khuyuP:`o .11,.05,.11,.03@0,-.20,0:${c.v}`},mat:{matKieu:'cham',mieng:'khong',ma:false,mauMay:'rgba(0,0,0,0)'},cam2:c.cp,camT:c.ct,the:typeof c.the==='string'?THE[c.the]:c.the||THE.tha});return p;};
// mặt cho vật vô tri: hai mắt, miệng, má
export const mieng=(w,y,z,k=.5)=>`w ${(w*.11).toFixed(3)},${-w},${y},${z},0,${(y-w*k).toFixed(3)},${(z+.02).toFixed(3)},${w},${y},${z}:#5a1f1a`,matvat=(dx,y,z,r=.08,o={})=>`${mat2(dx,y,z,r,o)};${mieng(o.w||r*1.3,+(y-r*.9).toFixed(3),+(z+r*.35).toFixed(3),o.cong??.5)}${o.ma===false?'':`;s ${(r*.5).toFixed(3)},.6,.4@${(dx+r*1.1).toFixed(3)},${(y-r*.6).toFixed(3)},${z}:#ff9fa8 mx`}`;
export const vo=(s,o={})=>()=>{const g=dung(s);if(o.k)g.scale.setScalar(o.k);const G=nhom(g);return{g:G,J:o.J||{}};};
export const themMat=(ten,f)=>{MATKIEU[ten]=f;};
