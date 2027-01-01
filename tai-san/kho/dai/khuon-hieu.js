// Khuôn dựng hiệu ứng, năng lực và cảnh diễn của kho phim dài. Mỗi món là một hàm theo u (0..1); phim gọi với S.phim=true để bỏ phông mẫu, S.khongNguoi=true để bỏ diễn viên mẫu.
import {THREE,dung,mat,mix,rng as rng0,cv,tex} from '../loi.js';
import {vaiDien,DONGTAC,BIEUCAM} from '../nhan-vat.js';
import {VAI} from '../dan-vai.js';
import {SV} from '../con-vat.js';
import {vat} from '../boi-canh.js';
import {veMat} from '../nguoi.js';
import {chu3D} from '../hieu-ung.js';
import {THE} from './khuon.js';
export {THREE,dung,mat,mix,cv,tex,VAI,SV,vat,THE,DONGTAC};
export const {sin,cos,PI,min,max,abs,floor,sqrt,hypot,round}=Math;
export const kep=(x,a=0,b=1)=>min(b,max(a,x)),em=t=>{t=kep(t);return t*t*(3-2*t);},nay=t=>{t=kep(t);return 1+2.7*(t-1)**3+1.7*(t-1)**2;},doan=(u,a,b)=>kep((u-a)/(b-a)),tron=(a,b,k)=>a+(b-a)*k,chuong=(u,a,b)=>sin(kep((u-a)/(b-a))*PI);
export const rng=s=>{const r=rng0((Math.imul((s|0)+17,2654435761)>>>0)%2147483629);r();r();return r;};
export const V=(...a)=>new THREE.Vector3(...a);
const O=new THREE.Object3D(),C=new THREE.Color();
const GEO={cau:new THREE.SphereGeometry(1,14,10),khoi:new THREE.BoxGeometry(1,1,1),tam:new THREE.OctahedronGeometry(1),puff:new THREE.IcosahedronGeometry(1,1),giay:new THREE.BoxGeometry(1,1.36,.03),la:new THREE.SphereGeometry(1,8,6),non:new THREE.ConeGeometry(1,2,7).translate(0,1,0),tru:new THREE.CylinderGeometry(1,1,1,12),vong:new THREE.TorusGeometry(1,.13,6,24),xu:new THREE.CylinderGeometry(1,1,.16,20)};
export const sang=(m,o=1,cong)=>new THREE.MeshBasicMaterial({color:m,transparent:o<1||!!cong,opacity:o,toneMapped:false,side:THREE.DoubleSide,depthWrite:!(o<1||cong),...(cong?{blending:THREE.AdditiveBlending}:{})});
const kA=new Map();const anhMem=m=>{if(!kA.has(m))kA.set(m,tex(cv(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);const c=new THREE.Color(m).getStyle().match(/[\d.]+/g).slice(0,3).join(',');for(const[a,b]of[[0,1],[.25,.62],[.6,.16],[1,0]])g.addColorStop(a,`rgba(${c},${b})`);x.fillStyle=g;x.fillRect(0,0,128,128);})));return kA.get(m);};
const kM=new Map();export const datMat=(p,c)=>{if(!p.J?.matVe)return;const k=(p.g.uuid)+JSON.stringify(c);if(!kM.has(k)){const e=typeof c==='string'?BIEUCAM[c]:c;kM.set(k,tex(veMat({...(p.o?.mat||{}),matKieu:undefined,vui:false,them:[],...e})));}if(!p.rm){p.J.matVe.material=p.J.matVe.material.clone();p.rm=1;}p.J.matVe.material.map=kM.get(k);p.J.matVe.material.needsUpdate=true;};
export const BI={toc:'bi',phuc:'bi',seed:7,da:'#efae7c',tocMau:'#17131a',mat:{mieng:'cuoiTo',nhin:[.1,0],may:.4}};
export const TREN='s .34,.8@-.45,.0,0:maylua();s .42,.85@.0,.05,.05:maylua();s .34,.8@.46,.0,0:maylua();s .24,.8@.80,.0,.05:maylua();s .24,.8@-.78,.0,.05:maylua();s .30@.12,.40,-.05:maylua();s .24@-.24,.34,-.05:maylua()';
// phông mẫu: chỉ hiện khi chụp ảnh mẫu
const PHONG={
 lang:'c .12,1.1,.16@-2.5,0,-2.2:go;s .75@-2.5,.8,-2.2:la;s .55@-2.0,.7,-2.4:la;b 1.6,1.0,1.1@2.3,0,-2.5:vua(#f2d9a0);x 1.3,-1.05,0,1.05,0,0,.62@2.3,1.0,-2.5:ngoi();b .34,.62,.05@2.3,0,-1.93:go;b 9,.18,.5@0,0,-3.4:la',
 pho:'b 1.7,2.0,1.0@-2.6,0,-2.7:vua(#f0c987);b 1.8,.12,1.2@-2.6,2.0,-2.7:gd;b .5,1.0,.05@-2.9,0,-2.19:go;b .55,.45,.05@-2.15,1.1,-2.19:kinh;b 1.6,2.4,1.0@-.85,0,-2.9:vua(#a9d3d9);b 1.7,.12,1.2@-.85,2.4,-2.9:gd;b .5,.45,.05@-.85,1.4,-2.39:kinh;b 1.7,1.8,1.0@.95,0,-2.8:vua(#f5b7a0);b 1.8,.12,1.2@.95,1.8,-2.8:gd;b .5,1.0,.05@.7,0,-2.29:go;b 1.6,2.3,1.0@2.7,0,-2.9:vua(#e9e0c8);b 1.7,.12,1.2@2.7,2.3,-2.9:gd;b .5,.45,.05@2.7,1.3,-2.39:kinh;b 9,.03,3@0,-.005,-.2:nhua()',
 phong:'b 7,3.0,.1@0,0,-1.9:vua(#f3dfb4);b 7,.16,.06@0,0,-1.83:go;b 7,.02,4.4@0,0,.2:san();b 1.0,.9,.05@-1.7,1.2,-1.83:go;b .86,.76,.06@-1.7,1.27,-1.82:#bfe6fa*;b .8,1.2,.4@1.9,0,-1.6:go;b .7,.03,.42@1.9,.6,-1.58:gd',
 bep:'b 7,3.0,.1@0,0,-1.9:gachmen();b 7,.02,4.4@0,0,.2:gachlat();b 3.4,.8,.7@1.4,0,-1.5:gs;b 3.5,.07,.75@1.4,.8,-1.5:da;c .24,.2@.7,.87,-1.5:bac;c .2,.26@1.6,.87,-1.5:gx',
 nui:'k 1.9,2.6,7@-2.6,0,-4.5:#7f9f86;k 2.3,3.4,7@.4,0,-5.4:#8fae9a;k 1.8,2.4,7@2.9,0,-4.4:#7f9f86;s .9,.4@-1.8,0,-2.9:la;s .7,.4@2.0,0,-2.7:la',
 truong:'b 6.6,2.2,.6@0,0,-3.0:vua(#f6d98a);b 6.8,.14,.8@0,2.2,-3.0:ngoi();b .55,.6,.05@-2.4,.9,-2.68:kinh n5,1.2,0,0;b 9,.03,3.4@0,-.005,-.4:gachdo()',
 dongruong:'b 10,.05,1.2@0,0,-2.2:#8fc95a;b 10,.05,1.0@0,0,-3.4:#a8d56a;k 1.8,1.8,7@-2.4,0,-5.2:#9fc0a8;k 2.2,2.4,7@1.6,0,-5.8:#8fb39c;c .05,.9@2.2,0,-1.8:go;b .7,.05,.05@2.2,.6,-1.8:go;s .16@2.2,.86,-1.8:rom()',
 sanbong:'b 10,.02,4@0,0,-.6:co();b .06,1.5,.06@-1.6,0,-2.4:#fff mx;b 3.26,.06,.06@0,1.5,-2.4:#fff;b 3.2,1.5,.01@0,0,-2.7:#ffffff^',
 votruong:'b 7,2.6,.1@0,0,-1.9:vua(#efe3c8);b 7,.02,4.4@0,0,.2:chieu;b .12,2.6,.12@-2.6,0,-1.8:gd;b .12,2.6,.12@2.6,0,-1.8:gd;b 5.3,.12,.12@0,2.3,-1.8:gd;p .7,1.0@0,1.1,-1.83:"VÕ|#a1121c|#fff6dc"',
};
const saoV=[];{const r=rng0(77);for(let i=0;i<90;i++)saoV.push([(r()-.5)*11,r()*7-1.6,-3-r()*3,.012+r()*.026]);}
const bien=q=>{const D=q.userData;if(!D.mg){D.mg=q.material;D.mb=Array.isArray(q.material)?q.material.map(m=>m.clone()):q.material.clone();}q.material=D.mb;const a=[].concat(D.mb),b=[].concat(D.mg);return a.map((m,i)=>{if(!D.dang){m.copy(b[i]);}return[m,b[i]];}).concat((D.dang=1,[]));};
const traLai=g=>{if(!g.userData.bd)return;g.userData.bd=0;g.traverse(q=>{const D=q.userData;if(D.mg){q.material=D.mg;D.dang=0;}});};
export class Kit{
 constructor(u,S){this.u=u;this.S=S;this.g=S.g;this.K=S.nho||(S.nho=new Map());this.i=0;}
 _(k,f){k=(this.i++)+k;let o=this.K.get(k);if(!o){o=f();this.K.set(k,o);}return o;}
 dat(o,x=0,y=0,z=0,k=1,ry=0,rx=0,rz=0){traLai(o);o.position.set(x,y,z);typeof k==='number'?o.scale.setScalar(max(k,.0001)):o.scale.set(...k);o.rotation.set(rx,ry,rz);this.g.add(o);return o;}
 d(s,...a){return this.dat(this._(s,()=>{const g=new THREE.Group();g.add(dung(s));return g;}),...a);}
 vat(t,...a){return this.dat(this._('v'+t,()=>{const g=new THREE.Group();g.add(vat(t));return g;}),...a);}
 // đồ vật được chỉnh theo chiều cao mong muốn
 vatC(t,cao,x,y,z,ry=0,rx=0,rz=0){const o=this._('c'+t,()=>{const g=new THREE.Group();g.add(vat(t));const b=new THREE.Box3().setFromObject(g);g.userData.h=Math.max(.01,b.max.y-b.min.y);return g;});return this.dat(o,x,y,z,cao/o.userData.h,ry,rx,rz);}
 canh(t){if(this.S.phim)return;if(t==='sao'){this.S.day=false;this.hat(90,'cau','#ffffff',(i)=>({p:saoV[i].slice(0,3),s:saoV[i][3]}));return;}if(t==='troi'){this.S.day=false;for(let i=0;i<5;i++)this.may(-3+i*1.5,[.2,2.0,-.3,1.8,.5][i],-2.4-i%2,.6+.2*(i%3));return;}this.d(PHONG[t].replace('chieu','tre()'));}
 nv(ai={},o={}){const p=this._('n'+(typeof ai==='string'?ai:o.khoa??''),()=>typeof ai==='string'?(VAI[ai]||SV[ai])():typeof ai==='function'?ai():vaiDien({...BI,...ai}));traLai(p.g);let r={};if(o.dt&&p.J?.than)r=DONGTAC[o.dt](p.J,o.t??this.u*2.2)||{};const the=typeof o.the==='string'?THE[o.the]:o.the;if(the)for(const q in the)p.J?.[q]?.rotation.set(...the[q]);if(r.cam&&typeof r.cam==='object'&&!o.cam)datMat(p,r.cam);const c=o.cam||(typeof r.cam==='string'&&r.cam);if(c)datMat(p,c);const k=o.k||1,ck=typeof k==='number'?k:k[1];typeof k==='number'?p.g.scale.setScalar(max(k,.001)):p.g.scale.set(...k);const a=o.r||0,X=(r.x||0)*ck,Z=(r.z||0)*ck;p.g.rotation.order='YXZ';p.g.rotation.set((o.rx||0)+(r.rx||0),a+(r.ry||0),(o.rz||0)+(r.rz||0));p.g.position.set((o.x||0)+X*cos(a)+Z*sin(a),(o.y||0)+(r.y||0)*ck,(o.z||0)-X*sin(a)+Z*cos(a));this.g.add(p.g);if(this.S.khongNguoi)p.g.visible=false;return p;}
 hat(n,geo,m,f,sd=1,o={}){const ma=o.mat||(o.vl?mat({color:'#ffffff',roughness:.7,...(o.op?{transparent:true,opacity:o.op}:{})}):sang('#ffffff',o.op??1,o.cong));const im=new THREE.InstancedMesh(GEO[geo]||geo,ma,n);let k=0;const M=Array.isArray(m)?m:null;for(let i=0;i<n;i++){const h=f(i,rng(sd*977+i*31+1));if(!h)continue;O.position.set(...h.p);const s=h.s??.05;typeof s==='number'?O.scale.setScalar(max(s,.0001)):O.scale.set(...s);O.rotation.set(...(h.r||[0,0,0]));O.updateMatrix();im.setMatrixAt(k,O.matrix);im.setColorAt(k,C.set(h.c||(M?M[i%M.length]:m)));k++;}im.count=k;im.castShadow=im.receiveShadow=!!o.vl;im.frustumCulled=false;this.g.add(im);return im;}
 q(m,x,y,z,R,o=1,cong=true){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:anhMem(m),transparent:true,opacity:kep(o),depthWrite:false,blending:cong?THREE.AdditiveBlending:THREE.NormalBlending,fog:false}));s.position.set(x,y,z);s.scale.setScalar(R*2);this.g.add(s);return s;}
 luoi(geo,m,x=0,y=0,z=0,o={}){const e=new THREE.Mesh(geo,typeof m==='string'?(o.vl?mat({color:m,roughness:o.nham??.7,...(o.op?{transparent:true,opacity:o.op}:{})}):sang(m,o.op??1,o.cong)):m);e.position.set(x,y,z);e.rotation.set(o.rx||0,o.ry||0,o.rz||0);if(o.k)typeof o.k==='number'?e.scale.setScalar(o.k):e.scale.set(...o.k);if(o.vl)e.castShadow=e.receiveShadow=true;this.g.add(e);return e;}
 vong(x,y,z,R,w,m,op=.9,o={}){return this.luoi(new THREE.TorusGeometry(max(R,.01),w,8,o.n||56,o.cung??PI*2),m,x,y,z,{op,...o});}
 dia(x,y,z,R,m,op=.5,o={}){return this.luoi(new THREE.CircleGeometry(max(R,.01),48),m,x,y,z,{op,rx:-PI/2,...o});}
 cau(x,y,z,R,m,op=.3,o={}){return this.luoi(new THREE.SphereGeometry(max(R,.01),32,20),m,x,y,z,{op,...o});}
 song(x,y,z,R,m,n=4,o={}){const M=Array.isArray(m)?m:[m];for(let i=0;i<n;i++){const t=(this.u*(o.v||1)+i/n)%1;this.vong(x+(o.dx||0)*t,y+(o.dy||0)*t,z+(o.dz||0)*t,(o.r0||.1)+t*R,(o.w||.03)*(1-t*.4),M[i%M.length],(o.op||.95)*(1-t**2.2),{rx:o.rx??PI/2,ry:o.ry||0,cung:o.cung,rz:o.rz||0});}}
 khoi(x,y,z,o={}){const n=o.n||16,D=o.d||[0,1,0];for(let i=0;i<n;i++){const r=rng(i+(o.sd||3)),t=(this.u*(o.v||1)+r())%1,a=r()*6.28,L=(o.cao||1.2)*t,R=(o.R||.2)*(.4+t);this.q(Array.isArray(o.m)?o.m[i%o.m.length]:o.m||'#ffffff',x+D[0]*L+cos(a)*R*r(),y+D[1]*L+(o.phang?0:sin(a)*R*.3),z+D[2]*L+sin(a)*R*r(),(o.s||.2)*(.6+t*1.3),(o.op||.8)*(1-t)*min(1,t*7),!!o.cong);}}
 puff(t,x,y,z,o={}){if(t<=0||t>=1)return;const M=o.m||'#e9dcc0';this.hat(o.n||26,'puff',M,(i,r)=>{const a=r()*6.28,k=.35+r()*.65,e=1-(1-t)**2.4;return{p:[x+cos(a)*(o.R||.8)*k*e,y+.06+(o.cao??.6)*e*(.2+r()*.9),z+sin(a)*(o.R||.8)*k*e],s:(.09+r()*.12)*(o.s||1)*(.5+e*1.1)*(1-t*.35),c:mix(Array.isArray(M)?M[i%M.length]:M,'#ffffff',r()*.35)};},o.sd||4,{mat:new THREE.MeshStandardMaterial({roughness:1,transparent:true,opacity:.94*(1-t*t*.8)})});}
 lua(x,y,z,k=1,o={}){const u=this.u,M=o.m||['#ff5a1e','#ff9a1e','#ffe24a'];[[15,.30,1.5],[11,.20,1.15],[7,.11,.75]].forEach(([n,R,h],j)=>this.hat(n,'non',M[j],(i,r)=>{const a=i/n*6.283+r(),q=R*(.2+r()*.8),f=.75+.35*sin(u*32+i*2.1);return{p:[x+cos(a)*q*k,y,z+sin(a)*q*k+j*.04*k],s:[(.09+r()*.06)*k,h*f*k*(1-q/R*.5)*.5,(.09+r()*.06)*k],r:[.10*sin(u*20+i)+(o.rx||0),0,.14*sin(u*17+i*3)-cos(a)*.15+(o.rz||0)]};},j+1,{op:.95}));this.q(M[1],x,y+.5*k,z,.95*k,.75);}
 phut(a,b,o={}){const A=V(...a),D=V(...b).sub(A),M=Array.isArray(o.m)?o.m:[o.m||'#ff9a1e'];this.hat(o.n||40,o.geo||'cau',M,(i,r)=>{const t=(this.u*(o.v||2)+r())%1,q=(o.w0||.02)+(o.w||.25)*t,g=r()*6.28,k=sqrt(r());const p=A.clone().addScaledVector(D,t);return{p:[p.x+cos(g)*q*k*.4,p.y+sin(g)*q*k-(o.roi||0)*t*t,p.z+cos(g)*q*k],s:(o.s||.05)*(o.to?.4+t*1.2:1-t*.5),r:[i,t*9,i*2]};},o.sd||6,{op:o.op||.92,cong:o.cong,vl:o.vl});}
 giot(x,y,z,o={}){this.hat(o.n||44,o.geo||'cau',o.m||['#8fd6f5','#cfeefc','#5ab8ea'],(i,r)=>{const t=(this.u*(o.v||1.2)+r())%1,a=(o.a0||0)+r()*(o.goc||6.28),q=(.3+r()*.7)*(o.R||.8),h=(o.cao||1.2)*(.6+r()*.6);const Y=y+4*h*t*(1-t);if(Y<0)return null;return{p:[x+cos(a)*q*t,Y,z+sin(a)*q*t],s:(o.s||.045)*(1-t*.4),r:[i,t*8,i]};},o.sd||5,{op:o.op||.95,vl:o.vl});}
 mua(m='#dff0ff',o={}){this.hat(o.n||240,'khoi',m,(i,r)=>{const x=(o.x||0)+(r()-.5)*(o.R||4.4),z=(r()-.5)*3+(o.z||0),t=(this.u*(o.v||2.2)+r())%1,y=(o.cao||3)*(o.len?t:1-t);if(o.tranh&&o.tranh(x,y,z))return null;return{p:[x+(o.xien||0)*y,y,z],s:o.s||[.012,.20,.012],r:[0,0,o.nghieng||0]};},o.sd||2,{op:o.op||.8});}
 roi(n,geo,m,s,o={}){this.hat(n,geo,m,(i,r)=>{const t=(this.u*(o.v||.8)+r())%1,cao=o.cao||2.8;return{p:[(o.x||0)+(r()-.5)*(o.R||3.8)+.22*sin(t*8+i),(o.y||0)+cao*(o.len?t:1-t)+.02,(o.z||0)+(r()-.5)*(o.Rz||2.4)],s:Array.isArray(s)?s:s*(.7+r()*.6),r:[sin(t*9+i)*1.2,t*8+i,cos(t*7+i)]};},o.sd||7,{vl:o.vl??true,op:o.op});}
 kim(x,y,z,R,n=16,m='#fff0a0',o={}){this.hat(n,'tam',m,(i,r)=>{const t=(this.u*(o.v||1)+r())%1,a=r()*6.28+(o.xoay||0)*this.u*6.28,q=R*(.45+r()*.75);return{p:[x+cos(a)*q,y+(r()-.5)*R*(o.h||1.6)+(o.len||0)*t,z+sin(a)*q*.6+(o.z||0)],s:(o.s||.055)*sin(t*PI),r:[0,t*5,i]};},o.sd||8);}
 tia(a,b,m,w=.05,op=.9,o={}){const A=V(...a),B=V(...b),L=A.distanceTo(B);if(L<.001)return;const e=new THREE.Mesh(new THREE.CylinderGeometry(o.w1??w,w,L,12,1,true),sang(m,op,o.cong));e.position.copy(A).add(B).multiplyScalar(.5);e.quaternion.setFromUnitVectors(V(0,1,0),B.clone().sub(A).normalize());this.g.add(e);return e;}
 laze(a,b,m,w=.05){this.tia(a,b,m,w*2.4,.35,{cong:1});this.tia(a,b,m,w,.95);this.tia(a,b,'#ffffff',w*.42,1);}
 set(a,b,o={}){const r=rng(floor(this.u*30)+(o.sd||3)),n=o.n||8,P=Array.from({length:n+1},(_,i)=>{const t=i/n,q=i&&i<n?(o.k||.3):0;return[tron(a[0],b[0],t)+(r()-.5)*q,tron(a[1],b[1],t)+(r()-.5)*q*.4,tron(a[2],b[2],t)+(r()-.5)*q*.5];});for(let i=1;i<=n;i++){this.tia(P[i-1],P[i],o.m||'#8ff0ff',(o.w||.035)*1.5,.7);this.tia(P[i-1],P[i],'#ffffff',(o.w||.035)*.6,1);}}
 ong(P,w,m,o={}){if(P.length<2)return;const L=P.map(p=>Array.isArray(p)?V(...p):p);return this.luoi(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L,o.kin),o.n||Math.max(12,L.length*4),max(w,.002),8,!!o.kin),m,0,0,0,{vl:!o.sang,op:o.op,cong:o.cong,nham:o.nham});}
 bun(P,w=.03,o={}){return this.ong(P,w,'#fffaf0',{nham:.35,...o});}
 gio(n=7,m='#ffffff',o={}){for(let i=0;i<n;i++){const r=rng(i+(o.sd||3)),y=(o.y0??.2)+((i+.5)/n)*((o.y1??2.2)-(o.y0??.2)),x0=(o.x0??-2.4)+((this.u*(o.v||1.5)+r())%1)*(o.D||2.6),L=(o.L||1.1)+r()*.7,z=(r()-.4)*(o.Z||.9)+(o.z??-.55),P=[];for(let k=0;k<=14;k++){const t=k/14;P.push([(o.nguoc?-1:1)*(x0+t*L),y+.06*sin(t*7+i)+(o.doc||0)*t,z]);}if(i%2)for(let k=1;k<=9;k++){const a=k/9*4.6;P.push([(o.nguoc?-1:1)*(x0+L+.16*sin(a)),y+(o.doc||0)+.16-.16*cos(a)+.06*sin(7+i),z]);}this.ong(P,o.w||.018,m,{sang:1,op:o.op||.85});}}
 loc(x,y,z,o={}){const n=o.n||9,H=o.cao||2.2,M=o.m||'#ffffff';for(let i=0;i<n;i++){const t=(i+.5)/n,R=(o.r0||.12)+((o.R||.8)-(o.r0||.12))*(o.nguoc?1-t:t)**1.2,a=this.u*(o.v||12)+i*1.1;this.vong(x+.08*sin(a*.6+i)*(o.lac??1),y+H*t,z+.08*cos(a*.6+i),R,(o.w||.03)*(.7+t*.6),Array.isArray(M)?M[i%M.length]:M,o.op||.8,{rx:PI/2+.12*sin(a),rz:a,cung:4.6});}}
 chu(t,x,y,z,co=.6,m='#ffd23e',o={}){const c=this._('chu'+t+m,()=>chu3D(t,m,{co:1,day:o.day||.2,long:o.long}));return this.dat(c,x,y,z,co*(o.k??1),o.ry||0,o.rx||0,o.rz||0);}
 bang(t,x,y,z,w,h,fg='#14233a',bg='#fff8e6',o={}){const g=this._('b'+t+w+h,()=>{const g=new THREE.Group();g.add(dung(`b ${w+.06},${h+.06},.03@0,${(-(h+.06)/2).toFixed(3)},-.025,.02:${o.vien||mix(bg,'#000000',.35)};p ${w},${h}@0,${(-h/2).toFixed(3)},0:"${t}|${fg}|${bg}"`));return g;});return this.dat(g,x,y,z,o.k??1,o.ry||0,o.rx||0,o.rz||0);}
 may(x,y,z,k=.5,ry=0){return this.d(TREN,x,y,z,k,ry);}
 dauhoi(t,x,y,z,co=.5,m='#ffb23e',o={}){return this.chu(t,x,y,z,co,m,{long:'#fff',...o});}
 // làm mờ, phát sáng cả một nhân vật hoặc đồ vật; lần đặt sau tự trả về vật liệu gốc
 mo(o,a){const g=o.g||o;g.userData.bd=1;g.traverse(q=>{if(q.isMesh)for(const[b,g0]of bien(q)){b.transparent=true;b.opacity=kep(a)*(g0.opacity??1);b.depthWrite=a>.5;}});return o;}
 sg(o,m,k){const g=o.g||o;g.userData.bd=1;g.traverse(q=>{if(q.isMesh)for(const[b]of bien(q))if('emissive' in b){b.emissive=new THREE.Color(m);b.emissiveIntensity=max(0,k);}});return o;}
 to(o,m){const g=o.g||o;const M=mat({color:m,roughness:.6});g.traverse(q=>{if(q.isMesh){if(!q.userData.m0)q.userData.m0=q.material;q.material=m?M:q.userData.m0;}});return o;}
 den(m,x,y,z,k=9,R=6){const l=new THREE.PointLight(m,k,R,1.6);l.position.set(x,y,z);this.g.add(l);return l;}
 tai(p,j,x=0,y=0,z=0){p.g.updateMatrixWorld(true);const v=p.J[j].localToWorld(V(x,y,z));return[v.x,v.y,v.z];}
 lop(f){this.S.lop=f;}
}
// khai báo một món: thời lượng, màu nền, khung nhìn [x0,y0,x1,y1], hàm vẽ
export const hu=(giay,nen,box,ve,o={})=>({giay,nen,...o,ve(u,S){S.box=[[box[0]*1.04-.04,box[1]-.03,-.4],[box[2]*1.04+.04,box[3]*1.04+.14,.4]];if(o.goc)S.goc=o.goc;ve(new Kit(u,S),u,S);}});
