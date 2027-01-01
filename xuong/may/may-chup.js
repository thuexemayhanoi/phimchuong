// Máy chụp cho phim, chạy bằng CPU. Một khung = N lần vẽ ở N thời điểm trong lúc màn trập mở, nên vật bay nhanh có nhòe chuyển động thật, và N lần vẽ lệch nhau một phần điểm ảnh nên cạnh cũng mịn.
// Ba đèn cố định (nắng + hai hướng trời) thay cho lối rải đèn của ảnh mẫu, nhờ vậy bóng không nhấp nháy giữa các khung.
// Vì sao viết thế này (đo ngày 01/01/2027, trước đây 4,5 giây một khung trên một nhân rưỡi):
//  · Khử răng cưa 4 mẫu của trình vẽ CPU làm mỗi điểm ảnh bị tô hai lần và tắt luôn việc bỏ qua điểm bị che. Bỏ nó, vẽ từ gần ra xa, bù bằng nhiều lần vẽ lệch: một lần vẽ giảm từ 2,0 còn 0,55 giây.
//  · Bóng của nhà cửa, cây cối đứng yên được giữ lại theo góc máy, mỗi khung chỉ vẽ thêm bóng của người và vật đang động.
import * as L from '../../tai-san/kho/loi.js';
import {luoiBong} from './giam-luoi.js';
const {THREE}=L,C=THREE.ShaderChunk;
// bóng: mỗi lần vẽ lấy một mẫu (đã lọc 2×2), N lần vẽ xê dịch bản đồ bóng nên viền bóng vẫn mềm
C.shadowmap_pars_fragment=C.shadowmap_pars_fragment.replace(/vec2 texelSize = vec2\( 1\.0 \) \/ shadowMapSize;\s*vec2 radius = shadowRadius \* texelSize;[\s\S]*?\) \* 0\.2;/,'shadow = texture( shadowMap, shadowCoord.xyz );');
// lớp bóng ngoài có độ nhám gần bằng lớp trong thì dùng chung một lần đọc ảnh phản chiếu
C.lights_fragment_maps=C.lights_fragment_maps.replace('clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );',m=>`#ifdef COAT_CHUNG\n clearcoatRadiance += iblRadiance;\n#else\n ${m}\n#endif`);
// quay ở cỡ nhỏ hơn rồi ghép nhiều hình lệch nhau: cho hoa văn lấy bản nét hơn nửa bậc để không bị mờ
C.map_fragment=C.map_fragment.replace('texture2D( map, vMapUv )','texture2D( map, vMapUv, -.5 )');
if(!C.map_fragment.includes('-.5')||!C.shadowmap_pars_fragment.includes('shadow = texture( shadowMap, shadowCoord.xyz );')||!C.lights_fragment_maps.includes('COAT_CHUNG'))throw Error('three.js đã đổi mã tô: xem lại ba chỗ sửa ở đầu may-chup.js');
// làm mịn nốt bậc thang ở cạnh sau khi đã lên màu (FXAA, bản rút gọn): dò hướng cạnh rồi trộn dọc theo cạnh, chỗ phẳng giữ nguyên
const MIN=`varying vec2 u;uniform sampler2D a;uniform vec2 d;float S(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(a,u).rgb;float M=S(m),A=S(texture2D(a,u+vec2(-d.x,-d.y)).rgb),B=S(texture2D(a,u+vec2(d.x,-d.y)).rgb),C=S(texture2D(a,u+vec2(-d.x,d.y)).rgb),D=S(texture2D(a,u+d).rgb),l=min(M,min(min(A,B),min(C,D))),h=max(M,max(max(A,B),max(C,D)));
 if(h-l<max(.035,h*.10)){gl_FragColor=vec4(m,1.);return;}vec2 v=vec2(-((A+B)-(C+D)),(A+C)-(B+D));float r=max((A+B+C+D)*.03125,.0078125),q=1./(min(abs(v.x),abs(v.y))+r);v=clamp(v*q,-6.,6.)*d;vec3 x=.5*(texture2D(a,u-v/6.).rgb+texture2D(a,u+v/6.).rgb),y=x*.5+.25*(texture2D(a,u-v*.5).rgb+texture2D(a,u+v*.5).rgb);float k=S(y);gl_FragColor=vec4(k<l||k>h?x:y,1.);}`;
const LECH={1:[[0,0]],2:[[.25,.25],[-.25,-.25]],3:[[-.33,.08],[.08,-.33],[.25,.25]],4:[[-.125,-.375],[.375,-.125],[.125,.375],[-.375,.125]]},TINH=5,DONG=6;
const V0=new THREE.Vector3(),gan=(a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||a.z-b.z||a.id-b.id;
export class MayPhim extends L.MayChup{
 constructor(w,h,b=2048){super(w,h,b);this.L3=new THREE.DirectionalLight();this.L3.castShadow=true;this.L3.shadow.mapSize.set(b/2,b/2);this.R.shadowMap.autoUpdate=false;this.R.setOpaqueSort(gan);
  this.mu=new THREE.PerspectiveCamera(1,1,.01,.02);this.mu.position.set(0,-900,0);this.mu.lookAt(0,-1000,0);this.mu.updateMatrixWorld(true);this.r1=new THREE.WebGLRenderTarget(1,1);this.kho=new Map();this.fx=new THREE.ShaderMaterial({uniforms:{a:{value:null},d:{value:new THREE.Vector2()}},vertexShader:this.f.vertexShader,fragmentShader:MIN,depthTest:false,depthWrite:false});this.da=new WeakSet();this.thua=new WeakMap();
  // xóa bản đồ bóng = chép lại phần bóng đứng yên đã vẽ sẵn
  const r=this.R,xoa=r.clear.bind(r);r.clear=(...a)=>{const k=this.chep&&this.kho.get(r.getRenderTarget());if(!k)return xoa(...a);this.blit(k,r.getRenderTarget());};}
 co(w,h,N=3,tl=1){if(this.w===w&&this.h===h&&this.N===N&&this.tl===tl)return;if(!this.fx){super.co(w,h);this.rt.dispose();this.A.forEach(x=>x.dispose());return;}for(const x of this.H||[])x.dispose();this.r8?.dispose();this.R.setSize(w,h,false);Object.assign(this,{w,h,N,tl,W:Math.round(w*tl),Ho:Math.round(h*tl)});this.H=Array.from({length:N},()=>new THREE.WebGLRenderTarget(this.W,this.Ho,{type:THREE.HalfFloatType,samples:0}));this.r8=new THREE.WebGLRenderTarget(w,h,{depthBuffer:false});
  this.tron=this.f.clone();this.tron.uniforms.l={value:Array.from({length:N},()=>new THREE.Vector2())};this.tron.uniforms.q={value:this.H.map(x=>x.texture)};this.tron.fragmentShader=this.f.fragmentShader.replace('uniform sampler2D a;',`uniform sampler2D q[${N}];uniform vec2 l[${N}];`).replace('vec4 s=texture2D(a,u)/n;',`vec4 s=vec4(0.);${this.H.map((_,i)=>`s+=min(texture2D(q[${i}],u+l[${i}]),vec4(6.));`).join('')}s/=${N}.;`);}
 blit(a,b){const r=this.R,gl=r.getContext(),s=a.width;r.state.bindFramebuffer(gl.READ_FRAMEBUFFER,r.properties.get(a).__webglFramebuffer);r.state.bindFramebuffer(gl.DRAW_FRAMEBUFFER,r.properties.get(b).__webglFramebuffer);gl.blitFramebuffer(0,0,s,s,0,0,s,s,gl.DEPTH_BUFFER_BIT,gl.NEAREST);}
 // tinh = nhóm bối cảnh đứng yên, khoa = tên góc máy (đổi góc thì vật bị giấu có thể khác)
 bongTinh(sc,tinh,khoa){const r=this.R,D=[this.L1,this.L2,this.L3];for(const l of D)l.shadow.camera.layers.set(TINH);this.chep=false;r.shadowMap.needsUpdate=true;r.setRenderTarget(this.r1);r.render(sc,this.mu);
  for(const l of D){const m=l.shadow.map;let k=this.kho.get(m);if(!k){k=new THREE.WebGLRenderTarget(m.width,m.height);k.depthTexture=new THREE.DepthTexture(m.width,m.height,THREE.UnsignedIntType);r.initRenderTarget(k);this.kho.set(m,k);}this.blit(m,k);}this.khoa=khoa;this.goc=tinh;}
 // bóng của người và vật đang động; đám đông nặng lưới thì đổ bóng bằng bản lưới thưa, hình chính vẫn dùng bản đủ
 bongDong(sc){const r=this.R,B=[];sc.traverseVisible(m=>{if(!m.isMesh||m.isInstancedMesh||!m.castShadow||m.layers.mask&1<<TINH)return;const g=m.geometry,n=(g.index?.count??g.attributes.position.count)/3;if(n<700||Array.isArray(m.material)||g.morphAttributes?.position)return;let b=this.thua.get(g);if(!b){m.getWorldScale(V0);const q=luoiBong(g,(n<4000?.03:.06)/Math.max(.05,V0.x));b=q.index.count/3<n*.7?q:g;this.thua.set(g,b);}if(b!==g){B.push(m,g);m.geometry=b;}});
  r.shadowMap.needsUpdate=true;r.setRenderTarget(this.r1);r.render(sc,this.mu);for(let i=0;i<B.length;i+=2)B[i].geometry=B[i+1];}
 khung(sc,cam,o,N,dat,tinh=null,khoa=''){const{sun=[.8,1.15,1],sunI=2.7,sunMau='#ffe9cc',troi='#cfe6ff',troiI=1.7,R=6,tam=[0,.5,0],expo=1,env=.32,bao=1.12,tong='#ffffff',vien=0,xa=28}=o,{L1,L2,L3,H:HH,qm,qs,qc,W,Ho,tron:f}=this,r=this.R,w=this.w,h=this.h,tl=this.tl,T=new THREE.Vector3(...tam),sd=new THREE.Vector3(...sun).normalize(),D=[L1,L2,L3];
  sc.environment=this.env;sc.environmentIntensity=env;L1.color.set(sunMau);L2.color.set(troi);L3.color.set(troi);L1.intensity=sunI;const G=[[.38,2.5],[.80,5.3]];[L2,L3].forEach((l,i)=>{const[u,a]=G[i],s=Math.sqrt(1-u*u);l.intensity=troiI*(.55+.9*(i?.79:.36))/2;l.position.copy(T).add(new THREE.Vector3(Math.cos(a)*s,u,Math.sin(a)*s).multiplyScalar(xa));});L1.position.copy(T).addScaledVector(sd,xa);
  for(const l of D){Object.assign(l.shadow.camera,{left:-R,right:R,top:R,bottom:-R,near:.5,far:xa*2+R});l.shadow.camera.updateProjectionMatrix();l.shadow.bias=-.0004;l.shadow.normalBias=.012+R*.0011;l.target.position.copy(T);sc.add(l,l.target);}
  dat(0);
  // chia lớp: cái gì trong bối cảnh là đứng yên, còn lại (người, đồ diễn, hiệu ứng) là động
  tinh?.traverse(m=>{m.layers.enable(TINH);});sc.traverse(m=>{if(!(m.layers.mask&1<<TINH))m.layers.enable(DONG);const k=m.material;if(k?.isMeshPhysicalMaterial&&!this.da.has(k)){this.da.add(k);if(k.clearcoat>0&&Math.abs(k.roughness-k.clearcoatRoughness)<.1&&!k.roughnessMap&&!k.clearcoatNormalMap){k.defines={...k.defines,COAT_CHUNG:1};k.needsUpdate=true;}}});
  r.toneMapping=THREE.NoToneMapping;r.setClearColor(0,0);
  const kh=tinh&&[khoa,tinh.uuid,sun,R,tam,xa].join('|');if(tinh&&kh!==this.khoa)this.bongTinh(sc,tinh,kh);for(const l of D)l.shadow.camera.layers.set(DONG);if(!tinh)for(const l of D)l.shadow.camera.layers.enable(TINH);this.chep=!!tinh;
  this.bongDong(sc);r.setClearColor(0,0);const g=D.map(l=>l.shadow.matrix.clone());
  for(let i=0;i<N;i++){if(i)dat(i);const[a,b]=LECH[N]?.[i]||[((i*.754877)%1)-.5,((i*.569840)%1)-.5];cam.setViewOffset(W,Ho,a,b,W,Ho);cam.updateProjectionMatrix();f.uniforms.l.value[i].set(tl<1?-a/W:0,tl<1?b/Ho:0);r.setRenderTarget(HH[i]);r.clear();
   if(i){D.forEach((l,j)=>{const q=i*2.4+j,u=(j?2.4:1.5)*Math.sqrt(i/N)/l.shadow.mapSize.x,M=l.shadow.matrix.copy(g[j]).elements,x=Math.cos(q)*u,y=Math.sin(q)*u;for(let c=0;c<4;c++){M[c*4]+=x*M[c*4+3];M[c*4+1]+=y*M[c*4+3];}});}
   r.render(sc,cam);}
  cam.clearViewOffset();const U=f.uniforms;U.e.value=expo;U.m.value=bao;U.t.value.set(tong);U.v.value=vien;qm.material=f;r.setRenderTarget(this.r8);r.render(qs,qc);this.fx.uniforms.a.value=this.r8.texture;this.fx.uniforms.d.value.set(1/w,1/h);qm.material=this.fx;r.setRenderTarget(null);r.render(qs,qc);sc.remove(L1,L2,L3,L1.target,L2.target,L3.target);return r.domElement;}
}
