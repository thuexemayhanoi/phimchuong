// Miệng động: mặt gốc của kho vẽ không miệng, xưởng vẽ miệng theo khẩu hình [mở, bè, tròn, khép môi, chạm răng] từng khung.
import {THREE,kep,tron} from './nen.js';
import {MATLC} from '../../tai-san/kho/lang/khung.js';
const C=512,MY=822,DO='#6b1518',VIEN='#4a1a14';
// nụ cười theo nét mặt: dương là khóe miệng nhếch lên
export const CUOI={cuoi:.75,toe:1,hoe:1,vang:1,lech:.5,het:.1,o:0,thang:0,meo:-.35,mim:-.7,khong:0};
export function veMieng(x,k,cuoi=0){const[mo,be,tr,khep,rang]=k,rong=tron(96,150,kep(be))*(1-.50*kep(tr))*(1-.12*mo),cao=kep(mo*(1-.9*khep),0,1.15)*150,ne=-26*cuoi;
 x.lineCap='round';x.lineJoin='round';x.strokeStyle=VIEN;const L=C-rong,R=C+rong,y0=MY+ne*.55;
 if(cao<15){x.lineWidth=21;x.beginPath();x.moveTo(L*.5+C*.5-rong*.18,y0);x.quadraticCurveTo(C,MY-ne*1.9+4,R*.5+C*.5+rong*.18,y0);x.stroke();if(rang>.5){x.fillStyle='#fffdf4';x.beginPath();x.roundRect(C-rong*.42,MY-10,rong*.84,20,8);x.fill();x.lineWidth=9;x.stroke();}return;}
 const tren=MY-cao*.34+ne*.15,duoi=MY+cao*.80-ne*.1,b=1.30-.25*kep(be);
 const mieng=()=>{x.beginPath();x.moveTo(L,y0);x.bezierCurveTo(L+rong*.45,tren*b-MY*(b-1),R-rong*.45,tren*b-MY*(b-1),R,y0);x.bezierCurveTo(R-rong*.12,duoi,L+rong*.12,duoi,L,y0);x.closePath();};
 x.save();mieng();x.fillStyle=DO;x.fill();x.clip();if(mo>.14&&tr<.72){x.fillStyle='#fffdf4';x.fillRect(L,tren-60,rong*2,60+cao*.17+8);}if(cao>52){x.fillStyle='#ef6d66';x.beginPath();x.ellipse(C,MY+cao*.70,rong*.60,cao*.30,0,0,7);x.fill();}x.restore();
 x.lineWidth=15;mieng();x.stroke();}
// mặt của một diễn viên: giữ bộ nhớ các nét mặt không miệng, mỗi khung chép ra rồi vẽ miệng
export class Mat{constructor(p){this.p=p;this.nho=new Map();this.cv=document.createElement('canvas');this.cv.width=this.cv.height=768;this.x=this.cv.getContext('2d');this.tx=new THREE.CanvasTexture(this.cv);this.tx.colorSpace=THREE.SRGBColorSpace;this.tx.anisotropy=4;this.goc=p.J?.matLC?.material.map;this.cu='';}
 dat(e,k){const p=this.p;if(!p.J?.matLC)return;const ma=JSON.stringify(e)+(k?'|'+k.map(v=>v.toFixed(2)):'');if(ma===this.cu)return;this.cu=ma;if(!k){p.doiMat(e);return;}
  const g=JSON.stringify(e);let b=this.nho.get(g);if(!b){b=MATLC({mi:p.lc.miMau||'#c98a5c',...p.lc.mat,...e,mieng:'khong'});this.nho.set(g,b);}
  const x=this.x;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,768,768);x.drawImage(b,0,0,768,768);x.setTransform(.75,0,0,.75,0,0);veMieng(x,k,CUOI[e.mieng??p.lc.mat?.mieng??'cuoi']??0);this.tx.needsUpdate=true;p.J.matLC.material.map=this.tx;p.J.matLC.material.needsUpdate=true;}}
// khẩu hình tại giây t từ bảng khóa K=[[t,mở,bè,tròn,khép,răng]...]
export const khauTai=(K,t)=>{if(!K?.length||t<K[0][0]-.06||t>K[K.length-1][0]+.05)return null;let a=0,b=K.length-1;if(t<=K[0][0])return K[0].slice(1);while(b-a>1){const m=(a+b)>>1;if(K[m][0]<=t)a=m;else b=m;}const q=K[a],r=K[b],u=kep((t-q[0])/max1(r[0]-q[0]));const s=u*u*(3-2*u);return q.slice(1).map((v,i)=>tron(v,r[i+1],s));};
const max1=x=>x>1e-4?x:1e-4;
