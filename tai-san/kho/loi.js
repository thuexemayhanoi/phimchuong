// Lõi dựng khối: ngôn ngữ ngắn mô tả đồ vật, vật liệu dùng chung, chụp ảnh tích lũy ánh sáng.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {cv,tex,mat,mix,rng,vua,go,gachlat,co} from './vatlieu.js';
export {THREE,cv,tex,mat,mix,rng};
const D2R=Math.PI/180;
export async function napChu(){const g={latin:'U+0000-00FF,U+2000-206F','latin-ext':'U+0100-02AF',vietnamese:'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'};
 await Promise.all(['700','800'].flatMap(w=>Object.keys(g).map(async s=>{const f=new FontFace('Baloo',`url(${new URL(`./node_modules/@fontsource/baloo-2/files/baloo-2-${s}-${w}-normal.woff2`,import.meta.url)})`,{weight:w,unicodeRange:g[s]});await f.load();document.fonts.add(f);})));}
// ---------- tranh vẽ dán lên mặt phẳng ----------
export const VE={};
const nen=(x,W,H,m)=>{x.fillStyle=m;x.fillRect(0,0,W,H);};
export function chuVua(x,s,cx,cy,maxW,size,mau,vien,lw=0){let z=size;x.textAlign='center';x.textBaseline='middle';do{x.font=`800 ${z}px Baloo`;z-=3;}while(x.measureText(s).width>maxW&&z>8);if(vien){x.lineJoin='round';x.strokeStyle=vien;x.lineWidth=lw||z*.22;x.strokeText(s,cx,cy);}x.fillStyle=mau;x.fillText(s,cx,cy);return z;}
export function bangChu(s,m1='#fff',m2='#d33',rw=2){const W=512,H=Math.round(512/rw);return cv(W,H,x=>{nen(x,W,H,m2);x.strokeStyle=mix(m2,'#ffffff',.55);x.lineWidth=10;x.beginPath();x.roundRect(12,12,W-24,H-24,18);x.stroke();const L=s.split('/');L.forEach((l,i)=>chuVua(x,l,W/2,H*(i+.5)/L.length*.86+H*.08,W*.86,H/L.length*.66,m1));});}
// ---------- vật liệu theo mã ngắn ----------
const kM=new Map();
const HOA={go:['#a9713f',2],gd:['#6b4023',3],gs:['#d9a566',4],gx:['#8a5a34',5],gm:['#c08a52',6]};
const vaiC=m=>cv(256,256,(x,W,H)=>{nen(x,W,H,m);x.globalAlpha=.09;for(let i=0;i<W;i+=4){x.fillStyle=i%8?'#000':'#fff';x.fillRect(i,0,1,H);x.fillRect(0,i,W,1);}x.globalAlpha=1;const r=rng(5);for(let i=0;i<5;i++){const X=r()*W,Y=r()*H;const g=x.createLinearGradient(X,Y,X+20,Y+14);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.13)');g.addColorStop(1,'rgba(255,255,255,.08)');x.strokeStyle=g;x.lineWidth=7;x.beginPath();x.moveTo(X-30,Y-13);x.quadraticCurveTo(X,Y+8,X+40,Y-5);x.stroke();}});
const satC=m=>cv(256,256,(x,W,H)=>{nen(x,W,H,m);const r=rng(8);for(let i=0;i<220;i++){x.fillStyle=r()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.05)';x.fillRect(0,r()*H,W,1+r()*2);}});
const daC=(m,sd=6)=>cv(512,512,(x,W,H)=>{nen(x,W,H,m);const r=rng(sd);for(let i=0;i<900;i++){x.fillStyle=r()<.5?`rgba(0,0,0,${r()*.09})`:`rgba(255,255,255,${r()*.10})`;x.beginPath();x.ellipse(r()*W,r()*H,2+r()*26,2+r()*14,r()*3,0,7);x.fill();}for(let i=0;i<7;i++){x.strokeStyle='rgba(30,25,20,.16)';x.lineWidth=2;x.beginPath();let X=r()*W,Y=r()*H;x.moveTo(X,Y);for(let k=0;k<5;k++){X+=(r()-.5)*90;Y+=r()*50;x.lineTo(X,Y);}x.stroke();}});
export const NEN={ // bề mặt lát lớn dùng cho sàn, tường, đất
 latda:()=>cv(512,512,(x,W,H)=>{const r=rng(9);x.fillStyle='#8f897c';x.fillRect(0,0,W,H);let y=0;for(const h of[118,140,122,132]){let X=-(r()*70);while(X<W+60){const w=90+r()*90,c=mix('#c3bdaf','#a49d8f',r());for(const q of[0,W,-W]){x.fillStyle=c;x.beginPath();x.roundRect(X+q+5,y+5,w-10,h-10,22);x.fill();x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.roundRect(X+q+10,y+9,w-22,h*.34,16);x.fill();}for(let i=0;i<16;i++){x.fillStyle='rgba(70,64,54,.16)';x.beginPath();x.arc(X+12+r()*(w-24),y+12+r()*(h-24),1.5+r()*3.5,0,7);x.fill();}X+=w;}y+=h;}}),
 son:(m='#f6dfae')=>cv(512,512,(x,W,H)=>{x.fillStyle=m;x.fillRect(0,0,W,H);const r=rng(21);for(let i=0;i<60;i++){x.fillStyle=mix(m,r()<.5?'#ffffff':'#c98a5a',.05+r()*.05)+'55';x.beginPath();x.ellipse(r()*W,r()*H,30+r()*70,14+r()*30,r()*3,0,7);x.fill();}for(let i=0;i<900;i++){x.fillStyle=r()<.5?'rgba(255,255,255,.10)':'rgba(120,80,40,.05)';x.fillRect(r()*W,r()*H,2,2);}}),
 co:()=>co(4),vua:m=>vua(m||'#f2c457',3),san:m=>go(m||'#b57b46',7,true),gachlat:()=>gachlat(3).map,
 gachbong:(a='#f3ead6',b='#c96a4a')=>cv(512,512,(x,W)=>{for(let j=0;j<4;j++)for(let i=0;i<4;i++){const s=W/4,X=i*s,Y=j*s;nen(x,0,0,a);x.fillStyle=(i+j)%2?a:mix(a,b,.16);x.fillRect(X,Y,s,s);x.fillStyle=b;x.beginPath();x.moveTo(X+s/2,Y+s*.14);x.quadraticCurveTo(X+s*.58,Y+s*.42,X+s*.86,Y+s/2);x.quadraticCurveTo(X+s*.58,Y+s*.58,X+s/2,Y+s*.86);x.quadraticCurveTo(X+s*.42,Y+s*.58,X+s*.14,Y+s/2);x.quadraticCurveTo(X+s*.42,Y+s*.42,X+s/2,Y+s*.14);x.fill();x.fillStyle=mix(b,'#2d4a63',.6);for(const[p,q]of[[0,0],[1,0],[0,1],[1,1]]){x.beginPath();x.arc(X+p*s,Y+q*s,s*.17,0,7);x.save();x.clip();x.fillRect(X,Y,s,s);x.restore();}x.strokeStyle='rgba(60,40,30,.35)';x.lineWidth=2;x.strokeRect(X,Y,s,s);}}),
 gachmen:(a='#eaf6f6',b='#8fc7cf')=>cv(512,512,(x,W)=>{nen(x,W,W,b);const r=rng(4);for(let j=0;j<8;j++)for(let i=0;i<8;i++){x.fillStyle=mix(a,'#bfe3e8',r()*.4);x.beginPath();x.roundRect(i*64+3,j*64+3,58,58,7);x.fill();x.fillStyle='rgba(255,255,255,.55)';x.fillRect(i*64+9,j*64+8,30,4);}}),
 gachdo:(a='#b85a3a')=>cv(512,512,(x,W)=>{nen(x,W,W,'#d9c7ab');const r=rng(6);for(let j=0;j<16;j++)for(let i=-1;i<8;i++){x.fillStyle=mix(a,r()<.5?'#7d3520':'#e08a60',r()*.35);x.beginPath();x.roundRect(i*64+(j%2)*32+2,j*32+2,60,28,4);x.fill();}}),
 nhua:()=>cv(512,512,(x,W)=>{nen(x,W,W,'#5d6068');const r=rng(9);for(let i=0;i<5200;i++){const v=70+r()*70|0;x.fillStyle=`rgba(${v},${v},${v+6},.6)`;x.fillRect(r()*W,r()*W,1+r()*2.4,1+r()*2.4);}}),
 datn:(m='#b98a58')=>daC(m,12),cat:()=>cv(512,512,(x,W)=>{nen(x,W,W,'#efd9a4');const r=rng(3);for(let i=0;i<6000;i++){x.fillStyle=r()<.5?'rgba(170,125,60,.25)':'rgba(255,250,225,.5)';x.fillRect(r()*W,r()*W,2,2);}for(let i=0;i<22;i++){x.strokeStyle='rgba(190,150,85,.22)';x.lineWidth=5;x.beginPath();for(let k=0;k<=W;k+=32)x.lineTo(k,i*24+Math.sin(k*.025+i)*7);x.stroke();}}),
 tuyet:()=>cv(512,512,(x,W)=>{nen(x,W,W,'#f3f8ff');const r=rng(3);for(let i=0;i<500;i++){x.fillStyle=`rgba(150,185,230,${r()*.10})`;x.beginPath();x.ellipse(r()*W,r()*W,6+r()*34,4+r()*14,0,0,7);x.fill();}for(let i=0;i<260;i++){x.fillStyle='#fff';x.fillRect(r()*W,r()*W,3,3);}}),
 da:(m='#9a978f')=>cv(512,512,(x,W)=>{nen(x,W,W,'#6d6a62');const r=rng(14);for(let j=0;j<6;j++){let X=-20;while(X<W){const w=60+r()*70;x.fillStyle=mix(m,r()<.5?'#6f6b64':'#cfcabd',r()*.4);x.beginPath();x.roundRect(X+3,j*86+3,w-6,80,16);x.fill();x.fillStyle='rgba(255,255,255,.12)';x.fillRect(X+12,j*86+9,w-28,6);X+=w;}}}),
 nuoc:(m='#2fa6c9')=>cv(512,512,(x,W)=>{nen(x,W,W,m);const r=rng(5);for(let i=0;i<150;i++){x.strokeStyle=r()<.6?'rgba(255,255,255,.20)':'rgba(0,60,110,.18)';x.lineWidth=2+r()*4;x.lineCap='round';const X=r()*W,Y=r()*W,L=20+r()*60;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+L/2,Y-8,X+L,Y);x.stroke();}}),
 la:(m='#5fa63a')=>cv(512,512,(x,W)=>{nen(x,W,W,mix(m,'#1d3d12',.35));const r=rng(5);for(let i=0;i<900;i++){x.fillStyle=mix(m,r()<.5?'#2f6a1e':'#b5e06a',r()*.5);x.save();x.translate(r()*W,r()*W);x.rotate(r()*6.3);x.beginPath();x.ellipse(0,0,17,8,0,0,7);x.fill();x.restore();}}),
 rom:()=>cv(512,512,(x,W)=>{nen(x,W,W,'#d2a74a');const r=rng(5);for(let i=0;i<2600;i++){x.strokeStyle=['#e9c96f','#b98a30','#f4dc92','#c79b3f'][r()*4|0];x.lineWidth=2;const X=r()*W,Y=r()*W,a=(r()-.5)*1.3+1.57;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*40,Y+Math.sin(a)*40);x.stroke();}}),
 tre:()=>cv(512,512,(x,W)=>{for(let i=0;i<8;i++){const g=x.createLinearGradient(i*64,0,i*64+64,0);g.addColorStop(0,'#8d9c3c');g.addColorStop(.4,'#d3d678');g.addColorStop(1,'#7f8c33');x.fillStyle=g;x.fillRect(i*64,0,64,W);x.fillStyle='rgba(70,75,20,.65)';for(let k=0;k<3;k++)x.fillRect(i*64,(k*170+i*53)%W,64,7);}}),
 maylua:()=>cv(256,256,(x,W)=>{nen(x,W,W,'#ffffff');}),giay:()=>cv(256,256,(x,W)=>{nen(x,W,W,'#fbf3df');const r=rng(4);for(let i=0;i<900;i++){x.fillStyle=`rgba(150,120,70,${r()*.08})`;x.fillRect(r()*W,r()*W,3,1);}}),
 long:(m='#c98a4b')=>cv(512,512,(x,W)=>{nen(x,W,W,m);const r=rng(4);for(let i=0;i<5200;i++){x.strokeStyle=mix(m,r()<.5?'#3a2010':'#ffe9c8',.12+r()*.22);x.lineWidth=1.6;const X=r()*W,Y=r()*W;x.beginPath();x.moveTo(X,Y);x.lineTo(X+(r()-.5)*6,Y+9+r()*9);x.stroke();}}),
 dansan:()=>go('#c79a62',21),ngoi:(m='#c4512e')=>cv(512,512,(x,W)=>{nen(x,W,W,mix(m,'#2a0d05',.5));const r=rng(7);for(let j=0;j<9;j++)for(let i=-1;i<9;i++){const X=i*60+(j%2)*30,Y=j*60-8;const g=x.createLinearGradient(X,0,X+58,0);const c=mix(m,r()<.5?'#7a2a16':'#ef8a5a',r()*.3);g.addColorStop(0,mix(c,'#000000',.25));g.addColorStop(.45,mix(c,'#ffffff',.14));g.addColorStop(1,mix(c,'#000000',.3));x.fillStyle=g;x.beginPath();x.roundRect(X,Y,58,74,[4,4,28,28]);x.fill();}}),
};
export function vl(k){ // mã vật liệu -> THREE.Material (có nhớ đệm)
 if(kM.has(k))return kM.get(k);let m;const [a,b]=k.split('!');const n=+b||1;
 if(HOA[a])m=mat({map:tex(go(...HOA[a])),roughness:.72});
 else if(a==='vang')m=mat({color:'#ffc62e',metalness:.42,roughness:.24,emissive:'#a86400',emissiveIntensity:.32});
 else if(a==='bac')m=mat({map:tex(satC('#c3c9cf')),metalness:.75,roughness:.32});
 else if(a==='sat')m=mat({map:tex(satC('#6d747c')),metalness:.6,roughness:.45});
 else if(a==='dong')m=mat({map:tex(satC('#b9793a')),metalness:.8,roughness:.34,emissive:'#3a1c00',emissiveIntensity:.3});
 else if(a==='kinh')m=new THREE.MeshPhysicalMaterial({color:'#cfeefa',roughness:.05,transparent:true,opacity:.34,clearcoat:1,depthWrite:false});
 else if(a==='guong')m=mat({color:'#d7ecf5',metalness:.9,roughness:.06,emissive:'#7aa6bb',emissiveIntensity:.25});
 else if(a==='nuoc')m=new THREE.MeshPhysicalMaterial({map:tex(NEN.nuoc(),n,n),roughness:.08,clearcoat:1,transparent:true,opacity:.92});
 else if(a==='da')m=mat({map:tex(daC('#a5a199')),roughness:.92});
 else if(a==='dat')m=mat({map:tex(daC('#96683f',9)),roughness:1});
 else if(a==='gom')m=new THREE.MeshPhysicalMaterial({map:tex(daC('#a8552f',7)),roughness:.5,clearcoat:.3});
 else if(a==='su')m=new THREE.MeshPhysicalMaterial({color:'#fbfaf4',roughness:.18,clearcoat:.8});
 else if(a==='la')m=mat({map:tex(NEN.la()),roughness:.8});
 else if(NEN[a.split('(')[0]]&&a.includes('('))m=mat({map:tex(NEN[a.split('(')[0]](...a.slice(a.indexOf('(')+1,-1).split('+').filter(Boolean)),n,n),roughness:.85});
 else{const c=a.slice(0,7),f=a[7];
  if(f==='*')m=mat({color:c,emissive:c,emissiveIntensity:1.5,roughness:.5});
  else if(f==='~')m=mat({map:tex(satC(c)),metalness:.55,roughness:.35});
  else if(f==='^')m=new THREE.MeshPhysicalMaterial({color:c,roughness:.06,transparent:true,opacity:.5,clearcoat:1,depthWrite:false});
  else if(f==='$')m=mat({map:tex(cv(256,256,(x,W)=>{x.drawImage(vaiC(c),0,0);x.lineWidth=5;for(let i=-4;i<9;i++){x.strokeStyle='rgba(0,0,0,.13)';x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64+256,256);x.stroke();x.beginPath();x.moveTo(i*64+256,0);x.lineTo(i*64,256);x.stroke();}for(let j=0;j<5;j++)for(let i=0;i<5;i++){x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.arc(i*64+(j%2)*32,j*64+((j%2)?32:0),6,0,7);x.fill();}})),roughness:.93});
  else if(f==='%')m=mat({map:tex(vaiC(c)),roughness:.93});
  else if(f==='&')m=mat({map:tex(go(c,31)),roughness:.72});
  else if(f==='=')m=mat({map:tex(daC(c,15)),roughness:.9});
  else m=new THREE.MeshPhysicalMaterial({color:c,roughness:.46,clearcoat:.25,clearcoatRoughness:.5});}
 m.name=k;kM.set(k,m);return m;}
// màng bong bóng: trong ở giữa, viền óng ánh
export function vlBong(o={}){return new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{k:{value:o.k??1},c:{value:new THREE.Color(o.c||'#7fd6ff')}},vertexShader:'varying vec3 n,v,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);p=position;gl_Position=projectionMatrix*q;}',fragmentShader:`varying vec3 n,v,p;uniform float k;uniform vec3 c;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float g=pow(f,2.4);vec3 r=.5+.5*cos(6.283*(f*1.7+p.y*.35+vec3(0.,.33,.67)));vec3 m=mix(c,r,.55);float s=smoothstep(.93,.985,dot(normalize(n),normalize(vec3(-.45,.62,.64))));float s2=smoothstep(.97,.995,dot(normalize(n),normalize(vec3(.5,-.5,.7))));gl_FragColor=vec4(mix(m,vec3(1.35),max(s,s2*.7)),clamp(.16+g*.95+s*.9+s2*.5,0.,1.)*k);}`});}
const kP=new Map();
export function tranh(k,rw=1){if(kP.has(k))return kP.get(k);const c=VE[k]?VE[k]():bangChu(...k.split('|').slice(0,3),rw);const m=mat({map:tex(c),roughness:.7,transparent:!!(VE[k]&&VE[k].trong),side:THREE.DoubleSide});if(VE[k]&&VE[k].sang){m.emissive.set('#ffffff');m.emissiveMap=m.map;m.emissiveIntensity=.75;}kP.set(k,m);return m;}
// ---------- hình ----------
const so=s=>s.split(',').map(Number);
export const RB=(w,h,d,r=.02,s=2)=>new RoundedBoxGeometry(w,h,d,s,Math.max(.0008,Math.min(r,w/2-.0005,h/2-.0005,d/2-.0005)));
const H={
 b:a=>{const[w,h,d,r]=a;const m=Math.min(w,h,d);return RB(w,h,d,r??Math.min(.035,m*.22)).translate(0,h/2,0);},
 c:([r,h,r2=r,n=24])=>{const e=Math.min(.02,h*.18,r*.3,Math.max(r2,.02)*.3);const q=[[0,0],[r-e,0],[r,e],[r2,h-e],[Math.max(0,r2-e),h],[0,h]];return new THREE.LatheGeometry(q.map(p=>new THREE.Vector2(...p)),n);},
 o:([r,h,r2=r,t=.02])=>new THREE.LatheGeometry([[r-t,0],[r,0],[r2,h],[r2-t,h],[r-t,0]].map(p=>new THREE.Vector2(...p)),28), // ống rỗng
 s:([r,sy=1,sz=1])=>new THREE.SphereGeometry(r,22,16).scale(1,sy,sz).translate(0,r*sy,0),
 u:([r,sy=1])=>new THREE.SphereGeometry(r,24,10,0,Math.PI*2,0,Math.PI/2).scale(1,sy,1), // nửa cầu úp
 k:([r,h,n=20])=>new THREE.ConeGeometry(r,h,n).translate(0,h/2,0),
 t:([r,q,arc=360])=>new THREE.TorusGeometry(r,q,10,32,arc*D2R).translate(0,r+q,0),
 d:([r,q])=>new THREE.TorusGeometry(r,q,8,28).rotateX(Math.PI/2).translate(0,q,0), // vòng nằm
 l:a=>{const p=[];for(let i=0;i<a.length;i+=2)p.push(new THREE.Vector2(a[i],a[i+1]));return new THREE.LatheGeometry(p,28);},
 w:a=>{const r=a[0],p=[];for(let i=1;i<a.length;i+=3)p.push(new THREE.Vector3(a[i],a[i+1],a[i+2]));return new THREE.TubeGeometry(p.length===2?new THREE.LineCurve3(...p):new THREE.CatmullRomCurve3(p,false,'catmullrom',.5),p.length===2?1:p.length*7,r,8);},
 x:a=>{const s=new THREE.Shape();s.moveTo(a[1],a[2]);for(let i=3;i<a.length;i+=2)s.lineTo(a[i],a[i+1]);const e=Math.min(.012,a[0]*.2);return new THREE.ExtrudeGeometry(s,{depth:a[0]-2*e,bevelSize:e,bevelThickness:e,bevelSegments:2}).translate(0,0,-a[0]/2+e);},
 e:([w,h,d,n=4,lom=.06])=>{const g=new THREE.BoxGeometry(2,2,2,16,2,16),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=Math.pow(Math.max(0,(1-Math.abs(x)**n)*(1-Math.abs(z)**n)),.42);p.setXYZ(i,x*w/2*(1-lom*(1-z*z)),y*h/2*k,z*d/2*(1-lom*(1-x*x)));}g.computeVertexNormals();return g.translate(0,h/2,0);}, // gối phồng
 p:([w,h])=>new THREE.PlaneGeometry(w,h).translate(0,h/2,0),
 q:([w,d])=>new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2),
 n:([len,w,d,bend=.3,tip=.15,side=0])=>{const n=6,g=new THREE.BoxGeometry(w,len,d,2,n,2).translate(0,len/2,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=Math.max(0,Math.min(1,p.getY(i)/len)),k=((1-t**1.7)*(1-tip)+tip)*(t<.18?.72+.28*Math.sqrt(t/.18):1);p.setXYZ(i,p.getX(i)*k+side*t*t*len,p.getY(i)*(1-.12*Math.abs(bend)*t),p.getZ(i)*k+bend*t*t*len);}g.computeVertexNormals();return g;}, // lọn tóc, quay quanh gốc
 g:([n,R,h,w,sd=1])=>{const r=rng(sd),G=[];for(let i=0;i<n;i++){const H0=h*(.6+r()*.6);const g=new THREE.BoxGeometry(w,H0,w*.45,1,4,1).translate(0,H0/2,0),p=g.attributes.position,b=(r()-.3)*.5;for(let k=0;k<p.count;k++){const t=p.getY(k)/H0;p.setX(k,p.getX(k)*(1-t*.8));p.setZ(k,p.getZ(k)*(1-t*.6)+b*t*t*H0);}const a=r()*6.28,q=Math.sqrt(r())*R;g.rotateY(r()*6.28).translate(Math.cos(a)*q,0,Math.sin(a)*q);G.push(g);}return mergeGeometries(G);}, // cụm lá, cỏ
 f:([R,n,z,sy=1,sd=1])=>{const r=rng(sd),G=[];for(let i=0;i<n;i++){const u=r()*2-1,a=r()*6.28,q=Math.sqrt(1-u*u),k=z*(.7+r()*.7);const g=RB(k,k*.8,k,k*.22,1).rotateX(r()*3).rotateY(r()*3);const e=R*(.78+r()*.22);G.push(g.translate(Math.cos(a)*q*e,(u*e+R)*sy,Math.sin(a)*q*e));}return mergeGeometries(G);}, // tán lá khối
};
const E3=new THREE.Euler(),Q4=new THREE.Quaternion();
// chuỗi: "hình số@x,y,z/rx,ry,rz:vật liệu cờ cờ; ..."   cờ: mx mz m4 (đối xứng) | nN,dx,dy,dz (lặp) | rN (quay quanh trục Y)
export function phan(s){return s.split(';').map(q=>q.trim()).filter(Boolean).map(q=>{const m=q.match(/^([a-z])\s*([-\d.,]+)?(?:@([-\d.,]+))?(?:\/([-\d.,]+))?(?::(?:"([^"]+)"|(\S+)))?((?:\s+[mnr][\w.,-]*)*)$/);if(!m)throw Error('sai cú pháp: '+q);const A=so(m[2]),P=m[3]?so(m[3]):[0,0,0];if(m[1]==='b'&&P.length>3&&A.length<4)A[3]=P[3];return{h:m[1],a:A,p:P,r:m[4]?so(m[4]):null,tr:m[5],vl:m[6]||'go',co:(m[7]||'').trim().split(/\s+/).filter(Boolean),goc:q};});}
export function dung(s,o={}){const L=new Map(),hop=[];for(const f of phan(s)){let g=H[f.h](f.a);if(f.r){const[a,b=0,c=0]=f.r;if(!'qwn'.includes(f.h)){g.computeBoundingBox();const y=(g.boundingBox.min.y+g.boundingBox.max.y)/2;g.translate(0,-y,0);g.applyQuaternion(Q4.setFromEuler(E3.set(a*D2R,b*D2R,c*D2R,'YXZ')));g.translate(0,y,0);}else g.applyQuaternion(Q4.setFromEuler(E3.set(a*D2R,b*D2R,c*D2R,'YXZ')));}g.translate(...f.p);if(g.index)g=g.toNonIndexed();for(const n in g.attributes)if(!['position','normal','uv'].includes(n))g.deleteAttribute(n);let B=[g];
 const lat=(q,ax)=>{const c=q.clone();const s=[1,1,1];s[ax]=-1;c.scale(...s);for(const n in c.attributes){const A=c.attributes[n],z=A.itemSize,v=A.array;for(let i=0;i<A.count;i+=3)for(let k=0;k<z;k++){const t=v[i*z+k];v[i*z+k]=v[(i+1)*z+k];v[(i+1)*z+k]=t;}}return c;};
 for(const k of f.co){if(k==='mx'||k==='m4')B=[...B,...B.map(q=>lat(q,0))];if(k==='mz'||k==='m4')B=[...B,...B.map(q=>lat(q,2))];if(k[0]==='n'){const[n,x=0,y=0,z=0]=so(k.slice(1));B=Array.from({length:n},(_,i)=>B.map(q=>q.clone().translate(x*i,y*i,z*i))).flat();}if(k[0]==='r'){const n=+k.slice(1);B=Array.from({length:n},(_,i)=>B.map(q=>q.clone().rotateY(i/n*Math.PI*2))).flat();}}
 const key=f.tr?'"'+f.tr+'|'+(f.a[0]/f.a[1]).toFixed(2):f.vl;if(!L.has(key))L.set(key,{m:f.tr?tranh(f.tr,f.a[0]/f.a[1]):vl(f.vl),g:[]});L.get(key).g.push(...B);for(const q of B){q.computeBoundingBox();hop.push(q.boundingBox.clone());}}
 const G=new THREE.Group();for(const{m,g}of L.values()){const x=new THREE.Mesh(mergeGeometries(g),m);x.castShadow=!m.transparent;x.receiveShadow=true;G.add(x);}G.userData.hop=hop;return G;}
// số cụm rời nhau (món đồ liền khối = 1)
export function cumRoi(hop,e=.012){const n=hop.length,c=[...Array(n).keys()];const t=i=>c[i]===i?i:c[i]=t(c[i]);const A=hop.map(b=>b.clone().expandByScalar(e));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[i].intersectsBox(A[j]))c[t(i)]=t(j);return new Set(c.map((_,i)=>t(i))).size;}
// ---------- máy chụp tích lũy ----------
export class MayChup{
 constructor(w,h,bong=1536){this.R=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});this.R.shadowMap.enabled=true;this.R.shadowMap.type=THREE.PCFShadowMap;const pm=new THREE.PMREMGenerator(this.R);this.env=pm.fromScene(new RoomEnvironment(),.04).texture;
  this.L1=new THREE.DirectionalLight();this.L2=new THREE.DirectionalLight();for(const[l,s,r]of[[this.L1,bong,2],[this.L2,bong/2,3]]){l.castShadow=true;l.shadow.mapSize.set(s,s);l.shadow.radius=r;}
  this.qs=new THREE.Scene();this.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const V='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';this.ad=new THREE.ShaderMaterial({uniforms:{a:{value:null},b:{value:null}},vertexShader:V,fragmentShader:'varying vec2 u;uniform sampler2D a,b;void main(){gl_FragColor=texture2D(a,u)+min(texture2D(b,u),vec4(6.));}',depthTest:false,depthWrite:false});
  this.f=new THREE.ShaderMaterial({uniforms:{a:{value:null},n:{value:1},e:{value:1},m:{value:1.12},t:{value:new THREE.Color(1,1,1)},v:{value:0}},vertexShader:V,depthTest:false,fragmentShader:`varying vec2 u;uniform sampler2D a;uniform float n,e,m,v;uniform vec3 t;vec3 A(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec4 s=texture2D(a,u)/n;vec3 c=A(s.rgb*e*.8*t);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,m);vec2 d=u-.5;c*=1.-v*dot(d,d)*2.;gl_FragColor=vec4(c,1.);}`});
  this.qm=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.ad);this.qs.add(this.qm);this.co(w,h);}
 co(w,h){if(this.w===w&&this.h===h)return;this.w=w;this.h=h;this.rt?.dispose();this.A?.forEach(x=>x.dispose());this.R.setSize(w,h,false);this.rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:4});this.A=[0,1].map(()=>new THREE.WebGLRenderTarget(w,h,{type:THREE.FloatType,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:false}));}
 chup(sc,cam,o={}){const{N=10,sun=[.8,1.15,1],sunI=2.7,sunMau='#ffe9cc',troi='#cfe6ff',troiI=1.7,R=2,tam=[0,.5,0],mo=.09,expo=1,env=.32,bao=1.12,tong='#ffffff',vien=0,xa=28}=o;const{L1,L2,A,rt,ad,f,qm,qs,qc}=this,r=this.R,w=this.w,h=this.h,T=new THREE.Vector3(...tam);
  sc.environment=this.env;sc.environmentIntensity=env;L1.color.set(sunMau);L2.color.set(troi);L1.intensity=sunI;for(const l of[L1,L2]){Object.assign(l.shadow.camera,{left:-R,right:R,top:R,bottom:-R,near:.5,far:xa*2+R});l.shadow.camera.updateProjectionMatrix();l.shadow.bias=-.0004;l.shadow.normalBias=.012+R*.0011;l.target.position.copy(T);sc.add(l,l.target);}
  r.toneMapping=THREE.NoToneMapping;r.setClearColor(0,0);qm.material=ad;r.setRenderTarget(A[0]);r.clear();let k=0;const q=rng(77),sd=new THREE.Vector3(...sun).normalize();
  for(let i=0;i<N;i++){const j=new THREE.Vector3(q()-.5,q()-.5,q()-.5).multiplyScalar(mo*2);L1.position.copy(T).add(sd.clone().add(j).normalize().multiplyScalar(xa));const u=.14+.86*((i+.5)/N),a=i*2.39996,s=Math.sqrt(1-u*u);L2.position.copy(T).add(new THREE.Vector3(Math.cos(a)*s,u,Math.sin(a)*s).multiplyScalar(xa));L2.intensity=troiI*(.55+.9*u);
   cam.setViewOffset(w,h,q()-.5,q()-.5,w,h);cam.updateProjectionMatrix();r.setRenderTarget(rt);r.clear();r.render(sc,cam);ad.uniforms.a.value=A[k].texture;ad.uniforms.b.value=rt.texture;r.setRenderTarget(A[1-k]);r.render(qs,qc);k=1-k;}
  cam.clearViewOffset();const U=f.uniforms;U.a.value=A[k].texture;U.n.value=N;U.e.value=expo;U.m.value=bao;U.t.value.set(tong);U.v.value=vien;qm.material=f;r.setRenderTarget(null);r.render(qs,qc);sc.remove(L1,L2,L1.target,L2.target);return r.domElement;}
}
// trường quay nhỏ cho ảnh từng món
export function phongChup(mau='#bfe3ea'){const s=new THREE.Scene();s.background=new THREE.Color(mau);const m=new THREE.Mesh(new THREE.CircleGeometry(60,48),mat({color:mau,roughness:1}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;m.name='nen';s.add(m);s.fog=new THREE.Fog(mau,14,40);return s;}
export function canhMay(cam,obj,{goc,le=1.12,box}={}){const b=box||new THREE.Box3().setFromObject(obj),c=b.getCenter(new THREE.Vector3()),d=new THREE.Vector3(...(goc||[.62,.42,1])).normalize();const f=cam.fov*D2R/2,ta=Math.tan(f);const right=new THREE.Vector3(0,1,0).cross(d).normalize(),up=d.clone().cross(right);let D=0;for(let i=0;i<8;i++){const v=new THREE.Vector3(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).sub(c);const z=v.dot(d);D=Math.max(D,z+Math.abs(v.dot(up))/ta,z+Math.abs(v.dot(right))/(ta*cam.aspect));}D*=le;cam.position.copy(c).addScaledVector(d,D);cam.near=D*.02;cam.far=D*6+60;cam.lookAt(c);cam.updateProjectionMatrix();return{c,D,b};}
