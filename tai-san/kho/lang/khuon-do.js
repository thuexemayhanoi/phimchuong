// Khuôn dựng đồ vật Làng Chưởng: sổ, giấy, biển, cuộn, hòm, áo, chum…
import {THREE,dung,mat,vl,rng,mix,M,RB,ong,chuVua,cv,tex} from './khung.js';
import {vat} from '../boi-canh.js';
export {THREE,dung,mat,vl,rng,mix,M,RB,ong,chuVua,cv,tex,vat};
export const GI='#fff6df',DO='#c22a22',NAU='#4a2c1a';
export const lap=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(';');
export const f2=x=>(+x).toFixed(3);
export const G=(...L)=>{const g=new THREE.Group();L.flat(3).filter(Boolean).forEach(o=>g.add(typeof o==='string'?dung(o):o));return g;};
export const D=(s,x=0,y=0,z=0,ry=0,k=1,rx=0,rz=0)=>{const o=typeof s==='string'?dung(s):typeof s==='function'?s():s;const g=new THREE.Group();g.add(o);g.position.set(x,y,z);g.rotation.set(rx,ry,rz);g.scale.setScalar(k);return g;};
export const bi=t=>()=>vat(t).clone();
const lech=(n,sd=1)=>{const r=rng(sd*31+5);r();return Array.from({length:n},()=>r()-.5);};
// sổ/sách dựng nghiêng: w cao dày, màu bìa, chữ
export const so=(chu,m=DO,o={})=>{const{w=.36,h=.48,d=.07,m1='#ffe9a8',trang=3}=o;const L=lech(8,chu.length);return`b ${w},${h},.016@0,.03,${f2(d/2)}/-14,0,0,.006:${m}%;b ${w},${h},.016@0,.03,${f2(-d/2)}/-14,0,0,.006:${m}%;b ${f2(w-.03)},${f2(h-.03)},${f2(d-.012)}@.008,.045,0/-14,0,0,.004:${GI};b .018,${h},${f2(d+.02)}@${f2(-w/2)},.03,0/-14,0,0,.006:${mix(m,'#000000',.25)}%;p ${f2(w*.78)},${f2(h*.42)}@0,${f2(.03+h*.42)},${f2(d/2+.014-h*.0315)}/-14,0,0:"${chu}|${m1}|${m}";w .006,${f2(-w*.38)},${f2(h*.2)},${f2(d/2+.052)},${f2(-w*.38)},${f2(h*.9)},${f2(d/2-.045)}:${m1}`;};
// tờ giấy dựng, có dòng kẻ và dấu son
export const giay=(chu,o={})=>{const{w=.42,h=.56,m=GI,m1=DO,dau=1,dong=4,co=.30}=o;return`b ${w},${h},.012@0,.02,0,.004:${m};b ${f2(w*.7)},.03,.12@0,0,-.02,.008:gd;p ${f2(w*.86)},${f2(h*co)}@0,${f2(h*(.96-co))},.009:"${chu}|${m1}|${m}";${lap(dong,i=>`b ${f2(w*(.74-(i%2)*.16))},.013,.004@${f2(-(i%2)*w*.07)},${f2(h*(.96-co)-.05-i*h*.085)},.007:#8a6a4a`)}${dau?`;b .085,.085,.006@${f2(w*.28)},.06,.008/0,0,8,.01:${DO}`:''}`;};
// xấp giấy nằm
export const xap=(n,o={})=>{const{w=.42,d=.56,m=GI,h=.016,sd=2,x=.03}=o,L=lech(n*2,sd);return lap(n,i=>`b ${w},${h},${d}@${f2(L[i*2]*x)},${f2(i*h)},${f2(L[i*2+1]*x)}/0,${f2(L[i*2]*9)},0,.003:${Array.isArray(m)?m[i%m.length]:i%2?mix(m,'#c9a86a',.12):m}`);};
// biển cắm cọc
export const bien=(chu,o={})=>{const{w=.95,h=.55,m1=DO,m=GI,cao=.62,khung='gs',lech:l=0}=o;return`c .032,${f2(cao+h*.7)}@0,0,-.03:go;b ${w},${h},.05@0,${cao},0/0,0,${l},.03:${khung};b ${f2(w-.09)},${f2(h-.09)},.056@0,${f2(cao+.045)},0/0,0,${l},.02:${m};p ${f2(w*.84)},${f2(h*.72)}@0,${f2(cao+h*.14)},.031/0,0,${l}:"${chu}|${m1}|${m}";s .022@${f2(w*.44)},${f2(cao+h*.86)},.03:sat mx;c .10,.05@0,0,-.03:da`;};
// bảng lớn hai chân
export const bang=(chu,o={})=>{const{w=1.3,h=.85,m1='#ffe9a8',m='#33180a',cao=.55,khung='gs',mai=0}=o;return`b .07,${f2(cao+h+.10)},.07@${f2(w/2+.04)},0,0:gd mx;b .30,.05,.40@${f2(w/2+.04)},0,0:gd mx;b ${w},${h},.05@0,${cao},0,.02:${khung};b ${f2(w-.10)},${f2(h-.10)},.056@0,${f2(cao+.05)},0,.015:${m};p ${f2(w*.88)},${f2(h*.80)}@0,${f2(cao+h*.10)},.031:"${chu}|${m1}|${m}"${mai?`;x ${f2(w+.4)},-.28,0,0,.18,.28,0@0,${f2(cao+h+.08)},0/0,90,0:ngoi()`:''}`;};
// cuộn thư mở dọc
export const cuon=(chu,o={})=>{const{w=.55,h=.80,m1=NAU,m=GI,cao=.10}=o;return`c .035,${f2(w+.16)}@0,${f2(cao+h-(w+.16)/2)},0/0,0,90:gd;s .045@${f2(w/2+.09)},${f2(cao+h-.045)},0:vang mx;c .035,${f2(w+.16)}@0,${f2(cao-(w+.16)/2)},0/0,0,90:gd;s .045@${f2(w/2+.09)},${f2(cao-.045)},0:vang mx;b ${w},${h},.012@0,${cao},0,.004:${m};p ${f2(w*.88)},${f2(h*.42)}@0,${f2(cao+h*.50)},.009:"${chu}|${m1}|${m}";${lap(4,i=>`b ${f2(w*(.70-(i%2)*.2))},.014,.004@0,${f2(cao+h*(.42-i*.09))},.007:#8a6a4a`)};b .10,.10,.005@${f2(w*.30)},${f2(cao+.05)},.008,.01:${DO}`;};
// hòm có khe
export const hom=(chu,m='#a9713f',o={})=>{const{w=.56,h=.46,d=.42,m1='#ffe9a8',m2=DO}=o;return`b ${w},${h},${d}@0,0,0,.03:${m[0]==='#'?m+'&':m};b ${f2(w+.05)},.06,${f2(d+.05)}@0,${h},0,.02:gd;b ${f2(w*.44)},.012,.045@0,${f2(h+.055)},.02:#1c1010;b .05,.05,${f2(d+.02)}@${f2(w/2-.03)},.0,0:gd mx;p ${f2(w*.66)},${f2(h*.42)}@0,${f2(h*.32)},${f2(d/2+.004)}:"${chu}|${m1}|${m2}";t .035,.012@0,${f2(h*.82)},${f2(d/2+.012)}:vang`;};
// áo treo trên sào ngang
export const ao=(m,vien,chu,o={})=>{const{m1='#fff',tay=1,vat:v=.62,nen=m}=o;return`c .020,1.25@0,0,-.03:gd;c .10,.03@0,0,-.03:gd;c .018,.90@0,${f2(1.10-.45)},-.03/0,0,90:gd;b .56,${v},.16@0,${f2(1.12-v)},0,.05:${m}%;b .62,.10,.18@0,${f2(1.12-v)},0,.03:${vien}%;${tay?`b .19,.42,.15@.36,.72,0/0,0,26,.05:${m}% mx;b .20,.06,.16@.44,.70,0/0,0,26,.02:${vien}% mx;`:''}x .02,-.10,0,.0,-.24,.10,0@0,1.11,.085:${vien}%;b .07,${f2(v-.04)},.02@0,${f2(1.12-v+.02)},.085/0,0,0,.006:${vien}%${chu?`;p .36,.24@0,${f2(1.12-v*.72)},.098:"${chu}|${m1}|${nen}"`:''}`;};
export const chum=(m='gom',h=.62,R=.30,o='')=>`l 0,0,${f2(R*.66)},0,${f2(R*.72)},.03,${f2(R*.95)},${f2(h*.35)},${R},${f2(h*.58)},${f2(R*.86)},${f2(h*.82)},${f2(R*.62)},${f2(h*.94)},${f2(R*.70)},${h},${f2(R*.58)},${h},${f2(R*.52)},${f2(h*.93)},0,${f2(h*.90)}@0,0,0:${m};d ${f2(R*.99)},.012@0,${f2(h*.56)},0:${mix('#a8552f','#33180a',.4)}${o?';'+o:''}`;
export const tien=(x=0,y=0,z=0,r=.07)=>`c ${r},.022@${x},${y},${z}:vang;b ${f2(r*.5)},.024,${f2(r*.5)}@${x},${y},${z},.003:#8a5a10`;
export const lua=(x,y,z,k=1)=>`k ${f2(.06*k)},${f2(.20*k)},7@${x},${y},${z}:#ff7a1f*;k ${f2(.035*k)},${f2(.13*k)},7@${x},${f2(y+.01)},${f2(z+.02*k)}:#ffe27a*`;
export const khoiT=(x,y,z,k=1)=>`w ${f2(.016*k)},${x},${y},${z},${f2(x+.05*k)},${f2(y+.12*k)},${z},${f2(x-.04*k)},${f2(y+.26*k)},${z},${f2(x+.03*k)},${f2(y+.40*k)},${z}:#ffffff^`;
export const matCuoi=(x,y,z,r=.05,m='#1c1416')=>`s ${r},1.2,.5@${f2(x-r*1.5)},${y},${z}:#fff;s ${r},1.2,.5@${f2(x+r*1.5)},${y},${z}:#fff;s ${f2(r*.6)},1.2,.5@${f2(x-r*1.4)},${f2(y+r*.4)},${f2(z+r*.3)}:${m};s ${f2(r*.6)},1.2,.5@${f2(x+r*1.4)},${f2(y+r*.4)},${f2(z+r*.3)}:${m}`;
export const cay=(l,m='tre()',r=.03)=>`c ${r},${l}@0,0,0:${m}`;
export const ngang=(l,y,m='tre()',r=.03,z=0,x=0)=>`c ${r},${l}@${x},${f2(y-l/2)},${z}/0,0,90:${m}`;
