// Diễn cho thứ không có khung người: bốn chân, có cánh, bò sát, đám đông, nhóm vài người đứng chung. Nhịp chân cũng chạy theo quãng đường.
import {THREE,sin,cos,PI,abs,max,min,kep,tron,em,nhieu,ngau} from './nen.js';
const X=(j,q,x=0,y=0,z=0)=>{if(!j?.quaternion||!q)return;j.quaternion.copy(q);j.rotation.x+=x;j.rotation.y+=y;j.rotation.z+=z;};
export const dsChan=c=>(Array.isArray(c)?c:c?.children?.length>1?c.children:[c]).map(x=>x?.rotation?x:x?.g||x?.goc).filter(x=>x?.rotation);
// o: {v: tốc độ, s: quãng đường, to: độ mở miệng, soi: độ sôi nổi 0..1, seed, co}
export function dienKhac(d,t,o){const p=d.p,J=p.J||{},Q=d.J0,s=o.seed,R={x:0,y:0,z:0,rx:0,ry:0,rz:0},di=o.v>.02,w=kep(o.v/.3);
 const nhom=p.nhip||(!Object.keys(J).length&&p.g.children.length<=14&&p.g.children.every(c=>c.type==='Group')?p.g.children:null);
 if(nhom){d.n0??=nhom.map(g=>({y:g.position.y,z:g.rotation.z,x:g.position.x}));nhom.forEach((g,i)=>{const a=s+i*2.1,n=t*(2.1+.35*i)+a,nh=max(0,sin(t*(8.4+i*.9)+a)),di_=di?abs(sin(o.s*5.2+i*2)):0;g.position.y=d.n0[i].y+.020*(1+sin(n))+.17*o.soi*nh+.07*di_;g.position.x=d.n0[i].x+.022*sin(n*.5)*(1+1.6*o.soi);g.rotation.z=d.n0[i].z+.016*sin(n*.5)+.030*o.soi*sin(t*8.4+a);});return R;}
 const ph=o.s*(4.6/(o.co||1)),th=sin(t*2.2+s);
 if(J.chanTP){const g=.75*w;X(J.chanTP,Q.chanTP,g*sin(ph));X(J.chanTT,Q.chanTT,-g*sin(ph));X(J.chanSP,Q.chanSP,-g*sin(ph+.3));X(J.chanST,Q.chanST,g*sin(ph+.3));R.y=.035*w*abs(cos(ph))+.10*o.soi*max(0,sin(t*8+s));R.rx=.02*w*sin(ph*2);}
 if(J.chanP&&!J.chanTP){const g=.85*w;X(J.chanP,Q.chanP,g*sin(ph*1.6));X(J.chanT,Q.chanT,-g*sin(ph*1.6));R.y+=.03*w*abs(cos(ph*1.6));}
 if(J.chan&&!J.chanTP){const L=dsChan(J.chan);d.c0??=L.map(c=>c.rotation.clone());L.forEach((c,i)=>{c.rotation.copy(d.c0[i]);c.rotation.z+=(.05+.28*w)*sin(ph*2.4+t*2+i*1.9);c.rotation.y+=.25*w*cos(ph*2.4+i*1.9);});R.x=.02*sin(t*3);}
 if(J.canhP||J.canhT){const f=sin(t*(o.canh||15)+s)*(.35+.5*max(w,o.soi,o.bay||0));X(J.canhP,Q.canhP,0,0,f);X(J.canhT,Q.canhT,0,0,-f);R.y+=(o.bay||0)*(.10*sin(t*3.1+s))+.01*th;}
 if(J.duoi)X(J.duoi,Q.duoi,.08*th,.42*sin(t*(3+5*o.soi)+s),0);
 if(J.than?.scale){d.t0??=J.than.scale.clone();J.than.scale.copy(d.t0);J.than.scale.y*=1+.020*th;}
 if(J.dau)X(J.dau,Q.dau,-.26*o.to+.05*sin(t*2.1+s)+(di?.06*sin(ph*2):0),.20*nhieu(t*.7,s),.05*nhieu(t*.9,s+3));
 if(J.cangP){X(J.cangP,Q.cangP,0,.2*sin(t*3+s),.15*sin(t*4));X(J.cangT,Q.cangT,0,-.2*sin(t*3+s+1),-.15*sin(t*4+1));}
 for(const con of[].concat(J.con||[],J.dot||[],J.kien||[]).filter(c=>c?.position).slice(0,40)){(d.con??=new Map());if(!d.con.has(con))d.con.set(con,con.position.clone());const q=d.con.get(con),i=ngau(d.con.size*0+q.x*991|0,5)*9;con.position.copy(q);con.position.y+=(J.dot?.16:.05)*abs(sin(t*(J.dot?2.4:6)+q.x*3+i))*(J.dot?sin(t*2.4+q.x*2):1);}
 if(J.dia){X(J.dia,Q.dia,0,t*1.2,0);R.y=.06*sin(t*2.2);}
 if(!J.chanTP&&!J.canhP){const b=abs(sin(t*(di?9:2.3)+s));R.y+=(di?.07:.014)*b+.14*o.soi*max(0,sin(t*8+s));R.rz=(di?.07:.014)*sin(t*(di?9:1.7)+s);}
 return R;}
