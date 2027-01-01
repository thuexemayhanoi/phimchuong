// Làng Chưởng: khung người riêng. Đầu to tròn, có mũi, mắt hạt nhãn, mày bút lông, áo vạt chéo xòe, tay áo loe, chân ngắn.
import {THREE,cv,tex,mat,mix,rng,dung,vl,chuVua,RB} from '../loi.js';
import {nguoi,vai} from '../nguoi.js';
import {TOC} from '../nhan-vat.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {THREE,cv,tex,mat,mix,rng,dung,vl,chuVua,RB,vai,TOC};
export const V3=(...a)=>new THREE.Vector3(...a);
export const M=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o;};
// hộp bo, đáy rộng hơn đỉnh k lần
export const thuon=(w,h,d,r,kx=1,kz=kx,cong=1.2)=>{const g=RB(w,h,d,r,6),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=(h/2-p.getY(i))/h,f=Math.pow(Math.max(0,t),cong);p.setX(i,p.getX(i)*(1+(kx-1)*f));p.setZ(i,p.getZ(i)*(1+(kz-1)*f));}return g;};
// ống thuôn theo đường cong: râu, lông mày, đuôi
export const ong=(pts,r,k=t=>1-t*.85,n=48)=>{const c=new THREE.CatmullRomCurve3(pts.map(p=>V3(...p)),false,'catmullrom',.5),g=new THREE.TubeGeometry(c,n,r,12),p=g.attributes.position,q=V3();for(let i=0;i<=n;i++){c.getPointAt(i/n,q);const f=k(i/n);for(let j=0;j<=12;j++){const a=i*13+j;p.setXYZ(a,q.x+(p.getX(a)-q.x)*f,q.y+(p.getY(a)-q.y)*f,q.z+(p.getZ(a)-q.z)*f);}}g.computeVertexNormals();return g;};
const N1='#1b1013';
// nét bút lông: dày đầu, vút đuôi
const but=(x,a,b,c,w,m)=>{x.fillStyle=m;x.beginPath();const n=26,U=[],D=[];for(let i=0;i<=n;i++){const t=i/n,q=1-t,X=q*q*a[0]+2*q*t*b[0]+t*t*c[0],Y=q*q*a[1]+2*q*t*b[1]+t*t*c[1],dx=2*q*(b[0]-a[0])+2*t*(c[0]-b[0]),dy=2*q*(b[1]-a[1])+2*t*(c[1]-b[1]),L=Math.hypot(dx,dy)||1,k=w*(Math.sin(Math.min(1,t*3.2)*1.571)*.35+.65)*Math.pow(1-t,.55)+1.5;U.push([X-dy/L*k,Y+dx/L*k]);D.unshift([X+dy/L*k,Y-dx/L*k]);}[...U,...D].forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fill();};
export const MATLC=(o={})=>{const e={mat:1,nhin:[0,0],to:1,may:0,ng:0,day:26,mauMay:N1,mieng:'cuoi',ma:1,nep:0,...o};
 return cv(1024,1024,(x,W)=>{const cy=540,dx=196;
 for(const s of[-1,1]){const X=W/2+s*dx,i=s<0?0:1,mo=Array.isArray(e.mat)?e.mat[i]:e.mat;
  if(e.ma){const g=x.createRadialGradient(X+s*66,712,6,X+s*66,712,88);g.addColorStop(0,`rgba(240,84,66,${.42*e.ma})`);g.addColorStop(1,'rgba(240,84,66,0)');x.fillStyle=g;x.fillRect(X+s*66-90,622,180,180);}
  if(mo==='^'||mo==='v'){const d=mo==='^'?-1:1;x.strokeStyle=N1;x.lineWidth=30;x.lineCap='round';x.beginPath();x.moveTo(X-92,cy-d*26);x.quadraticCurveTo(X,cy+d*92,X+92,cy-d*26);x.stroke();}
  else{const rx=100*e.to,ry=122*e.to;x.save();x.beginPath();x.ellipse(X,cy,rx,ry,0,0,7);x.clip();x.fillStyle='#fffdf7';x.fillRect(X-rx,cy-ry,rx*2,ry*2);
   const px=X+e.nhin[0]*46,py=cy+e.nhin[1]*46+6,pk=e.ti||1;const g=x.createLinearGradient(0,py-90,0,py+92);g.addColorStop(0,'#120a0c');g.addColorStop(.6,'#2a1614');g.addColorStop(1,'#7a4422');x.fillStyle=g;x.beginPath();x.ellipse(px,py,70*pk,92*pk,0,0,7);x.fill();
   x.fillStyle='#fff';x.beginPath();x.ellipse(px-24*pk,py-38*pk,25*pk,32*pk,.3,0,7);x.fill();x.globalAlpha=.8;x.beginPath();x.arc(px+26*pk,py+40*pk,11*pk,0,7);x.fill();x.globalAlpha=1;
   const top=cy-ry+(1-mo)*2*ry;if(mo<1){x.fillStyle=e.mi||'#d99a6c';x.fillRect(X-rx,cy-ry-4,rx*2,(1-mo)*2*ry+4);}x.fillStyle='rgba(50,20,16,.18)';x.fillRect(X-rx,top,rx*2,24);x.restore();
   x.strokeStyle=N1;x.lineCap='round';x.lineWidth=26;x.beginPath();if(mo<1){x.moveTo(X-rx*.98,top+4);x.lineTo(X+rx*.98,top+4);}else{x.moveTo(X-s*rx*.86,cy-ry*.55);x.quadraticCurveTo(X-s*rx*.4,cy-ry*1.08,X+s*rx*.3,cy-ry*.98);x.quadraticCurveTo(X+s*rx*.86,cy-ry*.84,X+s*rx*1.16,cy-ry*.40);}x.stroke();
   x.lineWidth=9;x.strokeStyle='rgba(60,28,20,.45)';x.beginPath();x.ellipse(X,cy,rx,ry,0,.35,2.8);x.stroke();}
  if(e.quang){x.strokeStyle=e.quang>1?'rgba(88,44,78,.66)':'rgba(120,70,90,.42)';x.lineWidth=e.quang>1?26:15;x.beginPath();x.ellipse(X,cy+34,106,122,0,.5,2.64);x.stroke();}
  if(e.day>0){const mk=Array.isArray(e.may)?e.may[i]:e.may,ng=Array.isArray(e.ng)?e.ng[i]:e.ng;const y0=cy-176-mk*46;but(x,[X-s*96,y0+ng*62],[X+s*6,y0-46-ng*10],[X+s*132,y0+18-ng*56],e.day,e.mauMay);}}
 if(e.nep){x.strokeStyle='rgba(120,60,36,.42)';x.lineWidth=11;x.lineCap='round';for(let k=0;k<e.nep;k++){x.beginPath();x.moveTo(W/2-120+k*18,236-k*44);x.quadraticCurveTo(W/2,214-k*44,W/2+120-k*18,236-k*44);x.stroke();}for(const s of[-1,1]){x.beginPath();x.moveTo(W/2+s*330,470);x.lineTo(W/2+s*386,440);x.moveTo(W/2+s*334,512);x.lineTo(W/2+s*392,512);x.stroke();}}
 const my=822,c=W/2;x.lineCap='round';x.lineJoin='round';const ST=(w=22)=>{x.strokeStyle=e.son||'#4a1a14';x.lineWidth=w;};
 const hop=(w,h,o2={})=>{x.save();x.beginPath();x.moveTo(c-w,my-h*.42);x.quadraticCurveTo(c,my-h*.22,c+w,my-h*.42);x.quadraticCurveTo(c+w*.9,my+h*.62,c,my+h*.64);x.quadraticCurveTo(c-w*.9,my+h*.62,c-w,my-h*.42);x.closePath();x.fillStyle='#6b1518';x.fill();x.clip();x.fillStyle='#fffdf4';x.fillRect(c-w,my-h*.5,w*2,h*.36);if(o2.vang){x.fillStyle='#ffc62e';x.fillRect(c+w*.12,my-h*.5,w*.34,h*.40);}if(o2.sun){x.fillStyle='#6b1518';x.fillRect(c-w*.28,my-h*.5,w*.30,h*.4);}x.fillStyle='#ef6d66';x.beginPath();x.ellipse(c,my+h*.66,w*.62,h*.36,0,0,7);x.fill();x.restore();ST(15);x.beginPath();x.moveTo(c-w*1.06,my-h*.46);x.quadraticCurveTo(c,my-h*.22,c+w*1.06,my-h*.46);x.stroke();};
 ({cuoi(){ST();x.beginPath();x.moveTo(c-88,my-18);x.quadraticCurveTo(c,my+58,c+88,my-18);x.stroke();},toe(){hop(150,150);},hoe(){hop(150,150,{sun:1});},vang(){hop(140,128,{vang:1});},
  lech(){ST();x.beginPath();x.moveTo(c-70,my+16);x.quadraticCurveTo(c+30,my+34,c+110,my-40);x.stroke();x.lineWidth=14;x.beginPath();x.moveTo(c+92,my-60);x.quadraticCurveTo(c+126,my-46,c+120,my-18);x.stroke();},
  het(){x.fillStyle='#6b1518';x.beginPath();x.ellipse(c,my+18,116,128,0,0,7);x.fill();x.save();x.clip();x.fillStyle='#fffdf4';x.beginPath();x.roundRect(c-78,my-128,156,56,14);x.fill();x.fillStyle='#ef6d66';x.beginPath();x.ellipse(c,my+124,82,58,0,0,7);x.fill();x.restore();ST(14);x.beginPath();x.ellipse(c,my+18,116,128,0,0,7);x.stroke();},
  meo(){ST();x.beginPath();x.moveTo(c-100,my+14);x.bezierCurveTo(c-60,my-34,c-34,my+44,c,my+4);x.bezierCurveTo(c+34,my-34,c+60,my+44,c+100,my);x.stroke();},
  mim(){ST();x.beginPath();x.moveTo(c-74,my+20);x.quadraticCurveTo(c,my-22,c+74,my+20);x.stroke();},thang(){ST();x.beginPath();x.moveTo(c-64,my+4);x.lineTo(c+64,my+4);x.stroke();},
  o(){x.fillStyle='#6b1518';x.beginPath();x.ellipse(c,my+10,40,50,0,0,7);x.fill();ST(12);x.stroke();},khong(){},
 })[e.mieng]();});};
// cổ áo vạt chéo, có viền và dấu ấn vuông
export const giao=(vien,lot='#f7f0df',o={})=>(x,W,H)=>{const w=o.w||58;const day=(a,b,c2,m,k)=>{x.strokeStyle=m;x.lineWidth=k;x.lineCap='butt';x.beginPath();x.moveTo(...a);x.quadraticCurveTo(...b,...c2);x.stroke();};
 x.fillStyle=o.da||lot;x.beginPath();x.moveTo(W*.30,-10);x.lineTo(W*.70,-10);x.lineTo(W*.5,H*.34);x.fill();
 day([W*.24,-20],[W*.36,H*.20],[W*.56,H*.40],lot,w+22);day([W*.24,-20],[W*.36,H*.20],[W*.58,H*.42],vien,w);
 day([W*.76,-20],[W*.62,H*.30],[W*.14,H*1.02],lot,w+24);day([W*.76,-20],[W*.62,H*.30],[W*.14,H*1.02],vien,w);
 if(o.ve)o.ve(x,W,H);};
export const an=(chu,X=.76,Y=.62,s=112)=>(x,W,H)=>{x.save();x.translate(W*X,H*Y);x.rotate(.06);x.fillStyle='#c22a22';x.beginPath();x.roundRect(-s/2,-s/2,s,s,14);x.fill();x.strokeStyle='#fff1d8';x.lineWidth=6;x.beginPath();x.roundRect(-s/2+9,-s/2+9,s-18,s-18,8);x.stroke();chuVua(x,chu,0,6,s*.72,s*.62,'#fff1d8');x.restore();};
export const vaCheo=(m,L)=>(x,W,H)=>{for(const[X,Y,s,a]of L){x.save();x.translate(W*X,H*Y);x.rotate(a);x.fillStyle=m;x.fillRect(-s/2,-s/2,s,s);x.strokeStyle='#fff1d8';x.lineWidth=5;x.setLineDash([13,9]);x.strokeRect(-s/2+6,-s/2+6,s-12,s-12);x.restore();}};
// khối bầu vuông mềm (bụng, tạp dề): e nhỏ thì vuông hơn
export const bau=(w,h,d,e=.62,o=[0,Math.PI*2,0,Math.PI])=>{const g=new THREE.SphereGeometry(1,56,36,...o),p=g.attributes.position,q=(v,k)=>Math.sign(v)*Math.pow(Math.abs(v),k);for(let i=0;i<p.count;i++)p.setXYZ(i,q(p.getX(i),e)*w/2,q(p.getY(i),e)*h/2,q(p.getZ(i),e)*d/2);g.computeVertexNormals();const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*2);return g;};
// bàn tay to xòe, lòng bàn tay quay về -z của khớp bàn tay
export const xoe=(m,k=1)=>{const g=new THREE.Group();g.add(M(RB(.27,.25,.115,.055,5),m,0,-.15,0));[[-.098,.145,.10],[-.033,.175,.03],[.033,.170,-.03],[.098,.135,-.10]].forEach(([x,l,z])=>{const f=M(RB(.060,l,.088,.028,4),m,x,-.255-l/2,0);f.rotation.z=-z;g.add(f);});const t=M(RB(.072,.17,.092,.032,4),m,.175,-.17,0);t.rotation.z=.75;g.add(t);g.scale.setScalar(k);return g;};
export const DE={v:null},NHE={v:0};
const kNhe=new Map();const nho=(k,f)=>{if(!kNhe.has(k))kNhe.set(k,f());return kNhe.get(k);};const thuC=(c,s)=>cv(s,s,x=>x.drawImage(c,0,0,s,s));
// gộp cả nhóm tĩnh thành ít lưới theo vật liệu (dùng cho đám đông)
export function gopTinh(g){g.updateMatrixWorld(true);const iv=new THREE.Matrix4().copy(g.matrixWorld).invert(),L=new Map();g.traverse(m=>{if(!m.isMesh||!m.visible)return;const T=new THREE.Matrix4().multiplyMatrices(iv,m.matrixWorld);const day=(ge,mt)=>{let q=ge.index?ge.toNonIndexed():ge.clone();for(const a in q.attributes)if(!['position','normal','uv'].includes(a))q.deleteAttribute(a);if(!q.attributes.uv)q.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(q.attributes.position.count*2),2));if(!q.attributes.normal)q.computeVertexNormals();q.morphAttributes={};q.applyMatrix4(T);if(T.determinant()<0){for(const a in q.attributes){const A=q.attributes[a],n=A.itemSize;for(let i=0;i<A.count;i+=3)for(let k=0;k<n;k++){const t=A.array[(i+1)*n+k];A.array[(i+1)*n+k]=A.array[(i+2)*n+k];A.array[(i+2)*n+k]=t;}}}if(!L.has(mt))L.set(mt,[]);L.get(mt).push(q);};
 if(Array.isArray(m.material)){const ge=m.geometry.index?m.geometry.toNonIndexed():m.geometry;const gr=m.geometry.groups;for(const r of gr){const q=new THREE.BufferGeometry();for(const a of['position','normal','uv']){const A=ge.attributes[a];q.setAttribute(a,new THREE.BufferAttribute(A.array.slice(r.start*A.itemSize,(r.start+r.count)*A.itemSize),A.itemSize));}day(q,m.material[r.materialIndex]);}}else day(m.geometry,m.material);});
 const G=new THREE.Group();for(const[mt,Q]of L){const o=new THREE.Mesh(mergeGeometries(Q),mt);o.castShadow=!mt.transparent;o.receiveShadow=true;G.add(o);Q.forEach(q=>q.dispose());}return G;}
// biến thể: dựng lại nhân vật với vài thông số ghi đè
export const bienThe=(f,v)=>()=>{DE.v=v;try{return f();}finally{DE.v=null;}};
export function nguoiLC(o={}){if(DE.v){const v=DE.v;DE.v=null;const{mat:m,dauCong,thanCong,the,locThem,...r}=v;o={...o,...r};if(m)o.mat={...o.mat,...m};if(the)o.the={...o.the,...the};if(dauCong)o.dauThem=[r.dauThem??o.dauThem,dauCong].filter(Boolean).join(';');if(thanCong)o.thanThem=[r.thanThem??o.thanThem,thanCong].filter(Boolean).join(';');}
 const c={da:'#eeb083',ao:'#8a5a34',vien:'#4a2c1a',lot:'#f7f0df',quan:'#5a4a3a',dai:'#c9402f',tocMau:'#1a1416',toc:'tóc búi cao',giay:'#2a2226',tay:1,vat:.26,map:1,dau:1.17,ti:1,mui:.05,...o};
 const g=new THREE.Group(),J={},Nh=(n,p,x,y,z)=>{const q=new THREE.Group();q.position.set(x,y,z);p.add(q);J[n]=q;return q;};
 const N=NHE.v;let da,aM,aT,aV,aVT,qM,dM,lM;if(N){da=nho('da'+c.da,()=>mat({color:c.da,roughness:.6}));aM=vl(c.ao+'%');aT=nho('at'+[c.ao,c.vien,c.lot,c.ve?(c.veK||Math.random()):0,c.nguc],()=>mat({map:tex(thuC(vai(c.ao,giao(c.vien,c.lot,{ve:c.ve,da:c.nguc}),6),200)),roughness:.88}));aV=aVT=aM;qM=vl(c.quan+'%');dM=vl((c.dai==='khong'?c.vien:c.dai)+'%');lM=vl(mix(c.ao,'#1a0e08',.55)+'%');}else{da=mat({color:c.da,roughness:.6,...(c.daO||{})});aM=mat({map:tex(vai(c.ao,c.veLung,5)),roughness:.88});aT=mat({map:tex(vai(c.ao,giao(c.vien,c.lot,{ve:c.ve,da:c.nguc}),6)),roughness:.88});aV=mat({map:tex(vai(c.ao,(x,W,H)=>{x.fillStyle=c.vien;x.fillRect(0,H*.84,W,H*.16);x.fillStyle=mix(c.ao,'#000000',.28);c.veVat?.(x,W,H);},8)),roughness:.88});aVT=mat({map:tex(vai(c.ao,(x,W,H)=>{x.fillStyle=c.vien;x.fillRect(0,H*.84,W,H*.16);x.beginPath();x.moveTo(W*.36,0);x.lineTo(W*.44,0);x.lineTo(W*.30,H);x.lineTo(W*.20,H);x.fill();c.veVat?.(x,W,H);},8)),roughness:.88});qM=mat({map:tex(vai(c.quan,null,11)),roughness:.9});dM=mat({map:tex(vai(c.dai,null,3)),roughness:.8});lM=mat({color:mix(c.ao,'#1a0e08',.55),roughness:.95});}
 const B=c.map,hong=Nh('hong',g,0,.40,0),than=Nh('than',hong,0,0,0);
 if(c.bung){const t=aT.map.clone();t.needsUpdate=true;than.add(M(bau(.58*B,.56,.50*B,.60),mat({map:t,roughness:.88}),0,.215,.025));}else than.add(M(thuon(.45*B,.46,.31*B,.10,1.16,1.12),[aM,aM,aM,aM,aT,aM],0,.245,0));
 const dy=.045;if(c.dai!=='khong'){than.add(M(RB(.545*B,.105,.375*B,.045,4),dM,0,dy,0));than.add(M(RB(.11,.11,.07,.03,3),dM,.13*B,dy,.20*B));for(const[a,l]of[[-.16,.24],[.20,.19]]){const t=M(RB(.062,l,.022,.008,2),dM,.13*B+a*.18,dy-.05-l/2,.215*B);t.rotation.set(-.14,0,a);than.add(t);}}
 if(c.vat){than.add(M(thuon(.53*B,c.vat,.365*B,.07,1.26,1.22,1),[aV,aV,lM,lM,aVT,aV],0,-c.vat/2+.02,0));}
 for(const s of[-1,1]){const k=s<0?'P':'T',h=Nh('chan'+k,hong,s*.125*Math.sqrt(B),-.02,0);h.add(M(RB(.21,.24,.24,.06,4),qM,0,-.09,0));const go=Nh('goi'+k,h,0,-.19,0);go.add(M(thuon(.19,.15,.20,.05,.92),c.dat?da:qM,0,-.04,0));
  const f=new THREE.Group();f.position.set(0,-.145,.035);go.add(f);J['giay'+k]=f;
  if(c.dep==='dat')f.add(M(RB(.205,.09,.30,.045,4),da,0,0,.02));else if(c.dep==='guoc'){f.add(M(RB(.215,.05,.33,.02,3),vl('gs'),0,-.022,.02));f.add(M(RB(.20,.075,.27,.035,4),da,0,.025,.02));f.add(M(RB(.222,.055,.10,.02,3),vl('#33241c%'),0,.045,.09));}
  else{f.add(M(RB(.225,.036,.335,.016,3),vl('#f4ecd8'),0,-.030,.02));f.add(M(RB(.21,.115,.31,.05,5),(N?vl(c.giay+'%'):mat({color:c.giay,roughness:.85})),0,.025,.018));if(c.ung)go.add(M(RB(.215,.15,.225,.04,4),mat({color:c.giay,roughness:.4}),0,-.06,0));}}
 for(const s of[-1,1]){const k=s<0?'P':'T',v=Nh('vai'+k,than,s*(.265*B+.02),.40,0);v.add(M(thuon(.175,.25,.205,.075,1.08),c.tay?aM:(c.tay===0?da:aM),0,-.085,0));if(!c.tay)v.add(M(RB(.20,.10,.225,.05,4),aM,0,-.01,0));
  const kh=Nh('khuyu'+k,v,0,-.185,0);if(c.tay){const r=c.loe??1.42;kh.add(M(thuon(.18,.215,.205,.05,r,r*.96),[aM,aM,aM,lM,aM,aM],0,-.085,0));kh.add(M(RB(.18*r*1.0,.042,.205*r*.97,.018,3),N?vl(c.vien+'%'):mat({map:tex(vai(c.vien,null,4)),roughness:.88}),0,-.178,0));}else kh.add(M(RB(.145,.21,.16,.05,4),da,0,-.085,0));
  const b=Nh('ban'+k,kh,0,-.205,0),q=c['to'+k]||1;const bd=c['da'+k]?mat({color:c['da'+k],roughness:.55}):da;const bg=new THREE.Group();bg.scale.setScalar(q);b.add(bg);if(c['xoe'+k]){bg.scale.setScalar(1);const h=xoe(bd,q);if(s<0)h.scale.x*=-1;bg.add(h);J['bg'+k]=bg;continue;}bg.add(M(RB(.155,.145,.165,.058,5),bd,0,-.05,0));const ng=M(RB(.056,.10,.066,.025,3),bd,-s*.088,-.032,.045);ng.rotation.z=-s*.5;bg.add(ng);J['bg'+k]=bg;}
 const co=Nh('co',than,0,.47,0);co.add(M(RB(.19,.09,.17,.03,3),da,0,.0,0));const D=Nh('dau',co,0,.02,0);D.scale.setScalar(c.dau);
 const HW=.66,HH=.58,HD=.56,hg=RB(HW,HH,HD,.185,10);D.add(M(hg,da,0,HH/2,0));
 {const p=hg.attributes.position,n=hg.attributes.normal,ix=hg.index,P=[],Q=[],U=[],T=ix?ix.count:p.count;for(let i=0;i<T;i+=3){const t=[0,1,2].map(k=>ix?ix.getX(i+k):i+k);if(t.every(a=>n.getZ(a)>.10))for(const a of t){P.push(p.getX(a)*1.003,p.getY(a)*1.003,p.getZ(a)*1.004);Q.push(n.getX(a),n.getY(a),n.getZ(a));U.push(p.getX(a)/HW+.5,p.getY(a)/HH+.5);}}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(Q,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));const f=new THREE.Mesh(q,new THREE.MeshPhysicalMaterial({map:tex(N?thuC(MATLC({mi:mix(c.da,'#a85a3a',.28),...c.mat}),360):MATLC({mi:mix(c.da,'#a85a3a',.28),...c.mat})),transparent:true,roughness:.7,specularIntensity:.2,envMapIntensity:.25,polygonOffset:true,polygonOffsetFactor:-2}));f.position.y=HH/2;f.receiveShadow=true;D.add(f);J.matLC=f;}
 if(c.mui)D.add(M(new THREE.SphereGeometry(c.mui,24,18).scale(1.12,.86,.9),nho('mui'+c.da+(c.muiDo??.22),()=>mat({color:mix(c.da,'#e0664a',c.muiDo??.22),roughness:.55})),0,.205,HD/2+c.mui*.34));
 for(const s of[-1,1]){D.add(M(RB(.075,.15,.12,.035,4),da,s*(HW/2+.018),.245,-.01));}
 if(c.toc){const q=nguoi({toc:typeof c.toc==='function'?c.toc:TOC[c.toc],tocMau:c.tocMau,seed:c.seed||7}).J.toc;D.add(q);J.toc=q;}
 const gan=(n,s)=>{if(!s)return;const q=typeof s==='string'?dung(s):s;(J[n]||J.dau).add(q);return q;};
 gan('dau',c.dauThem);gan('than',c.thanThem);gan('bgP',c.camP);gan('bgT',c.camT);for(const f of c.them||[])f(J,c);
 for(const k in c.the||{}){const[a=0,b=0,d=0]=c.the[k];J[k]?.rotation.set(a,b,d);}
 g.scale.setScalar(c.ti);const kMat=new Map();return{g,J,lc:c,doiMat(e){const k=JSON.stringify(e||{});if(!kMat.has(k))kMat.set(k,tex(MATLC({mi:mix(c.da,'#a85a3a',.28),...c.mat,...e})));J.matLC.material.map=kMat.get(k);J.matLC.material.needsUpdate=true;}};}

// ---------- tư thế, nét mặt, mũ nón, dụng cụ dùng chung ----------
export const TT={
 camP:{vaiP:[-.85,0,-.42],khuyuP:[-.95,0,0],banP:[1.80,0,.20]},camT:{vaiT:[-.85,0,.42],khuyuT:[-.95,0,0],banT:[1.80,0,-.20]},
 chongP:{vaiP:[.15,0,-.62],khuyuP:[-1.2,0,.9]},chongT:{vaiT:[.15,0,.62],khuyuT:[-1.2,0,-.9]},thaP:{vaiP:[-.08,0,-.26]},thaT:{vaiT:[-.08,0,.26]},
 gioP:{vaiP:[-2.45,0,-.45],khuyuP:[-.25,0,0],banP:[2.70,0,.3]},gioT:{vaiT:[-2.45,0,.45],khuyuT:[-.25,0,0],banT:[2.70,0,-.3]},
 om:{vaiP:[-.95,0,.14],khuyuP:[-1.0,0,.52],vaiT:[-.95,0,-.14],khuyuT:[-1.0,0,-.52]},bung:{vaiP:[-.55,0,-.12],khuyuP:[-1.05,0,.10],vaiT:[-.55,0,.12],khuyuT:[-1.05,0,-.10]},
 khoanh:{vaiP:[-.75,0,.10],vaiT:[-.75,0,-.10],khuyuP:[-1.3,0,.75],khuyuT:[-1.3,0,-.75]},chiP:{vaiP:[-1.45,0,-.12],khuyuP:[-.08,0,0]},chiT:{vaiT:[-1.45,0,.12],khuyuT:[-.08,0,0]},
 dang:{vaiP:[-.1,0,-1.45],vaiT:[-.1,0,1.45]},maP:{vaiP:[-1.2,0,-.15],khuyuP:[-1.95,0,.45]},maT:{vaiT:[-1.2,0,.15],khuyuT:[-1.95,0,-.45]},lung:{vaiP:[.5,0,-.1],khuyuP:[-.5,0,.9],vaiT:[.5,0,.1],khuyuT:[-.5,0,-.9]},
 gio2:{vaiP:[-2.6,0,-.35],vaiT:[-2.6,0,.35]},vaiPv:{vaiP:[-1.7,0,-.30],khuyuP:[-1.75,0,.10]},vaiTv:{vaiT:[-1.7,0,.30],khuyuT:[-1.75,0,-.10]},
 tan:{chanP:[-.42,0,-.30],goiP:[.55,0,0],chanT:[-.42,0,.30],goiT:[.55,0,0]},buoc:{chanP:[-.42,0,0],goiP:[.35,0,0],chanT:[.35,0,0],goiT:[.25,0,0]},nga:{than:[-.10,0,0]},cui:{than:[.16,0,0],dau:[-.08,0,0]},ngh:{dau:[0,0,.13]},ngt:{dau:[0,0,-.13]},
};
export const the=s=>Object.assign({},...s.split('+').map(k=>{if(!TT[k])throw Error('thế: '+k);return TT[k];}));
export const NM={vui:{mieng:'toe'},cuoi:{mieng:'cuoi'},buon:{mieng:'mim',ng:-.6,may:.4,nhin:[0,.3]},gian:{mieng:'mim',ng:.7},gan:{mieng:'thang',ng:.45},ngo:{mieng:'o',may:1,to:1.06},ngu:{mat:.32,may:.4,ng:-.3,mieng:'meo'},nham:{mat:'^',mieng:'toe'},ngut:{mat:'v',mieng:'cuoi'},ranh:{mieng:'lech',ng:.42,mat:.78},so:{mieng:'meo',ng:-.7,may:.8,to:1.1,ti:.66},het:{mieng:'het',may:.8},liec:{mieng:'lech',nhin:[.9,0]},lac:{mieng:'meo',nhin:[.5,-.4],may:[.8,.1]},lo:{mieng:'meo',ng:-.5,may:.5},kieu:{mieng:'cuoi',mat:.55,may:.9,ng:-.2},hoe:{mieng:'hoe'}};
export const TOCB='b .10,.32,.36@.325,.15,-.09,.045:TM mx;b .62,.40,.12@0,.10,-.25,.05:TM';
export const MU={
 nonla:(c='rom()',v='#b98a30')=>`k .70,.38,40@0,.47,-.02:${c};d .695,.013@0,.47,-.02:${v};d .46,.009@0,.60,-.02:${v};d .23,.009@0,.725,-.02:${v}`,
 nonchop:(c='#c9a45a%')=>`k .46,.52,30@0,.47,-.02:${c};d .455,.016@0,.47,-.02:#8a1f22;s .05@0,.97,-.02:#d9282a;w .012,.33,.44,.05,.36,.1,.14,.2,-.06,.22:#8a1f22 mx`,
 xep:(a='#2a3048',b='#1c2030')=>`d .335,.058@0,.435,-.02:${b}%;d .345,.055@0,.50,-.02:${a}%;d .335,.052@0,.56,-.02:${b}%;c .27,.05@0,.555,-.02:${b}%`,
 ran:(a='#f4f0e4',b='#3a3a44')=>`b .72,.12,.62@0,.40,-.02,.06:${a}%;b .73,.035,.63@0,.43,-.02,.015:${b}%;b .73,.035,.63@0,.485,-.02,.015:${b}%;b .16,.11,.10@.24,.44,.27,.03:${a}%`,
 khan:(a)=>`b .71,.085,.60@0,.415,-.01,.04:${a}%;b .10,.09,.06@.28,.41,-.31,.03:${a}%;b .055,.22,.02@.33,.22,-.34/-10,0,16:${a}%`,
 trum:(a)=>`b .72,.36,.60@0,.33,-.035,.19:${a}%;b .13,.46,.50@.345,.03,-.03,.06:${a}% mx;b .66,.52,.18@0,.0,-.24,.08:${a}%;b .42,.075,.20@0,-.045,.17,.035:${a}%`,
 quan:(a='#1c2030')=>`b .70,.16,.60@0,.42,-.02,.07:${a}%;b .46,.24,.34@0,.54,-.08,.07:${a}%;e .52,.13,.045,3@.50,.55,-.14/0,0,6:${a}% mx;s .038,1,.6@0,.48,.28:#46c7a0`,
 bep:'c .33,.18@0,.46,-.01:#fff%;s .37,.52@0,.57,-.01:#fff%',
 rom2:(c='rom()')=>`c .55,.035@0,.48,-.01:${c};c .30,.22,.26@0,.49,-.01:${c};d .295,.022@0,.52,-.01:#d9432f`,
 len:(a,b)=>`u .355,.86@0,.42,-.02:${a}%;d .335,.045@0,.41,-.02:${b||a}%;s .075@0,.70,-.02:${b||a}%`,
 noi:'c .33,.27,.36@0,.42,-.02:#6d747c~;d .355,.016@0,.68,-.02:#8a939b~;b .06,.05,.16@.42,.56,-.02:#3a3f48 mx',
};
export const DC2={ // đồ cầm: gốc (0,0,0) là lòng bàn tay
 gay:(l=1.25,m='tre()')=>`c .024,${l}@0,${(-l*.62).toFixed(2)},0:${m}`,dui:(s,l=.8,m='go')=>`c .022,${l}@0,${(-l*.5).toFixed(2)},0:${m};${s}`,
 bang:(t,m1='#c22a22',w=.52,h=.34)=>`c .017,.52@0,-.24,0:go;b ${w},${h},.028@0,.24,0,.02:gs;p ${w-.05},${h-.05}@0,.265,.018:"${t}|${m1}|#fff6df"`,
 so:(m,t='',m1='#ffe9a8')=>`b .26,.33,.045@0,.02,0/-12,0,0,.015:${m};b .235,.30,.035@.012,.035,.003/-12,0,0,.004:#fff6df${t?`;p .20,.13@0,.12,.040/-12,0,0:"${t}|${m1}|${m.replace('%','')}"`:''}`,
};
