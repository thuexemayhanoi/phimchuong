// Hiệu ứng thêm cho 200 kịch bản (đợt bổ sung): 4 món. u chạy 0..1.
import {THREE,dung,em,nay,doan,kep,tron,chuong,rng,V,mix,sin,cos,PI,min,max,abs,floor,sqrt,hypot} from '../dai/khuon-hieu.js';
import {hu,ng,TH,SO,CUOI,NGO,GIAN,HET,NGU,BUON,LAC,NG,DA,XA,HO,TI,TO,pf} from './hieu-a.js';
const CA=(m,m2)=>`e .36,.20,.13,4@0,-.10,0:${m};x .03,-.17,0,-.34,.13,-.29,0,-.34,-.13@0,0,0:${m2};x .02,-.06,.08,.08,.08,.0,.17@0,0,0:${m2};s .032,1,.5@.10,.0,.060:#fff;s .017,1,.5@.108,.015,.072:#1c1416`;
const GUONG=[[0,.20],[.13,.10],[.10,-.09],[-.02,-.20],[-.13,-.06],[-.09,.12]];
const manhG=(k=1,i=0)=>{const q=GUONG.map(([x,y],j)=>{const r=rng(i*7+j+1);r();return[x*(.8+r()*.45)*k,y*(.85+r()*.4)*k];});const s=(d,f,m,z)=>`x ${d},${q.map(([x,y])=>`${(x*f).toFixed(3)},${(y*f).toFixed(3)}`).join(',')}@0,0,${z}:${m}`;return`${s(.022,1.10,'#e8b53a~',0)};${s(.026,.94,'#c4ecff',.004)};b ${(.035*k).toFixed(3)},${(.22*k).toFixed(3)},.004,.001@${(-.02*k).toFixed(3)},${(-.10*k).toFixed(3)},.021/0,0,-28:#ffffff;b ${(.014*k).toFixed(3)},${(.18*k).toFixed(3)},.004,.001@${(.035*k).toFixed(3)},${(-.10*k).toFixed(3)},.021/0,0,-28:#ffffff`;};
const MAYD=`s .46,.78@-.52,-.02,0:#566078;s .60,.80@.0,-.06,.05:#4a546c;s .46,.78@.54,-.02,0:#566078;s .30,.8@.94,.0,.05:#606a84;s .30,.8@-.92,.0,.05:#606a84;s .42@.16,.34,-.06:#606a84;s .34@-.30,.34,-.05:#6a7590`;
const MATM=`s .075,1.25,.5@-.17,.16,.60:#ffffff mx;s .040,1.25,.5@-.15,.17,.645:#1c1416;s .040,1.25,.5@.19,.17,.645:#1c1416;b .17,.040,.03,.01@-.17,.36,.60/0,0,-20:#1c2030;b .17,.040,.03,.01@.17,.36,.60/0,0,20:#1c2030;w .016,-.10,.05,.66,0,.10,.69,.10,.05,.66:#1c1416`;
export default {
'Tường nước dựng đứng':hu(2.4,XA,[-2.1,0,2.1,2.5],(e,u)=>{const k=em(doan(u,0,.34)),H=.12+2.15*k,n=36,sg=x=>.07*sin(x*3.1+u*12.6)+.04*sin(x*6.3-u*19);
 // tấm nước: mặt trước lượn sóng, trong như kính
 const g=new THREE.BoxGeometry(4.3,1,.62,n,10,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),t=p.getY(i)+.5,z=p.getZ(i);p.setXYZ(i,x,t*(H+sg(x)*k),z+.05*sin(x*4+t*5+u*12.6)*k+(t>.95?.10*k:0));}g.computeVertexNormals();
 e.luoi(new THREE.PlaneGeometry(4.3,H*.98),'#2f9ad0',0,H*.49,-.98,{op:.55});
 const M=new THREE.MeshPhysicalMaterial({color:'#5cc8f0',transparent:true,opacity:.50,roughness:.06,clearcoat:1,depthWrite:false});e.luoi(g,M,0,0,-.62);
 for(let j=0;j<5;j++)e.tia([-1.7+j*.85,H*.98,-.28],[-1.25+j*.85,.05,-.26],'#eafaff',.05,.30*k,{w1:.16});
 for(let j=0;j<9;j++){const y=H*((j*.137+u*.55)%1);const P=[];for(let i=0;i<=18;i++){const x=-2.1+i/18*4.2;P.push([x,y+.05*sin(x*3+j+u*12),-.27]);}e.ong(P,.010,'#d4f4ff',{sang:1,op:.55*k});}
 // bọt trên đỉnh
 e.hat(70,'puff',['#ffffff','#e4f8ff','#c4ecfb'],(i,r)=>{const x=-2.1+4.2*r();return{p:[x,H+sg(x)*k+.02+r()*.09,-.62+(r()-.3)*.62],s:(.06+r()*.10)*(.3+.7*k)};},5,{vl:1});
 // cá bơi bên trong
 if(k>.35)[['#ff8a3a','#e0561e',.62,1.55,1],['#ffd23e','#e89a1e',-.9,1.05,-1],['#f4f8ff','#a8c4e0',.1,2.0,1],['#ff6a8a','#d93a5a',1.35,.95,-1],['#8ae08a','#3fa85a',-1.5,1.75,1]].forEach(([m,m2,x,y,s],i)=>{const X=((x+s*u*1.5+2.0+4)%4)-2.0;e.d(CA(m,m2),X,y*k+.06*sin(u*12+i),-.36,1.05,s>0?.15:PI-.15,0,.10*sin(u*25+i));});
 e.hat(26,'cau','#f4fcff',(i,r)=>{const t=(u*.9+r())%1;return{p:[(r()-.5)*4.0,t*H*.96,-.34],s:.012+r()*.022};},9,{op:.8});
 // dân làng ngửa mặt nhìn, một người giơ tay đỡ
 [['Bà Bán Cá',0,.80,{mieng:'mim',ng:.6},{vaiP:[-2.45,0,-1.0],vaiT:[-2.45,0,1.0],khuyuP:[-.1,0,.3],khuyuT:[-.1,0,-.3],chanP:[0,0,-.28],chanT:[0,0,.28]}],['Tèo',-.95,.62,NGO,null],['Cu Hỏi',.92,.60,NGO,TH.gioP],['Bác Gạo',-1.6,.66,SO,null],['Cô Bảy',1.60,.66,SO,null]].forEach(([t,x,q,m,th],i)=>ng(e,t,{x,z:.55+(i?.18:0),k:q,r:PI-(x*.18),m,the:th||undefined}));
 e.vet?.();pf(e,doan(u,.0,.45),0,.05,-.1,{n:26,R:1.9,cao:.35,m:['#ffffff','#d4f2fc']});
 if(u<.5)e.giot(0,.1,-.2,{n:40,R:1.9,cao:.9*k+.1});},{goc:[.12,.10,1]}),
'Mảnh gương bay theo người':hu(2.2,TI,[-2.0,0,2.0,2.3],(e,u)=>{
 // mảnh gương lơ lửng khắp trời
 for(let i=0;i<26;i++){const r=rng(i*3+5),x=(r()-.5)*4.2,y=1.42+r()*1.0,z=-.7-r()*.9;const a=u*6.28*(i%2?1:-1)+r()*6;e.d(manhG(.62+r()*.4,i),x+.08*sin(a),y+.07*sin(a*1.5),z,1,.7*sin(a),.25*cos(a),r()*6);if((i+floor(u*12))%7===0)e.q('#ffffff',x,y,z+.1,.20,.85);}
 // năm người đi, mỗi người một mảnh ngang mặt
 [['Tèo',-1.42,NGO],['Bà Xôi',-.72,SO],['Minh chủ',.02,BUON],['Cu Hỏi',.72,CUOI],['Ông Đô Vật',1.42,LAC]].forEach(([t,x,m],i)=>{const q=.66,b=.05*sin(u*25+i*1.3),s=.06*sin(u*6.28+i);ng(e,t,{x:x+s,z:.0+(i%2)*.16,k:q,r:.95,dt:'đi',t:u*2.2+i*.3,m});const X=x+s+.40,Y=1.06+b,Z=.34+(i%2)*.16;e.d(manhG(.86,i+40),X,Y,Z,1,.35+.14*sin(u*9+i),0,.10*sin(u*8+i));if(chuong((u*1.3+i*.21)%1,0,.3)>.4){const c=chuong((u*1.3+i*.21)%1,0,.3);e.q('#ffffff',X+.05,Y+.10,Z+.08,.20*c,1);e.tia([X+.05-.13*c,Y+.10,Z+.09],[X+.05+.13*c,Y+.10,Z+.09],'#ffffff',.010,.95,{w1:.003});e.tia([X+.05,Y+.10-.13*c,Z+.09],[X+.05,Y+.10+.13*c,Z+.09],'#ffffff',.010,.95,{w1:.003});}for(let j=1;j<4;j++)e.q('#e8f8ff',X-.11*j,Y-.03*j,Z-.06,.07,.5-.11*j);});},{goc:[.10,.12,1]}),
'Đám mây bám theo người':hu(1.8,'#9fb4cc',[-2.0,0,2.0,2.4],(e,u)=>{const x0=.10*sin(u*12.6),y=1.86+.05*sin(u*25);
 e.d(MAYD,-.05+x0,y,.0,1.06,0,0,-.06+.03*sin(u*12));e.d(MATM,-.05+x0,y,.02,1.06,.16,0,-.06+.03*sin(u*12));
 for(let j=0;j<3;j++)e.vong(-1.35-j*.22+x0,y+.10-j*.16,-.1,.10-j*.02,.016,'#e4ecf6',.8-j*.2,{cung:4});
 e.mua('#dceeff',{n:110,cao:1.45,R:1.9,x:-.05+x0,s:[.016,.17,.016],xien:.10,nghieng:-.10,v:2.6});
 for(let i=0;i<7;i++){const r=rng(i+3),t=(u*2+r())%1;e.vong((r()-.5)*1.9,.02,(r()-.3)*.8,.03+.17*t,.011,'#ffffff',1-t,{rx:PI/2});}
 [['Bác Gạo',-.62,SO],['Chị Giao Bánh',-.02,HET],['Cu Hỏi',.52,NGO],['Ông Ve Chai',-1.20,SO]].forEach(([t,x,m],i)=>{ng(e,t,{x:x+.05*sin(u*12+i),z:.32-(i%2)*.34,k:[.66,.66,.56,.64][i],r:1.05,dt:'chạy',t:u*1.8+i*.22,m,...(i===1?{the:TH.dau}:{})});});
 pf(e,(u*1.6)%1,-1.35,.03,.3,{n:12,R:.35,cao:.22});
 for(let i=0;i<6;i++){const Y=.35+i*.20;const s=(u*2+i*.3)%1;e.tia([-1.2-s*.5,Y,.5],[-1.75-s*.5,Y,.5],'#ffffff',.006,.8*(1-s),{w1:.02});}
 // phía trước trời vẫn nắng
 e.q('#ffe27a',1.72,2.05,-.7,.62,.9);e.cau(1.72,2.05,-.6,.20,'#ffd23e',1);for(let i=0;i<10;i++){const a=i/10*6.28+u*1.2;e.tia([1.72+cos(a)*.26,2.05+sin(a)*.26,-.6],[1.72+cos(a)*.38,2.05+sin(a)*.38,-.6],'#ffb52e',.022,.95,{w1:.008});}}),
'Cây đa nhấc gốc chạy':hu(1.4,NG,[-2.0,0,2.0,2.75],(e,u)=>{const k=em(doan(u,0,.22)),w=u*25.1,x=tron(-.55,.55,em(doan(u,.1,1))),b=.30*k+.09*abs(sin(w))*k,ng0=-.10*k+.05*sin(w)*k;
 // tán và thân
 const la=e._('tan',()=>{const g=new THREE.Group();g.add(dung('f .98,210,.17,.64,5@0,-.63,0:#3f8a2f;f .98,210,.17,.64,9@0,-.63,0:#5aa83a;f 1.0,190,.16,.64,13@0,-.63,0:#7cc452;s .80,.66@0,-.50,0:#2f6a24'));return g;});
 e.dat(la,x+.02-sin(ng0)*1.6,b+1.78+.03*sin(w*2),0,[1+.02*sin(w*2),1-.03*sin(w*2),1],0,0,ng0*1.2);
 e.d('c .25,.95,.19@0,0,0:gx;w .11,0,.80,0,.25,1.02,.06,.52,1.22,.05:gx mx;s .30,.42@0,-.02,0:gx;s .070,1.25,.5@-.095,.50,.205:#ffffff mx;s .038,1.25,.5@-.08,.505,.235:#1c1416;s .038,1.25,.5@.11,.505,.235:#1c1416;b .13,.034,.05,.012@-.10,.68,.215/0,0,-16:#4a2c18;b .13,.034,.05,.012@.10,.68,.215/0,0,16:#4a2c18;s .060,1.2,.5@0,.28,.215:#5a1c14;s .035,.6,.5@0,.28,.240:#ff8a8a',x,b+.20,0,1,.28,0,ng0);
 // râu rễ bay ngược ra sau
 for(let i=0;i<9;i++){const X=x-.62+i*.155,Y=b+1.42,d=.28+.16*sin(w+i);e.ong([[X,Y,.10+.3*((i%3)-1)],[X-d*.5*k,Y-.34,.10+.3*((i%3)-1)],[X-d*k-.02,Y-.62-.1*(i%2),.10+.3*((i%3)-1)]],.016,'#a8763f',{});}
 // rễ làm chân chạy
 for(let i=0;i<6;i++){const f=w+i*PI/3*2,s=(i%2?1:-1),X=x+(i-2.5)*.115,Z=s*.14,lx=.34*sin(f)*k,ly=max(0,cos(f))*.20*k;const A=[X,b+.26,Z*.7],C=[X+lx,max(.04,ly+.04),Z*1.5],B=[(A[0]+C[0])/2+.10*k,(A[1]+C[1])/2+.08,Z*1.25];e.ong([A,B,C,[C[0]+.12,C[1]-.01,C[2]]],.056,'#8a5a34',{});}
 // hố đất để lại và bụi
 e.d('s .46,.30@0,0,0:dat;s .30,.28@.0,.06,0:#5a3a22;s .10,.6@.42,.0,.16:dat;s .08,.6@-.40,.0,.20:dat;s .07,.6@.30,.0,.34:dat',-.95,-.06,-.05,1);
 pf(e,doan(u,.02,.5),-.8,.03,.1,{n:26,R:.8,cao:.6});for(let j=0;j<3;j++)pf(e,(u*2.2+j/3)%1,x-.45-j*.14,.03,.15,{n:9,R:.30,cao:.24,sd:j+5});
 e.hat(20,'la',['#7cc452','#5aa83a','#c9b03a'],(i,r)=>{const t=(u*1.1+r())%1;return{p:[x-.2-r()*1.3-t*.6,2.3-t*2.1,(r()-.5)*1.1],s:[.055,.014,.035],r:[t*9+i,t*7,i]};},6,{vl:1});
 for(let i=0;i<7;i++){const Y=.5+i*.28;e.tia([x-.95,Y,.35],[x-.95-(.5+.2*(i%3)),Y,.35],'#ffffff',.005,.8*k,{w1:.022});}
 ng(e,'Ông Thợ Cạo',{x:x+1.12,z:.25,k:.58,r:1.2,dt:'chạy',t:u*1.4,m:HET});}),
};
