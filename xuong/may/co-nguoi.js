// Cờ người sân đình: bàn cờ lớn vẽ trên nền gạch, quân cờ là thớt gỗ to, đi bằng chưởng. Nước đi được kiểm luật trước khi dựng; sai luật là dừng.
import {THREE,V,sin,cos,PI,abs,max,min,kep,tron,doan,em,nay,EM,exp,ngau} from './nen.js';
import {doFen,kiemVan,doc} from './luat-co-tuong.js';
import {mat,cv,tex,RB} from '../../tai-san/kho/loi.js';
const CHU=(await(await fetch(new URL('./chu-co.json',import.meta.url))).json()).chu;
const MA={K:'帥',A:'仕',B:'相',R:'俥',N:'傌',C:'炮',P:'兵',k:'將',a:'士',b:'象',r:'車',n:'馬',c:'砲',p:'卒'};
const veHan=(x,c,cx,cy,co,mau,day=0)=>{x.save();x.translate(cx,cy);const k=co/1000;x.scale(k,-k);x.translate(-500,-380);const p=new Path2D(CHU[c]);if(day){x.lineWidth=day/k;x.strokeStyle=mau;x.lineJoin='round';x.stroke(p);}x.fillStyle=mau;x.fill(p);x.restore();};
const van=(x,W,H,m1,m2,s=1)=>{x.fillStyle=m1;x.fillRect(0,0,W,H);x.globalAlpha=.20;x.strokeStyle=m2;for(let i=0;i<70;i++){x.lineWidth=1+3*ngau(i,s);x.beginPath();const y=H*ngau(i,s+1);x.moveTo(0,y);x.bezierCurveTo(W*.3,y+24*(ngau(i,s+2)-.5),W*.6,y+40*(ngau(i,s+3)-.5),W,y+12);x.stroke();}x.globalAlpha=1;};
const matQuan=c=>{const do_=c<'a',m=do_?'#c4201c':'#16181f';return tex(cv(512,512,(x,W)=>{van(x,W,W,'#f0d29a','#b98a4a',c.charCodeAt(0));x.strokeStyle=m;x.lineWidth=17;x.beginPath();x.arc(256,256,205,0,7);x.stroke();x.lineWidth=5;x.beginPath();x.arc(256,256,184,0,7);x.stroke();veHan(x,MA[c],256,256,300,m,7);}));};
export class CoNguoi{
 constructor(c){this.c=c;this.o=c.o||.62;this.g=new THREE.Group();this.g.position.set(...(c.cho||[0,0,0]));this.van=kiemVan(c.fen,c.nuoc.map(n=>n.di));const o=this.o,W=8*o,H=9*o,B=doFen(c.fen).B;
  // mặt bàn: gỗ sơn, kẻ 9 dọc 10 ngang, sông ở giữa
  const rw=W+1.05*o*1.5,rh=H+1.05*o*1.5,PX=190/o*.62,CW=Math.round(rw*PX*1.0),CH=Math.round(rh*PX*1.0),q=PX*o;const ban=tex(cv(CW,CH,(x)=>{van(x,CW,CH,'#e9bf7c','#a8702e',5);const X=i=>CW/2+(i-4)*q,Y=j=>CH/2+(4.5-j)*q;x.strokeStyle='#4a2412';x.lineWidth=9;x.strokeRect(X(0)-16,Y(9)-16,8*q+32,9*q+32);x.lineWidth=5;for(let j=0;j<10;j++){x.beginPath();x.moveTo(X(0),Y(j));x.lineTo(X(8),Y(j));x.stroke();}for(let i=0;i<9;i++)for(const[a,b]of i%8?[[0,4],[5,9]]:[[0,9]]){x.beginPath();x.moveTo(X(i),Y(a));x.lineTo(X(i),Y(b));x.stroke();}for(const[a,b]of[[0,2],[7,9]]){x.beginPath();x.moveTo(X(3),Y(a));x.lineTo(X(5),Y(b));x.moveTo(X(5),Y(a));x.lineTo(X(3),Y(b));x.stroke();}
    x.fillStyle='rgba(74,160,190,.30)';x.fillRect(X(0)+3,Y(5)+3,8*q-6,q-6);['楚','河'].forEach((c,i)=>veHan(x,c,X(1.3+i*1.2),Y(4.5),q*.60,'#4a2412'));['漢','界'].forEach((c,i)=>veHan(x,c,X(5.5+i*1.2),Y(4.5),q*.60,'#4a2412'));
    const dau=(i,j)=>{x.lineWidth=4;for(const a of[-1,1])for(const b of[-1,1]){if(i+a<0||i+a>8)continue;const u=X(i)+a*9,v=Y(j)-b*9;x.beginPath();x.moveTo(u+a*18,v);x.lineTo(u,v);x.lineTo(u,v-b*18);x.stroke();}};for(const j of[3,6])for(let i=0;i<9;i+=2)dau(i,j);for(const j of[2,7])for(const i of[1,7])dau(i,j);}));ban.anisotropy=8;
  const go=mat({color:'#8a4a20',roughness:.7}),m=new THREE.Mesh(new THREE.BoxGeometry(rw,.10,rh),[go,go,mat({map:ban,roughness:.62}),go,go,go]);m.position.y=.05;m.receiveShadow=m.castShadow=true;this.g.add(m);const vien=new THREE.Mesh(RB(rw+.16,.07,rh+.16,.03,3),mat({color:'#6b3216',roughness:.75}));vien.position.y=.035;vien.castShadow=vien.receiveShadow=true;this.g.add(vien);this.mat=.10;
  const than=new THREE.LatheGeometry([[0,0],[.235,0],[.262,.018],[.275,.05],[.275,.115],[.262,.147],[.238,.165],[0,.165]].map(p=>new THREE.Vector2(p[0]*o/.62,p[1])),44),mg=mat({color:'#dcb376',roughness:.55});const tron_=new THREE.CircleGeometry(.243*o/.62,44).rotateX(-PI/2);
  this.Q=[];for(let i=0;i<90;i++)if(B[i]){const g=new THREE.Group(),n=new THREE.Group(),a=new THREE.Mesh(than,mg),b=new THREE.Mesh(tron_,new THREE.MeshPhysicalMaterial({map:matQuan(B[i]),roughness:.5,clearcoat:.25}));b.position.y=.1665;a.castShadow=a.receiveShadow=b.receiveShadow=true;n.add(a,b);g.add(n);this.g.add(g);this.Q.push({ma:B[i],g,n,K:[{t:-1e9,i}],bay:null,mf:b.material});}
  // gắn từng nước vào đúng quân: quân đi, quân bị ăn
  for(const[k,n]of c.nuoc.entries()){const[a,b]=doc(n.di),q=this.tai(a,1e9),e=this.van[k].bat?this.tai(b,1e9):null;if(e)e.bay={t:n.t+(n.trong||.5)*.82,...(n.bay||{})};q.K.push({t:n.t,i:b,trong:n.trong||.5,e:n.e||'vut',nhac:n.nhac||0});}}
 oDen(i){return[(i%9-4)*this.o,this.mat,(4.5-Math.floor(i/9))*this.o];}
 tai(i,t){return this.Q.find(q=>!(q.bay&&t>=q.bay.t)&&q.K.filter(k=>k.t<=t).at(-1).i===i);}
 // vị trí một quân ở giây t
 viTri(q,t){let p=this.oDen(q.K[0].i),u=1,goc=0;for(let k=1;k<q.K.length;k++){const d=q.K[k];if(t<d.t)break;const a=this.oDen(q.K[k-1].i),b=this.oDen(d.i);u=kep((t-d.t)/d.trong);const w=EM[d.e](u);p=[tron(a[0],b[0],w),tron(a[1],b[1],w)+d.nhac*sin(u*PI),tron(a[2],b[2],w)];goc=u<1?(w-EM[d.e](kep(u-.06)))*1.6:-.22*exp(-(t-d.t-d.trong)*9)*cos((t-d.t-d.trong)*30);q.huong=[b[0]-a[0],b[2]-a[2]];}return{p,goc,u};}
 diem(s,t){const[loai,i]=s.split(':');const a=this.g.position;let p;if(loai==='o')p=this.oDen(doc(i+i)[0]);else{const q=typeof i==='string'&&/^[a-i]\d/.test(i)?this.Q.find(q=>q.K[0].i===doc(i+i)[0]):null;if(!q)throw Error('không thấy quân ở '+s);p=q.bay&&t>=q.bay.t?this.bayTai(q,t).p:this.viTri(q,t).p;p=[p[0],p[1]+.17,p[2]];}return[p[0]+a.x,p[1]+a.y,p[2]+a.z];}
 // quân bị ăn bay vút lên, rồi (nếu có "roi") rơi đúng chỗ đạo diễn muốn
 bayTai(q,t){const b=q.bay,s=t-b.t,a=this.viTri(q,b.t).p,tran=b.cao||5.5,T=b.len||.55;let p=[a[0]+(b.lech?.[0]||.0)*EM.ra(kep(s/T)),a[1]+tran*EM.ra(kep(s/T)),a[2]+(b.lech?.[1]||0)*EM.ra(kep(s/T))],x=s*13,hien=s<T+.02;
  if(b.roi&&t>=b.roi.t-.42){const r=b.roi,A=this.g.position,d=[r.o[0]-A.x,r.o[1]-A.y,r.o[2]-A.z],v=t-r.t;hien=true;if(v<0){const u=1+v/.42;p=[d[0],d[1]+4.6*(1-u*u),d[2]];x=v*11;}else{const u=kep(v/.62),e=r.den||[.9,0,.5];p=[d[0]+e[0]*u,max(.0,tron(d[1],.02,u*u)+1.1*4*u*(1-u)*.55),d[2]+e[2]*u];x=u<1?u*12.566:0;}}
  return{p,x,hien};}
 dat(t){const c=this.c;for(const q of this.Q){if(q.bay&&t>=q.bay.t){const b=this.bayTai(q,t);q.g.visible=b.hien;q.g.position.set(...b.p);q.n.rotation.set(b.x,b.x*.4,0);continue;}q.g.visible=true;const v=this.viTri(q,t);q.g.position.set(...v.p);q.g.rotation.set(0,0,0);q.n.rotation.set(0,0,0);if(q.huong&&v.goc){const l=Math.hypot(...q.huong)||1;q.n.rotation.x=-v.goc*q.huong[1]/l;q.n.rotation.z=v.goc*q.huong[0]/l;q.n.position.y=abs(v.goc)*.16;}else q.n.position.y=0;q.mf.emissive?.set('#000000');q.mf.emissiveIntensity=0;}
  for(const d of c.dien||[]){const q=this.Q.find(q=>q.K[0].i===doc(d.quan+d.quan)[0]),s=t-d.t;if(s<0||(d.dai&&s>d.dai))continue;
   if(d.kieu==='run'){const k=(d.k||.02)*min(1,s*4);q.g.position.x+=k*sin(s*63);q.g.position.z+=k*cos(s*71);q.n.rotation.z+=k*2.2*sin(s*57);}
   if(d.kieu==='sang'){q.mf.emissive.set(d.mau||'#ff8a1e');q.mf.emissiveIntensity=(d.k||.5)*em(s/.2)*(d.dai?1-em((s-d.dai+.25)/.25):1)*(1+.25*sin(s*18));}
   if(d.kieu==='lat'){const u=kep(s/.75),h=1.0*4*u*(1-u),e=d.den||[0,-.5];q.g.position.y+=h;q.g.position.x+=e[0]*em(u);q.g.position.z+=e[1]*em(u);q.n.rotation.x=-PI*3*EM.ra(u);if(u>=1)q.n.position.y=.166;const r=s-.75;if(r>0&&r<.5)q.n.rotation.z=.16*exp(-r*8)*cos(r*34);}
   if(d.kieu==='nay'){const u=kep(s/.38);q.g.position.y+=(d.k||.18)*4*u*(1-u);}}
  // sóng chấn động làm cả bàn nảy quân theo thứ tự xa dần
  for(const d of c.dong||[]){const a=this.diem(d.o,d.t),A=this.g.position;for(const q of this.Q){if(!q.g.visible)continue;const p=q.g.position,r=Math.hypot(p.x+A.x-a[0],p.z+A.z-a[2]),s=t-d.t-r*.075;if(s>0&&s<.42){const u=s/.42;p.y+=(d.k||.34)*4*u*(1-u)/(1+r*.38);q.n.rotation.x+=.35*sin(u*PI)*(ngau(q.K[0].i,4)-.5);q.n.rotation.z+=.35*sin(u*PI)*(ngau(q.K[0].i,9)-.5);}}}
 }
}
