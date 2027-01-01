// Giảm lưới cho vật đứng xa (đám đông, cây, nền): gom các đỉnh nằm chung một ô nhỏ, bỏ tam giác bị bẹp. CPU chỉ vẽ nổi vài trăm nghìn tam giác mỗi khung nên bước này quyết định tốc độ quay.
import {THREE} from './nen.js';
const nho=new WeakMap();
export function gomDinh(g,o){const k=nho.get(g);if(k?.o===o)return k.g;const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,ix=g.index,n=ix?ix.count:P.count,M=new Map(),p=[],q=[],u=[],c=[],I=[];
 const dinh=i=>{const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=U?U.getX(i):0,b=U?U.getY(i):0,nx=N?N.getX(i):0,ny=N?N.getY(i):0,nz=N?N.getZ(i):0;
  // mặt hộp lớn giữ cạnh: pháp tuyến khác hẳn hướng thì không gom chung; tọa độ ảnh cách xa cũng không
  // khóa dạng số (51 bit) thay cho chuỗi: nhẹ bộ nhớ gấp nhiều lần khi lưới có hàng triệu đỉnh
  const lg=v=>Math.min(4095,Math.max(0,Math.round(v/o)+2048)),m3=v=>Math.round(v*1.2)+1,m4=v=>((Math.round(v*12)%16)+16)%16,key=((((lg(x)*4096+lg(y))*4096+lg(z))*32+m3(nx)*9+m3(ny)*3+m3(nz))*256)+m4(a)*16+m4(b);let j=M.get(key);if(j===undefined){j=c.length;M.set(key,j);p.push(0,0,0);q.push(0,0,0);u.push(0,0);c.push(0);}p[j*3]+=x;p[j*3+1]+=y;p[j*3+2]+=z;q[j*3]+=nx;q[j*3+1]+=ny;q[j*3+2]+=nz;u[j*2]+=a;u[j*2+1]+=b;c[j]++;return j;};
 for(let i=0;i<n;i+=3){const a=dinh(ix?ix.getX(i):i),b=dinh(ix?ix.getX(i+1):i+1),d=dinh(ix?ix.getX(i+2):i+2);if(a!==b&&b!==d&&a!==d)I.push(a,b,d);}
 for(let j=0;j<c.length;j++){p[j*3]/=c[j];p[j*3+1]/=c[j];p[j*3+2]/=c[j];u[j*2]/=c[j];u[j*2+1]/=c[j];const l=Math.hypot(q[j*3],q[j*3+1],q[j*3+2])||1;q[j*3]/=l;q[j*3+1]/=l;q[j*3+2]/=l;}
 // tam giác trùng nhau chỉ giữ một
 const T=new Set(),J=[];for(let i=0;i<I.length;i+=3){const t=[I[i],I[i+1],I[i+2]],m=t.indexOf(Math.min(...t)),k2=(t[m]*131072+t[(m+1)%3])*131072+t[(m+2)%3];if(!T.has(k2)){T.add(k2);J.push(...t);}}
 const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.Float32BufferAttribute(p,3));r.setAttribute('normal',new THREE.Float32BufferAttribute(q,3));r.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));r.setIndex(J);nho.set(g,{o,g:r});return r;}
// giảm cả nhóm; trả số tam giác trước và sau
export function giam(G,o,toiThieu=1500){let a=0,b=0;G.updateMatrixWorld(true);const s=new THREE.Vector3();G.traverse(m=>{if(m.isInstancedMesh){const g=m.geometry,n=(g.index?g.index.count:g.attributes.position.count)/3;a+=n*m.count;if(n<48||n*m.count<8000){b+=n*m.count;return;}g.computeBoundingSphere();const r=gomDinh(g,g.boundingSphere.radius*.30),k=r.index.count/3;if(k>11&&k<n*.8)m.geometry=r;b+=Math.min(n,k)*m.count;return;}if(!m.isMesh||Array.isArray(m.material)||m.geometry.groups?.length>1)return;const n=(m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count)/3;a+=n;if(n<toiThieu||m.geometry.morphAttributes?.position){b+=n;return;}m.matrixWorld.decompose(new THREE.Vector3(),new THREE.Quaternion(),s);const g=gomDinh(m.geometry,o/Math.max(.05,(s.x+s.y+s.z)/3)),k=g.index.count/3;if(k<n*.8){m.geometry=g;b+=k;}else b+=n;});return[Math.round(a),Math.round(b)];}

// lưới thưa chỉ để đổ bóng: gom đỉnh theo vị trí, không cần giữ màu, cạnh gãy hay tọa độ ảnh
export function luoiBong(g,o){const P=g.attributes.position,ix=g.index,n=ix?ix.count:P.count,M=new Map(),p=[],c=[],I=[],T=new Set();
 const dinh=i=>{const x=P.getX(i),y=P.getY(i),z=P.getZ(i),q=v=>Math.round(v/o)+32768,k=(q(x)*65536+q(y))*65536+q(z);let j=M.get(k);if(j===undefined){j=c.length;M.set(k,j);p.push(0,0,0);c.push(0);}p[j*3]+=x;p[j*3+1]+=y;p[j*3+2]+=z;c[j]++;return j;};
 for(let i=0;i<n;i+=3){const a=dinh(ix?ix.getX(i):i),b=dinh(ix?ix.getX(i+1):i+1),d=dinh(ix?ix.getX(i+2):i+2);if(a===b||b===d||a===d)continue;const m=Math.min(a,b,d),t=m===a?[a,b,d]:m===b?[b,d,a]:[d,a,b],k=(t[0]*131072+t[1])*131072+t[2];if(!T.has(k)){T.add(k);I.push(...t);}}
 for(let j=0;j<c.length;j++){p[j*3]/=c[j];p[j*3+1]/=c[j];p[j*3+2]/=c[j];}const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.Float32BufferAttribute(p,3));r.setIndex(I);return r;}
