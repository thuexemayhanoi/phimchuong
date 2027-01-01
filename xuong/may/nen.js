// Nền toán của xưởng phim. Mọi hàm đều tất định theo t: cùng một giây luôn ra cùng một hình, nên quay nối tiếp hay chia máy đều khớp.
import * as THREE from 'three';
export {THREE};
export const {sin,cos,PI,min,max,abs,floor,sqrt,hypot,exp,atan2,round}=Math;
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),VA=a=>new THREE.Vector3(a[0],a[1],a[2]);
export const kep=(x,a=0,b=1)=>min(b,max(a,x)),tron=(a,b,k)=>a+(b-a)*k,doan=(t,a,b)=>b>a?kep((t-a)/(b-a)):+(t>=a);
export const EM={deu:t=>t,em:t=>t*t*(3-2*t),muot:t=>t*t*t*(t*(t*6-15)+10),vao:t=>t*t,ra:t=>1-(1-t)*(1-t),vut:t=>1-(1-t)**4,lao:t=>t**4,nay:t=>1+2.7*(t-1)**3+1.7*(t-1)**2,buoc:t=>+(t>=1)};
export const em=t=>EM.em(kep(t)),nay=t=>EM.nay(kep(t)),chuong=(t,a,b)=>sin(doan(t,a,b)*PI);
const bam=n=>{n=Math.imul((n|0)^0x9e3779b9,0x85ebca6b);n^=n>>>13;n=Math.imul(n,0xc2b2ae35);n^=n>>>16;return(n>>>0)/4294967296;};
export const ngau=(i,s=0)=>bam(i*7919+s*104729+17);                                         // số ngẫu nhiên cố định theo chỉ số
export const nhieu=(t,s=0)=>{const i=floor(t),u=t-i,w=u*u*(3-2*u);return tron(ngau(i,s),ngau(i+1,s),w)*2-1;};   // nhiễu mượt -1..1
export const bamChu=s=>{let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619);}return h>>>0;};
// đường khóa: mảng [{t,...}] → giá trị nội suy theo easing của khóa ĐÍCH
export const khoa=(K,t,f,mac=0)=>{if(!K?.length)return mac;if(t<=K[0].t)return f(K[0])??mac;for(let i=1;i<K.length;i++)if(t<K[i].t){const a=f(K[i-1])??mac,b=f(K[i])??mac,u=(EM[K[i].e||'em'])(doan(t,K[i-1].t,K[i].t));return Array.isArray(a)?a.map((x,j)=>tron(x,b[j],u)):tron(a,b,u);}return f(K[K.length-1])??mac;};
// đường cong mượt qua các khóa (Hermite, tiếp tuyến theo thời gian): không khựng ở từng khóa; khóa có e thì dùng easing thay thế
export const muotQua=(K,t,f)=>{const n=K.length;if(n===1||t<=K[0].t)return f(K[0]);if(t>=K[n-1].t)return f(K[n-1]);let i=1;while(t>=K[i].t)i++;const a=K[i-1],b=K[i],h=b.t-a.t,u=(t-a.t)/h,p0=f(a),p1=f(b);if(b.e)return p0.map((x,j)=>tron(x,p1[j],EM[b.e](u)));
 const tt=(k,j)=>k<=0||k>=n-1||K[k].dung?0:(f(K[k+1])[j]-f(K[k-1])[j])/(K[k+1].t-K[k-1].t),u2=u*u,u3=u2*u;return p0.map((x,j)=>(2*u3-3*u2+1)*x+(u3-2*u2+u)*h*tt(i-1,j)+(-2*u3+3*u2)*p1[j]+(u3-u2)*h*tt(i,j));};
export const gocNgan=(a,b)=>((b-a+PI*3)%(2*PI)+2*PI)%(2*PI)-PI;
export const boRac=(g,giu)=>{for(const o of[...g.children]){g.remove(o);if(giu?.has(o))continue;o.traverse(m=>{if(m.geometry&&!m.isSprite)m.geometry.dispose();for(const k of[].concat(m.material||[]))k.dispose?.();});}};
