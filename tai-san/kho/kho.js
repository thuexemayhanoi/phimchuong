// Kho tài sản: tra theo mã, dựng, chụp ảnh mẫu và đo.
import * as L from './loi.js';
import DO from './do-vat-1.js';
import DC from './do-vat-2.js';
import {VAI} from './dan-vai.js';
import {SV} from './con-vat.js';
import * as NV from './nhan-vat.js';
import {BK} from './bo-khung.js';
import {BC,BK2,HU} from './canh-quay.js';
import {DAI,vatDai,anhDai} from './dai/kho-dai.js';
const {THREE}=L;
export const DM=await fetch(new URL('../danh-muc.json',import.meta.url)).then(r=>r.ok?r.json():fetch('./danh-muc.json').then(q=>q.json()));
for(const d of await fetch(new URL('../danh-muc-dai.json',import.meta.url)).then(r=>r.ok?r.json():[]).catch(()=>[]))DM.push({con:'',...d});
const theoMa=new Map(DM.map(d=>[d.ma,d]));
export const vat={...DO,...DC,...vatDai};
export function doVat(ten){const f=vat[ten];if(!f)throw Error('chưa có: '+ten);const g=typeof f==='string'?L.dung(f):f();const b=new THREE.Box3().setFromObject(g);if(b.min.y<-.015){const G=new THREE.Group();g.position.y-=b.min.y;G.add(g);G.userData=g.userData;return G;}return g;}
export function thongSo(o){let tg=0,luoi=0,nan=0;o.traverse(m=>{if(m.isMesh){luoi++;const p=m.geometry.attributes.position;tg+=(m.geometry.index?m.geometry.index.count:p.count)/3*(m.isInstancedMesh?m.count:1);for(let i=0;i<p.array.length;i+=97)if(!isFinite(p.array[i]))nan++;}});const b=new THREE.Box3().setFromObject(o),s=b.getSize(new THREE.Vector3());return{tg:Math.round(tg),luoi,nan,co:[s.x,s.y,s.z].map(v=>+v.toFixed(2)),day:+b.min.y.toFixed(3),b};}
// dựng một tài sản khối bất kỳ theo tên trong danh mục
export function duNg(d){const n=d.ma.slice(0,2);if(n==='TP'||n==='NV'){const f=VAI[d.ten];if(!f)throw Error('chưa có vai: '+d.ten);const p=f();p.g.userData.J=p.J;if(d.lo){p.g.userData.goc=p.goc||(p.ds?[.20,.34,1]:null);p.g.userData.le=p.ds?1.0:1.02;}return p.g;}if(n==='SV'){const f=SV[d.ten];if(!f)throw Error('chưa có con: '+d.ten);const p=f();if(d.lo){if(p.goc)p.g.userData.goc=p.goc;p.g.userData.le=.98;}return p.g;}return doVat(d.ten);}
export const BANG={BC,HU,...Object.fromEntries(Object.entries({...BK,...BK2}).map(([k,f])=>['BK|'+k,f]))};
const cam=new THREE.PerspectiveCamera(26,1,.05,200);
const NENMAU={DO:'#bfe3ea',DC:'#ffe2b8',NV:'#cfe6c6',TP:'#f6d9d3',SV:'#d9d6f2'};
export async function anhMau(ma,M,o={}){const d=theoMa.get(ma),n=ma.slice(0,2);if(d.lo){const a=anhDai(d,M,o);if(a)return a;}if(BANG[n+'|'+d.con]||BANG[n])return(BANG[n+'|'+d.con]||BANG[n])(d,M,o);const obj=duNg(d);const t=thongSo(obj);const roi=obj.userData.hop?L.cumRoi(obj.userData.hop):null;
 const s=L.phongChup(NENMAU[n]);if(t.day<0)obj.position.y-=t.day;s.add(obj);const k=L.canhMay(cam,obj,{le:obj.userData.le||1.12,goc:obj.userData.goc?obj.userData.goc:n==='NV'||n==='TP'?[.34,.16,1]:undefined,...o});const S=Math.max(...t.co);{const dc=cam.position.distanceTo(k.c);s.fog.near=Math.max(14,dc*1.35);s.fog.far=Math.max(40,dc*3.4);}
 const e=M.chup(s,cam,{N:o.N||9,R:S*1.05+.05,tam:k.c.toArray(),xa:S*3+3});const a=e.toDataURL('image/webp',.86);
 const x=document.createElement('canvas');x.width=x.height=64;const c=x.getContext('2d');c.drawImage(e,0,0,64,64);const px=c.getImageData(0,0,64,64).data;const mau=new Set();for(let i=0;i<px.length;i+=4)mau.add((px[i]>>5)*64+(px[i+1]>>5)*8+(px[i+2]>>5));
 if(!o.giu)obj.traverse(m=>m.geometry?.dispose());delete t.b;return{anh:a,...t,roi,mau:mau.size};}
