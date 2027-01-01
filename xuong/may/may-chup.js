// Máy chụp cho phim, chạy bằng CPU (SwiftShader). Một khung = N lần vẽ ở N thời điểm trong lúc màn trập mở, nên vật bay nhanh có nhòe chuyển động thật.
// Ba đèn cố định (nắng + hai hướng trời) thay cho lối rải đèn của ảnh mẫu, nhờ vậy bóng không nhấp nháy giữa các khung và chỉ phải vẽ bóng một lần mỗi khung.
import * as L from '../../tai-san/kho/loi.js';
const {THREE}=L,LECH=[[0,0],[-.25,.25],[.25,-.25],[.125,.375],[-.375,-.125]];
export class MayPhim extends L.MayChup{
 constructor(w,h,b=2048){super(w,h,b);this.L3=new THREE.DirectionalLight();this.L3.castShadow=true;this.L3.shadow.mapSize.set(b/2,b/2);this.L3.shadow.radius=3;this.R.shadowMap.autoUpdate=false;}
 khung(sc,cam,o,N,dat){const{sun=[.8,1.15,1],sunI=2.7,sunMau='#ffe9cc',troi='#cfe6ff',troiI=1.7,R=6,tam=[0,.5,0],expo=1,env=.32,bao=1.12,tong='#ffffff',vien=0,xa=28}=o,{L1,L2,L3,A,rt,ad,f,qm,qs,qc}=this,r=this.R,w=this.w,h=this.h,T=new THREE.Vector3(...tam),sd=new THREE.Vector3(...sun).normalize();
  sc.environment=this.env;sc.environmentIntensity=env;L1.color.set(sunMau);L2.color.set(troi);L3.color.set(troi);L1.intensity=sunI;const H=[[.38,2.5],[.80,5.3]];[L2,L3].forEach((l,i)=>{const[u,a]=H[i],s=Math.sqrt(1-u*u);l.intensity=troiI*(.55+.9*(i?.79:.36))/2;l.position.copy(T).add(new THREE.Vector3(Math.cos(a)*s,u,Math.sin(a)*s).multiplyScalar(xa));});L1.position.copy(T).addScaledVector(sd,xa);
  for(const l of[L1,L2,L3]){Object.assign(l.shadow.camera,{left:-R,right:R,top:R,bottom:-R,near:.5,far:xa*2+R});l.shadow.camera.updateProjectionMatrix();l.shadow.bias=-.0004;l.shadow.normalBias=.012+R*.0011;l.target.position.copy(T);sc.add(l,l.target);}
  r.toneMapping=THREE.NoToneMapping;r.setClearColor(0,0);qm.material=ad;r.setRenderTarget(A[0]);r.clear();let k=0;r.shadowMap.needsUpdate=true;
  for(let i=0;i<N;i++){dat(i);const[a,b]=LECH[i%5];cam.setViewOffset(w,h,a,b,w,h);cam.updateProjectionMatrix();r.setRenderTarget(rt);r.clear();r.render(sc,cam);ad.uniforms.a.value=A[k].texture;ad.uniforms.b.value=rt.texture;r.setRenderTarget(A[1-k]);r.render(qs,qc);k=1-k;}
  cam.clearViewOffset();const U=f.uniforms;U.a.value=A[k].texture;U.n.value=N;U.e.value=expo;U.m.value=bao;U.t.value.set(tong);U.v.value=vien;qm.material=f;r.setRenderTarget(null);r.render(qs,qc);sc.remove(L1,L2,L3,L1.target,L2.target,L3.target);return r.domElement;}
}
