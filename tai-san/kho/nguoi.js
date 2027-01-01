import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {cv,tex,mat,mix,rng} from './vatlieu.js';
const RB=(w,h,d,r=.05,s=5)=>new RoundedBoxGeometry(w,h,d,s,Math.min(r,w/2-.001,h/2-.001,d/2-.001));
const M=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o;};
export {RB,M};
// lọn tóc: khối thuôn, uốn cong
export function lon(len,w,d,bend=.4,twist=0,tip=.12,side=0){const n=7,g=new THREE.BoxGeometry(w,len,d,2,n,2);g.translate(0,len/2,0);const p=g.attributes.position;for(let i=0;i<p.count;i++){const t=Math.max(0,Math.min(1,p.getY(i)/len));const k=((1-t**1.7)*(1-tip)+tip)*(t<.18?.72+.28*Math.sqrt(t/.18):1);let x=p.getX(i)*k,z=p.getZ(i)*k;const c=Math.cos(twist*t),s=Math.sin(twist*t);[x,z]=[x*c-z*s,x*s+z*c];p.setXYZ(i,x+side*t*t*len,p.getY(i)*(1-.12*Math.abs(bend)*t),z+bend*t*t*len);}g.computeVertexNormals();return g.toNonIndexed().computeVertexNormals(),g;}
// mặt vẽ: mắt vuông bo tròn, nét riêng của kênh
export function veMat(o={}){const e={mat:1,nhin:[0,0],may:0,mayNghieng:0,mieng:'cuoiTo',ma:true,mau:'#5a3216',kinh:false,ria:null,mi:false,...o};
 return cv(1024,1024,(x,W,H)=>{const rr=(X,Y,w,h,r)=>{x.beginPath();x.roundRect(X,Y,w,h,r);};
 const cy=500,dx=205,ew=212,eh=258;
 for(const s of[-1,1]){const X=W/2+s*dx;
  if(e.ma){x.fillStyle='rgba(238,96,80,.34)';rr(X+s*70-62,680,124,66,30);x.fill();}
  const o2=typeof e.mat==='number'?e.mat:e.mat[s<0?0:1];
  if(e.matKieu)MATKIEU[e.matKieu](x,X,cy,s,e);
  else if(o2<.12){x.strokeStyle='#2b1710';x.lineWidth=24;x.lineCap='round';x.beginPath();if(e.vui){x.moveTo(X-84,cy+44);x.quadraticCurveTo(X,cy-74,X+84,cy+44);}else{x.moveTo(X-86,cy+18);x.quadraticCurveTo(X,cy+92,X+86,cy+18);}x.stroke();}
  else{const h=eh*o2;x.save();rr(X-ew/2,cy-h/2,ew,h,Math.min(88,h/2));x.fillStyle='#fffdf8';x.fill();x.clip();
   const ix=X+e.nhin[0]*34,iy=cy+e.nhin[1]*34+8;const g=x.createLinearGradient(0,iy-90,0,iy+96);g.addColorStop(0,'#1d0e08');g.addColorStop(.55,e.mau);g.addColorStop(1,mix(e.mau,'#ffb45e',.55));x.fillStyle=g;rr(ix-74,iy-94,148,188,62);x.fill();x.fillStyle='#120806';rr(ix-38,iy-54,76,104,34);x.fill();
   x.fillStyle='#fff';rr(ix-52,iy-74,54,60,18);x.fill();x.globalAlpha=.75;rr(ix+22,iy+34,28,28,9);x.fill();x.globalAlpha=1;
   x.fillStyle='rgba(60,30,20,.20)';x.fillRect(X-ew/2,cy-h/2,ew,30);x.restore();
   x.strokeStyle='#2b1710';x.lineWidth=20;x.lineCap='round';x.beginPath();x.moveTo(X-ew/2+6,cy-h/2+52);x.quadraticCurveTo(X-ew/2+14,cy-h/2-4,X-20,cy-h/2-2);x.lineTo(X+20,cy-h/2-2);x.quadraticCurveTo(X+ew/2-14,cy-h/2-4,X+ew/2-6,cy-h/2+52);x.stroke();
   if(e.mi){x.lineWidth=15;for(const k of[0,1]){x.beginPath();x.moveTo(X+s*(ew/2-14),cy-h/2+20+k*34);x.lineTo(X+s*(ew/2+26),cy-h/2-8+k*30);x.stroke();}}}
  x.save();x.translate(X+s*4,cy-eh/2-66-e.may*42);x.rotate(s*(e.mayNghieng-.06));x.fillStyle=e.mauMay||'#1c1210';rr(-88,-23,176,46,20);x.fill();x.restore();
  if(e.kinh){x.strokeStyle='#23252b';x.lineWidth=22;rr(X-ew/2-32,cy-eh/2-22,ew+64,eh+44,62);x.stroke();x.fillStyle='rgba(190,225,255,.16)';x.fill();}}
 if(e.kinh){x.strokeStyle='#23252b';x.lineWidth=22;x.beginPath();x.moveTo(W/2-72,cy-10);x.lineTo(W/2+72,cy-10);x.stroke();}
 x.fillStyle='rgba(150,70,40,.38)';rr(W/2-26,648,52,26,13);x.fill();
 const my=790;x.lineCap='round';x.lineJoin='round';
 if(MIENG[e.mieng])MIENG[e.mieng](x,W/2,my);
 else if(e.mieng==='cuoiTo'){x.save();x.beginPath();x.moveTo(W/2-150,my-46);x.quadraticCurveTo(W/2,my-22,W/2+150,my-46);x.quadraticCurveTo(W/2+132,my+112,W/2,my+116);x.quadraticCurveTo(W/2-132,my+112,W/2-150,my-46);x.closePath();x.fillStyle='#6b1a1c';x.fill();x.clip();x.fillStyle='#fffdf6';x.beginPath();x.roundRect(W/2-134,my-60,126,62,12);x.fill();x.beginPath();x.roundRect(W/2+10,my-60,124,62,12);x.fill();x.fillStyle='#f0706c';x.beginPath();x.ellipse(W/2,my+112,92,56,0,0,7);x.fill();x.restore();x.strokeStyle='#3a1512';x.lineWidth=16;x.beginPath();x.moveTo(W/2-164,my-54);x.quadraticCurveTo(W/2,my-24,W/2+164,my-54);x.stroke();}
 else if(e.mieng==='cuoi'){x.strokeStyle='#4a1d16';x.lineWidth=22;x.beginPath();x.moveTo(W/2-104,my-20);x.quadraticCurveTo(W/2,my+70,W/2+104,my-20);x.stroke();}
 else if(e.mieng==='o'){x.fillStyle='#6b1a1c';rr(W/2-52,my-40,104,124,50);x.fill();x.fillStyle='#f0706c';x.beginPath();x.ellipse(W/2,my+62,36,20,0,0,7);x.fill();x.strokeStyle='#3a1512';x.lineWidth=14;rr(W/2-52,my-40,104,124,50);x.stroke();}
 else if(e.mieng==='ngu'){x.fillStyle='#6b1a1c';rr(W/2-34,my-6,68,54,27);x.fill();}
 else if(e.mieng==='thoi'){x.strokeStyle='#4a1d16';x.lineWidth=20;x.beginPath();x.ellipse(W/2,my+20,34,30,0,0,7);x.stroke();}
 else {x.strokeStyle='#4a1d16';x.lineWidth=20;x.beginPath();x.moveTo(W/2-70,my+10);x.lineTo(W/2+70,my+10);x.stroke();}
 if(e.ria){x.fillStyle=e.ria;x.beginPath();x.moveTo(W/2,my-76);x.quadraticCurveTo(W/2+90,my-120,W/2+190,my-20);x.quadraticCurveTo(W/2+80,my-30,W/2,my-34);x.quadraticCurveTo(W/2-80,my-30,W/2-190,my-20);x.quadraticCurveTo(W/2-90,my-120,W/2,my-76);x.fill();}
 for(const k of[].concat(e.them||[]))THEM[k](x,W,H);
});}
// kiểu mắt, miệng, nét thêm
const net=(x,m,w)=>{x.strokeStyle=m;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();};
export const MATKIEU={
 tim:(x,X,cy)=>{x.fillStyle='#ff3f6e';x.beginPath();x.moveTo(X,cy+110);x.bezierCurveTo(X-190,cy-30,X-90,cy-150,X,cy-50);x.bezierCurveTo(X+90,cy-150,X+190,cy-30,X,cy+110);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.ellipse(X-46,cy-46,20,28,.5,0,7);x.fill();},
 xoan:(x,X,cy)=>{x.fillStyle='#fffdf8';x.beginPath();x.arc(X,cy,112,0,7);x.fill();net(x,'#2b1710',17);for(let i=0;i<70;i++){const a=i*.27,r=6+i*1.42;x.lineTo(X+Math.cos(a)*r,cy+Math.sin(a)*r);}x.stroke();},
 nhan:(x,X,cy,s)=>{net(x,'#2b1710',26);x.moveTo(X-s*80,cy-66);x.lineTo(X+s*-0+s*-70+s*140,cy);x.lineTo(X-s*80,cy+66);x.stroke();},
 cung:(x,X,cy)=>{net(x,'#2b1710',26);x.moveTo(X-86,cy+40);x.quadraticCurveTo(X,cy-80,X+86,cy+40);x.stroke();},
 cham:(x,X,cy)=>{x.fillStyle='#2b1710';x.beginPath();x.ellipse(X,cy+6,44,62,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(X-14,cy-18,15,0,7);x.fill();},
 nut:(x,X,cy)=>{x.fillStyle='#2f3440';x.beginPath();x.arc(X,cy,92,0,7);x.fill();net(x,'#565d6e',12);x.arc(X,cy,72,0,7);x.stroke();x.fillStyle='#e8e2d0';for(const[a,b]of[[-24,-24],[24,-24],[-24,24],[24,24]]){x.beginPath();x.arc(X+a,cy+b,11,0,7);x.fill();}net(x,'#e8e2d0',8);x.moveTo(X-24,cy-24);x.lineTo(X+24,cy+24);x.moveTo(X+24,cy-24);x.lineTo(X-24,cy+24);x.stroke();},
 sang:(x,X,cy)=>{x.fillStyle='#fff';x.beginPath();x.ellipse(X,cy,70,96,0,0,7);x.fill();},
};
export const MIENG={
 khong:()=>{},
 buon:(x,X,y)=>{net(x,'#4a1d16',22);x.moveTo(X-92,y+54);x.quadraticCurveTo(X,y-34,X+92,y+54);x.stroke();},
 nghien:(x,X,y)=>{x.fillStyle='#fffdf6';x.beginPath();x.roundRect(X-118,y-34,236,86,26);x.fill();net(x,'#3a1512',15);x.roundRect(X-118,y-34,236,86,26);x.moveTo(X-118,y+9);x.lineTo(X+118,y+9);for(let i=-2;i<3;i++){x.moveTo(X+i*44,y-34);x.lineTo(X+i*44,y+52);}x.stroke();},
 rang:(x,X,y)=>{net(x,'#4a1d16',20);x.moveTo(X-110,y+20);for(let i=1;i<9;i++)x.lineTo(X-110+i*27.5,y+20+(i%2?-24:16));x.stroke();},
 xeo:(x,X,y)=>{net(x,'#4a1d16',22);x.moveTo(X-80,y+26);x.quadraticCurveTo(X+30,y+52,X+124,y-44);x.stroke();net(x,'#4a1d16',14);x.moveTo(X+104,y-66);x.quadraticCurveTo(X+146,y-56,X+142,y-22);x.stroke();},
 gao:(x,X,y)=>{x.save();x.beginPath();x.roundRect(X-130,y-66,260,190,[50,50,96,96]);x.fillStyle='#6b1a1c';x.fill();x.clip();x.fillStyle='#fffdf6';x.fillRect(X-120,y-70,240,40);x.fillStyle='#f0706c';x.beginPath();x.ellipse(X,y+128,92,62,0,0,7);x.fill();x.restore();net(x,'#3a1512',15);x.roundRect(X-130,y-66,260,190,[50,50,96,96]);x.stroke();},
 ngap:(x,X,y)=>{x.save();x.beginPath();x.ellipse(X,y+24,92,116,0,0,7);x.fillStyle='#6b1a1c';x.fill();x.clip();x.fillStyle='#fffdf6';x.fillRect(X-60,y-96,120,38);x.fillStyle='#f0706c';x.beginPath();x.ellipse(X,y+122,74,50,0,0,7);x.fill();x.restore();net(x,'#3a1512',15);x.ellipse(X,y+24,92,116,0,0,7);x.stroke();},
 run:(x,X,y)=>{net(x,'#4a1d16',18);for(let i=0;i<=40;i++)x.lineTo(X-100+i*5,y+20+Math.sin(i*.95)*13);x.stroke();},
 meo:(x,X,y)=>{net(x,'#4a1d16',20);x.moveTo(X-76,y-10);x.quadraticCurveTo(X-38,y+52,X,y-4);x.quadraticCurveTo(X+38,y+52,X+76,y-10);x.stroke();},
 khau:(x,X,y)=>{net(x,'#8a3a4a',14);x.moveTo(X-90,y+4);x.quadraticCurveTo(X,y+50,X+90,y+4);for(let i=-3;i<4;i++){x.moveTo(X+i*26,y+2+(9-i*i)*3);x.lineTo(X+i*26,y+30+(9-i*i)*3);}x.stroke();},
 long:(x,X,y)=>{x.fillStyle='#8f2a24';x.beginPath();x.roundRect(X-40,y-14,80,34,14);x.fill();},
};
export const THEM={
 nuocMat:(x,W)=>{for(const s of[-1,1]){const g=x.createLinearGradient(0,600,0,960);g.addColorStop(0,'rgba(120,205,255,.95)');g.addColorStop(1,'rgba(180,230,255,.55)');x.fillStyle=g;x.beginPath();x.roundRect(W/2+s*205-34,612,68,350,30);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.fillRect(W/2+s*205-16,640,12,280);}},
 moHoi:(x,W)=>{for(const[a,b,k]of[[W*.86,330,1],[W*.93,470,.7],[W*.10,360,.8]]){x.fillStyle='rgba(110,200,250,.92)';x.beginPath();x.moveTo(a,b-62*k);x.bezierCurveTo(a+52*k,b,a+34*k,b+42*k,a,b+42*k);x.bezierCurveTo(a-34*k,b+42*k,a-52*k,b,a,b-62*k);x.fill();}},
 doMat:(x,W)=>{for(const s of[-1,1]){const g=x.createRadialGradient(W/2+s*285,700,10,W/2+s*285,700,130);g.addColorStop(0,'rgba(255,70,70,.70)');g.addColorStop(1,'rgba(255,70,70,0)');x.fillStyle=g;x.fillRect(W/2+s*285-140,560,280,280);net(x,'rgba(200,40,40,.6)',9);for(let i=-1;i<2;i++){x.moveTo(W/2+s*285+i*34-14,730);x.lineTo(W/2+s*285+i*34+14,672);}x.stroke();}},
 ganGian:(x,W)=>{net(x,'#d9302a',18);const a=W*.80,b=250;x.moveTo(a-50,b-18);x.quadraticCurveTo(a-12,b-12,a-14,b-54);x.moveTo(a+14,b-54);x.quadraticCurveTo(a+12,b-12,a+50,b-18);x.moveTo(a+50,b+16);x.quadraticCurveTo(a+12,b+12,a+14,b+52);x.moveTo(a-14,b+52);x.quadraticCurveTo(a-12,b+12,a-50,b+16);x.stroke();},
 xanhMat:(x,W)=>{const g=x.createLinearGradient(0,60,0,440);g.addColorStop(0,'rgba(70,110,190,.72)');g.addColorStop(1,'rgba(70,110,190,0)');x.fillStyle=g;x.fillRect(0,0,W,440);net(x,'rgba(40,60,130,.55)',10);for(let i=0;i<7;i++){x.moveTo(W*.24+i*W*.085,170);x.lineTo(W*.24+i*W*.085,270+(i%3)*26);}x.stroke();},
 nhan:(x,W)=>{net(x,'rgba(120,62,38,.5)',11);for(const s of[-1,1]){x.moveTo(W/2+s*330,520);x.lineTo(W/2+s*386,496);x.moveTo(W/2+s*330,556);x.lineTo(W/2+s*390,560);x.moveTo(W/2+s*150,690);x.quadraticCurveTo(W/2+s*212,760,W/2+s*200,850);}x.moveTo(W/2-120,238);x.quadraticCurveTo(W/2,214,W/2+120,238);x.moveTo(W/2-90,278);x.quadraticCurveTo(W/2,258,W/2+90,278);x.stroke();},
 tanNhang:(x,W)=>{x.fillStyle='rgba(150,80,45,.6)';for(const s of[-1,1])for(const[a,b]of[[60,660],[100,690],[140,658],[84,716],[126,722]]){x.beginPath();x.arc(W/2+s*(a+70),b,10,0,7);x.fill();}},
 rauQuai:(x,W,H)=>{x.fillStyle='rgba(50,34,28,.32)';x.beginPath();x.moveTo(W*.10,H*.62);x.quadraticCurveTo(W*.16,H*.98,W/2,H*.99);x.quadraticCurveTo(W*.84,H*.98,W*.90,H*.62);x.quadraticCurveTo(W*.80,H*.70,W/2,H*.70);x.quadraticCurveTo(W*.20,H*.70,W*.10,H*.62);x.fill();},
 rangSun:(x,W)=>{x.fillStyle='#6b1a1c';x.fillRect(W/2+14,728,58,60);},
 sonMoi:(x,W)=>{net(x,'#d42f55',20);x.moveTo(W/2-150,742);x.quadraticCurveTo(W/2-60,716,W/2,748);x.quadraticCurveTo(W/2+60,716,W/2+150,742);x.stroke();},
 bangMat:(x,W)=>{x.fillStyle='#25262b';x.beginPath();x.ellipse(W/2-205,500,150,160,0,0,7);x.fill();x.fillRect(0,330,W,40);},
 quang:(x,W)=>{for(const s of[-1,1]){x.fillStyle='rgba(90,60,110,.34)';x.beginPath();x.ellipse(W/2+s*205,650,120,42,0,0,7);x.fill();}},
};
export const BIEUCAM={
 'bình thường':{mieng:'cuoi'},'cười mỉm':{mieng:'cuoi',matKieu:'cung',may:.3},'cười to':{mieng:'cuoiTo',may:.6},'ngạc nhiên':{mieng:'o',may:1.1,nhin:[0,-.2],mat:1.08},
 'buồn ngủ':{mat:.38,mieng:'long',may:-.2,mayNghieng:.12},'ngáp':{mat:.05,vui:true,mieng:'ngap',may:.7,them:['nuocMat0']},'sợ':{mieng:'run',may:.9,mayNghieng:.34,mat:1.05,nhin:[.1,0],them:['xanhMat','moHoi']},
 'khóc':{mat:.05,mieng:'gao',mayNghieng:.42,them:['nuocMat']},'giận':{mieng:'nghien',mayNghieng:-.46,may:-.7,mat:.8,them:['ganGian']},'ngượng':{mieng:'meo',nhin:[.7,.4],mayNghieng:.22,may:.3,them:['doMat']},
 'tự hào':{matKieu:'cung',mieng:'cuoiTo',mayNghieng:-.16,may:.9},'nghi ngờ':{mat:[.42,.9],mieng:'thang',nhin:[-.7,0],mayNghieng:-.22,may:.1},'đau':{matKieu:'nhan',mieng:'rang',mayNghieng:.3,them:['moHoi']},
 'say mê':{matKieu:'tim',mieng:'cuoiTo',may:.8,them:['doMat']},'cười gian':{mieng:'xeo',mayNghieng:-.4,may:-.4,mat:.6,nhin:[.7,0]},'ngất':{matKieu:'xoan',mieng:'o',mayNghieng:.2,them:['xanhMat']},
};
THEM.nuocMat0=(x,W)=>{for(const s of[-1,1]){x.fillStyle='rgba(110,200,250,.95)';x.beginPath();x.ellipse(W/2+s*318,590,22,34,0,0,7);x.fill();}};
export const vai=(mau,ve,sd=5)=>cv(512,512,(x,W,H)=>{x.fillStyle=mau;x.fillRect(0,0,W,H);const r=rng(sd);x.globalAlpha=.10;for(let i=0;i<W;i+=4){x.fillStyle=i%8?'#000':'#fff';x.fillRect(i,0,1,H);x.fillRect(0,i,W,1);}x.globalAlpha=1;
 for(let i=0;i<7;i++){const X=r()*W,Y=H*(.35+r()*.6);const g=x.createLinearGradient(X,Y,X+40,Y+24);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.16)');g.addColorStop(1,'rgba(255,255,255,.10)');x.strokeStyle=g;x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(X-60,Y-26);x.quadraticCurveTo(X,Y+16,X+80,Y-10);x.stroke();}
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(0,0,0,.16)');x.fillStyle=g;x.fillRect(0,0,W,H);ve&&ve(x,W,H);});
export function nguoi(o={}){const c={da:'#efae7c',ao:'#f5ae1b',quan:'#4d6b3a',tocMau:'#17131a',toc:'bi',mat:{},dai:false,vay:false,ti:1,...o};
 const g=new THREE.Group();const J={};const da=mat({color:c.da,roughness:.62});const N=(n,p,x,y,z)=>{const q=new THREE.Group();q.position.set(x,y,z);p.add(q);J[n]=q;return q;};
 const hong=N('hong',g,0,.50,0);
 // thân
 const aoM=mat({map:tex(vai(c.ao,null,5)),roughness:.86}),aoT=mat({map:tex(vai(c.ao,c.veAo,6)),roughness:.86});
 const than=N('than',hong,0,0,0);than.add(M(RB(.50,.50,.30,.07),[aoM,aoM,aoM,aoM,aoT,aoM],0,.25,0));
 if(c.vay){const v=M(new THREE.CylinderGeometry(.27,.42,.34,4,1),mat({map:tex(vai(c.ao,null,9)),roughness:.86}),0,.02,0);v.rotation.y=Math.PI/4;v.scale.z=.78;than.add(v);}
 // chân
 const qM=mat({map:tex(vai(c.quan,null,11)),roughness:.9});
 for(const s of[-1,1]){const k=s<0?'P':'T';const h=N('chan'+k,hong,s*.125,.0,0);h.add(M(RB(.225,.27,.27,.05),c.vay?da:qM,0,-.10,0));const go=N('goi'+k,h,0,-.22,0);go.add(M(RB(.185,.24,.21,.05),c.dai?qM:da,0,-.10,0));
  if(c.bang&&s>0){const b=M(RB(.12,.055,.02,.01),mat({color:'#ffe2b8',roughness:.9}),0,.0-.03,.108);b.rotation.z=.35;go.add(b);const b2=b.clone();b2.rotation.z=-.5;go.add(b2);}
  const d=new THREE.Group();d.position.set(0,-.235,.03);go.add(d);const dep=c.dep||'#f7f5ee';const dm=mat({color:dep,roughness:.55});
  d.add(M(RB(.235,.06,.36,.028),dm,0,-.02,.02));d.add(M(RB(.20,.07,.26,.03),da,0,.03,0));
  if(c.toong!==false){const lo=tex(cv(256,256,(x)=>{x.fillStyle=dep;x.fillRect(0,0,256,256);x.fillStyle='#b9b2a2';for(let j=0;j<7;j++)for(let i=0;i<8;i++){x.beginPath();x.roundRect(i*34+(j%2)*17-4,j*38+6,20,22,8);x.fill();}}));d.add(M(RB(.245,.095,.17,.04),mat({map:lo,roughness:.55}),0,.05,.075));}
  else d.add(M(RB(.235,.12,.32,.045),dm,0,.03,.02));}
 // tay
 for(const s of[-1,1]){const k=s<0?'P':'T';const v=N('vai'+k,than,s*.325,.43,0);v.add(M(RB(.185,.25,.215,.06),aoM,0,-.09,0));const kh=N('khuyu'+k,v,0,-.20,0);kh.add(M(RB(.155,.22,.175,.05),c.tayDai?aoM:da,0,-.09,0));const b=N('ban'+k,kh,0,-.215,0);b.add(M(RB(.175,.15,.195,.06),da,0,-.045,0));const ng=M(RB(.06,.10,.075,.025),da,-s*.095,-.03,.055);ng.rotation.z=-s*.5;b.add(ng);}
 // đầu
 const co=N('co',than,0,.50,0);co.add(M(RB(.2,.08,.18,.03),da,0,.01,0));const dau=N('dau',co,0,.03,0);const HW=.66,HH=.58,HD=.56;
 const hg=RB(HW,HH,HD,.135,8);dau.add(M(hg,da,0,HH/2,0));
 const fg=hg.clone().toNonIndexed?hg.index?hg.toNonIndexed():hg.clone():hg.clone();{const p=fg.attributes.position,n=fg.attributes.normal;const P=[],Q=[],U=[];for(let i=0;i<p.count;i+=3){if(n.getZ(i)>.12&&n.getZ(i+1)>.12&&n.getZ(i+2)>.12)for(let k=0;k<3;k++){const a=i+k;P.push(p.getX(a)*1.003,p.getY(a)*1.003,p.getZ(a)*1.004);Q.push(n.getX(a),n.getY(a),n.getZ(a));U.push(p.getX(a)/HW+.5,p.getY(a)/HH+.5);}}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(Q,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));const t=tex(veMat(c.mat));const f=new THREE.Mesh(q,new THREE.MeshPhysicalMaterial({map:t,transparent:true,roughness:.8,specularIntensity:.15,envMapIntensity:.25,polygonOffset:true,polygonOffsetFactor:-2}));f.position.y=HH/2;f.receiveShadow=true;dau.add(f);J.matVe=f;}
 for(const s of[-1,1])dau.add(M(RB(.07,.14,.11,.03),da,s*(HW/2+.018),HH*.46,.0));
 // tóc
 const tm=new THREE.MeshPhysicalMaterial({color:c.tocMau,roughness:.62,specularIntensity:.55,envMapIntensity:.5});const T=new THREE.Group();dau.add(T);const r=rng(c.seed||7);
 const V=(x,y,z)=>new THREE.Vector3(x,y,z);
 const L=(len,w,d,bend,p,dir,wx,sd=0,tip=.12)=>{const Y=dir.clone().normalize();const X=wx.clone().sub(Y.clone().multiplyScalar(wx.dot(Y))).normalize();const Z=X.clone().cross(Y);const m=M(lon(len,w,d,bend,0,tip,sd),tm,p.x,p.y,p.z);m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z));T.add(m);return m;};
 const chom=(top=.17,k=1.075)=>{T.add(M(RB(HW*k,.20+top,HD*k,.15,8),tm,0,HH-.13+(.20+top)/2-.02,-.012));T.add(M(RB(HW*(k-.005),HH*.72,HD*.5,.13,6),tm,0,HH*.55,-HD*.30));};
 const mai=(n,len,vary,span=.62)=>{for(let i=0;i<n;i++){const u=n>1?(i/(n-1)*2-1):0;L(len*(1-.18*Math.abs(u))+vary[i%vary.length],span*HW/n*2.15,.16,.40,V(u*span*HW*.70,HH+.075,HD*.385),V(u*.20+(i%2?.10:-.07),-.80,.60),V(1,0,0),(i%2?.10:-.08));}};
 const hai=(len,n=3)=>{for(const q of[-1,1])for(let i=0;i<n;i++)L(len*(1-.12*i),.21,.14,.42,V(q*(HW/2-.10),HH+.05,.13-i*.155),V(q*.62,-.78,i===0?.10:-.04),V(0,0,-q),0,.2);};
 const la=(q,k=1)=>{const g=new THREE.SphereGeometry(1,28,24),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),t=(y+1)/2;const w=.105*(1-.55*t*t);p.setXYZ(i,q*(p.getX(i)*w+.17*t*t+.02),t*.30,p.getZ(i)*.040-.03*t*t);}if(q<0){const ix=g.index.array;for(let i=0;i<ix.length;i+=3){const z=ix[i];ix[i]=ix[i+1];ix[i+1]=z;}}g.computeVertexNormals();const m=M(g,tm,0,HH+.26,-.02);m.scale.setScalar(k);m.rotation.z=q*-.30;m.userData.la=true;T.add(m);};
 if(c.toc==='bi'){chom();mai(6,.27,[.01,.06,-.02,.045]);hai(.36);
  for(let i=0;i<9;i++){const a2=i/9*6.283+.3;L(.17+r()*.05,.17,.13,.35,V(Math.cos(a2)*.15,HH+.13,Math.sin(a2)*.12-.02),V(Math.cos(a2)*1.1,.75,Math.sin(a2)*1.0),V(-Math.sin(a2),0,Math.cos(a2)));}
  L(.17,.05,.05,.05,V(0,HH+.13,-.02),V(0,1,0),V(1,0,0),0,.7);la(1,1.08);la(-1,.84);}
 else if(c.toc==='bui'){chom(.14);mai(6,.20,[0,.03]);hai(.42);for(const q of[-1,1]){const b2=M(new THREE.SphereGeometry(.17,28,20),tm,q*.34,HH+.15,-.04);T.add(b2);const n=M(new THREE.TorusGeometry(.10,.035,12,28),mat({color:c.no||'#ffd23e',roughness:.5}),q*.255,HH+.075,-.03);n.quaternion.setFromUnitVectors(V(0,0,1),V(q*.7,.7,0).normalize());T.add(n);}}
 else if(c.toc==='ngan'){chom(.15);for(let i=0;i<8;i++){const u=(i-3.5)/3.5;L(.21+r()*.05,.15,.12,-.3,V(u*.25,HH+.07,HD*.34),V(u*.35+.35,.85,.62),V(1,0,0));}hai(.24);}
 else if(c.toc==='re'){chom(.13);for(let i=0;i<8;i++){const u=(i-3.5)/3.5;L(.34,.13,.10,-.2,V(u*.22-.08,HH+.07,HD*.38),V(.9,-.35,.42),V(0,1,0));}hai(.22);}
 else if(typeof c.toc==='function')c.toc({T,tm,L,chom,mai,hai,la,V,HH,HW,HD,M,r,mau:c.tocMau});
 J.toc=T;J.tocM=tm;
 // dây đeo và viên bi
 if(c.bi){  const dm=mat({color:'#4a2c18',roughness:.85});const pt=[[-.17,.505,.02],[-.13,.475,.15],[0,.35,.172],[.13,.475,.15],[.17,.505,.02]].map(p=>new THREE.Vector3(...p));for(let i=0;i<4;i++){const A=pt[i],B=pt[i+1];const m=M(new THREE.CylinderGeometry(.0105,.0105,A.distanceTo(B)+.01,8),dm);m.position.copy(A).lerp(B,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize());than.add(m);}
  const bt=tex(cv(512,256,(x)=>{const q=x.createLinearGradient(0,0,0,256);q.addColorStop(0,'#c8fbff');q.addColorStop(.5,'#3fd6e8');q.addColorStop(1,'#0d86b8');x.fillStyle=q;x.fillRect(0,0,512,256);x.lineWidth=26;for(const[k,cl]of[[0,'#ffffff'],[1,'#1a62d6'],[2,'#ffe259']]){x.strokeStyle=cl;x.beginPath();for(let i=0;i<=512;i+=16)x.lineTo(i,128+Math.sin(i/512*6.283*1+k*2.1)*70);x.stroke();}}));
  const vb=new THREE.Mesh(new THREE.SphereGeometry(.070,36,28),new THREE.MeshPhysicalMaterial({map:bt,emissive:'#23c7e6',emissiveIntensity:.55,emissiveMap:bt,roughness:.08,clearcoat:1,clearcoatRoughness:.03}));vb.position.set(0,.30,.198);vb.castShadow=true;than.add(vb);J.bi=vb;}
 g.scale.setScalar(c.ti);g.userData.J=J;return{g,J};}
export function dat(J,p){for(const k in p){const[a,b,c]=p[k];J[k].rotation.set(a,b||0,c||0);}}

// áo của Bi: cổ bo trắng, sọc ngực, túi vá
export const aoBi=(x,W,H)=>{x.fillStyle='#fff4dc';x.beginPath();x.ellipse(W/2,-10,122,66,0,0,7);x.fill();x.fillStyle='#d98f0e';x.beginPath();x.ellipse(W/2,-16,98,48,0,0,7);x.fill();x.fillStyle='#fff4dc';x.fillRect(0,H*.70,W,34);x.fillStyle='#d9532c';x.fillRect(0,H*.70+34,W,20);x.setLineDash([14,10]);x.strokeStyle='rgba(150,90,10,.55)';x.lineWidth=5;x.strokeRect(-10,H*.93,W+20,60);x.setLineDash([]);};
