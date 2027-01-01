// Nhân vật: khung thân, tóc, trang phục, phụ kiện, dàn vai và động tác.
import {THREE,cv,tex,mat,mix,rng,dung,vl,chuVua} from './loi.js';
import {nguoi,dat,aoBi,vai,veMat,BIEUCAM} from './nguoi.js';
export {BIEUCAM,dat};
const T='#18141a';
// ---------- tóc: mỗi kiểu là một hàm nhận bộ đồ nghề của nguoi() ----------
const X1=new THREE.Vector3(1,0,0);
const d1=(k,s)=>{const g=dung(s.replace(/:T(?=[ ;]|$)/g,':'+k.mau));k.T.add(g);return g;};
// lọn tỏa từ xoáy ra quanh đầu
const xoay=(k,n,l,w=.17,cao=.07,tu=0,den=6.283,cong=-.28)=>{for(let i=0;i<n;i++){const a=tu+(i+.5)/n*(den-tu),c=Math.cos(a),s=Math.sin(a);k.L(l+k.r()*.04,w,.12,cong,k.V(c*.05,k.HH+cao,s*.05-.03),k.V(c,.34,s*.9),k.V(-s,0,c),0,.25);}};
// rẽ ngôi: gốc ở x0, vuốt sang hai bên
const re=(k,x0,n=5,l=.42,cao=.05)=>{for(const q of[-1,1])for(let i=0;i<n;i++){const z=k.HD*.40-i*.105,dai=q*x0>0?.62:1.12;k.L(l*dai*(1-.05*i)*(i?1:.86),.20,.12,i?.50:.30,k.V(x0-q*.015,k.HH+cao,z),k.V(q,i?.10:.0,i?0:.30),k.V(0,0,-q),0,.3);}};
const duoi=(k,L)=>{for(const[x,z,l,rx,rz]of L)d1(k,`n ${l},.18,.16,-.25,.2@${x},.56,${z}/${rx},0,${rz}:T`);};
export const TOC={
 'đầu đinh':k=>{k.chom(-.02);for(let j=0;j<5;j++)for(let i=0;i<6;i++){const x=(i-2.5)*.108,z=.20-j*.115;k.L(.115+k.r()*.03,.085,.085,.05,k.V(x,k.HH-.01,z),k.V(x*.9,1,z*.55),X1,0,.25);}},
 'tóc ngắn rẽ ngôi':k=>{k.chom(.04);re(k,-.13);k.hai(.24);},
 'tóc xoăn':k=>d1(k,`s .16@-.24,.50,.12:T n4,.16,0,0;s .16@-.26,.56,-.02:T n4,.17,0,0;s .16@-.24,.52,-.18:T n4,.16,0,0;s .13@.32,.36,.05:T mx;s .13@.33,.22,-.08:T mx;s .13@.32,.36,-.20:T mx;s .14@-.20,.62,.05:T n3,.20,0,0;s .11@-.22,.46,.23:T n5,.11,0,0;s .16@-.2,.2,-.26:T n3,.2,0,0;s .15@-.2,.36,-.26:T n3,.2,0,0`),
 'tóc búi':k=>{k.chom(.05);k.mai(5,.25,[0,.04]);k.hai(.40);d1(k,`s .15,.95@0,.60,-.16:T;d .11,.028@0,.63,-.16:#ff5d73`);},
 'tóc đuôi ngựa':k=>{d1(k,`b .075,.36,.24@.318,.26,-.12,.035:T mx`);k.chom(.05);k.mai(6,.24,[0,.05,-.02]);k.hai(.27);d1(k,`d .08,.03@0,.52,-.33/70,0,0:#ffd23e`);duoi(k,[[0,-.33,.66,206,0],[.06,-.35,.54,202,-12],[-.06,-.35,.54,202,12],[0,-.40,.50,200,0]]);},
 'tóc bím hai bên':k=>{k.chom(.05);k.mai(6,.25,[0,.04,-.02]);k.hai(.20,2);d1(k,`s .085@.36,.24,.0:T mx;s .085@.385,.12,.0:T mx;s .08@.395,.0,.0:T mx;s .072@.40,-.11,.0:T mx;d .055,.024@.40,-.12,.0:#ff5d73 mx;s .062,1.3@.40,-.25,.0:T mx`);},
 'tóc bạc ngắn':k=>{k.chom(.02);re(k,.13,5,.38,.04);k.hai(.17,2);},
 'tóc mái bằng':k=>{k.chom(.07);for(let i=0;i<6;i++){const x=(i-2.5)*.112;d1(k,`b .118,.27,.09@${x.toFixed(3)},.345,.262/-5,0,0,.03:T`.replace('/-5,0,0,.03','/-5,0,0'));}d1(k,`b .10,.46,.36@.335,.14,.03,.045:T mx;b .66,.4,.12@0,.10,-.26,.05:T`);},
 'tóc dài thẳng':k=>{k.chom(.04);re(k,.0,3,.40);d1(k,`b .70,1.02,.17@0,-.40,-.26,.08:T;b .12,.86,.28@.345,-.28,-.05,.05:T mx`);for(const q of[-1,1])k.L(.62,.17,.12,.12,k.V(q*.27,k.HH-.02,.20),k.V(q*.16,-1,.06),k.V(0,0,-q),0,.4);},
 'tóc búi cao':k=>{k.chom(.03);k.mai(4,.22,[0,.05]);k.hai(.25,2);d1(k,`c .13,.10,.10@0,.61,-.04:T;s .18,.85@0,.67,-.04:T;d .12,.03@0,.65,-.04:vang;c .012,.52@.0,.60,-.02/0,0,78:#d9432f`);},
 'tóc húi cua':k=>{k.chom(-.035,1.05);d1(k,`b .56,.07,.46@0,.575,-.01,.03:T`);for(let i=0;i<7;i++)k.L(.12,.10,.08,.05,k.V((i-3)*.088,k.HH-.03,.235),k.V((i-3)*.02,1,.18),X1,0,.35);},
 'tóc xù':k=>d1(k,`f .40,120,.15,.72,3@0,.36,-.05:T;b .66,.3,.4@0,.36,-.09,.12:T;s .12@.36,.24,-.05:T mx;s .12@.34,.38,.06:T mx`),
 'tóc vuốt ngược':k=>{k.chom(.02);for(let j=0;j<2;j++)for(let i=0;i<6;i++){const u=(i-2.5)/2.5;k.L(.56-j*.10,.155,.12,-.10,k.V(u*.27,k.HH-.03+j*.045,.295-j*.16),k.V(u*.05,.42,-.90),X1,0,.4);}k.hai(.16,2);},
 'tóc bạc búi':k=>{d1(k,`b .075,.36,.24@.318,.26,-.12,.035:T mx`);k.chom(.02);re(k,.0,4,.36,.04);k.hai(.18,2);d1(k,`s .15,.92@0,.40,-.40:T;d .12,.02@0,.45,-.36/90,0,0:#8a5ab5;c .010,.42@0,.36,-.46/0,0,72:gd`);},
 'tóc tém':k=>{k.chom(.03);re(k,-.18,4,.46);for(const[x,l]of[[.18,.30],[.10,.25],[0,.21]])k.L(l,.15,.12,.30,k.V(x,k.HH+.04,.21),k.V(.45,-.8,.55),X1,0,.1);k.hai(.30,3);},
 'đầu hói':k=>d1(k,`b .10,.20,.42@.33,.20,-.05,.04:T mx;b .66,.24,.10@0,.16,-.27,.05:T;w .008,-.05,.58,.05,.05,.66,.02,.16,.60,.0:T;w .008,-.02,.58,.0,.06,.65,-.03,.18,.59,-.04:T`),
 'tóc nấm':k=>{d1(k,`b .80,.36,.70@0,.41,-.02,.17:T;b .13,.34,.44@.335,.16,-.08,.055:T mx;b .70,.36,.18@0,.14,-.24,.07:T`);for(let i=0;i<7;i++){const u=(i-3)/3;k.L(.19-.02*Math.abs(u),.13,.08,.06,k.V(u*.27,.555,.315-.03*u*u),k.V(0,-1,.02),X1,0,.6);}},
 'tóc tết dài':k=>{d1(k,`b .075,.36,.24@.318,.26,-.12,.035:T mx`);k.chom(.05);k.mai(6,.24,[.02,.05,-.01]);k.hai(.22,2);d1(k,`s .11,.9@0,.32,-.36:T;s .11,.9@.03,.18,-.38:T;s .11,.9@-.03,.04,-.39:T;s .10,.9@.03,-.09,-.39:T;s .10,.9@-.03,-.21,-.39:T;s .09,.9@.02,-.33,-.39:T;d .06,.025@0,-.34,-.39:#46c7d8;s .065,1.5@0,-.52,-.39:T`);},
 'tóc nhuộm':k=>{k.chom(.03);k.hai(.24);k.mai(5,.20,[0,.05]);const m=['#ff5da8','#46c7f0','#ffd23e','#7ed957','#b57bee','#ff8a3c'];m.forEach((c,i)=>{const u=(i-2.5)/2.5;d1(k,`n ${(.42-.09*Math.abs(u)).toFixed(3)},.17,.15,.35,.1@${(u*.24).toFixed(3)},.57,${(.10-.06*(i%2)).toFixed(3)}/12,0,${(-u*24).toFixed(0)}:${c}`);});},
 'tóc chỏm thời xưa':k=>d1(k,`b .20,.06,.18@0,.57,.02,.03:T;c .05,.10,.04@0,.60,.0:T;d .045,.02@0,.65,.0:#d9432f;n .20,.13,.10,.5,.2@0,.70,.0/18,0,0:T;n .16,.10,.10,.4,.2,.4@0,.70,.0/0,0,-30:T;n .16,.10,.10,.4,.2,-.4@0,.70,.0/0,0,30:T;b .10,.10,.14@.30,.44,-.02,.03:T mx`),
};
// ép tóc phẳng dưới mũ (trừ chỏm lá của Bi)
export function epToc(J,tran=.615){const T=J.toc;T.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(T.matrixWorld).invert(),v=new THREE.Vector3(),A=new THREE.Matrix4(),B=new THREE.Matrix4();T.traverse(m=>{if(!m.isMesh||m.userData.la)return;A.multiplyMatrices(inv,m.matrixWorld);B.copy(A).invert();const g=m.geometry=m.geometry.clone(),p=g.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(A);if(v.y>tran){v.y=tran;}const n=Math.max(Math.abs(v.x)/.335,Math.abs(v.z+.01)/.285);if(v.y>.38&&n>1){v.x/=n;v.z=(v.z+.01)/n-.01;}v.applyMatrix4(B);p.setXYZ(i,v.x,v.y,v.z);}});}
// ---------- trang phục: ao, quan + tranh ngực + khối gắn thêm ----------
export const tranhAo={
 so:(m='#e3e8ee',cv='#d33d35')=>(x,W,H)=>{x.fillStyle=mix(m,'#8fa3b8',.25);x.fillRect(W/2-6,0,12,H);x.fillStyle=mix(m,'#ffffff',.5);x.beginPath();x.moveTo(W/2-130,0);x.lineTo(W/2,110);x.lineTo(W/2+130,0);x.lineTo(W/2+90,0);x.lineTo(W/2,60);x.lineTo(W/2-90,0);x.fill();if(cv){x.fillStyle=cv;x.beginPath();x.moveTo(W/2-34,28);x.lineTo(W/2+34,28);x.lineTo(W/2+18,74);x.lineTo(W/2+42,260);x.lineTo(W/2,312);x.lineTo(W/2-42,260);x.lineTo(W/2-18,74);x.fill();}for(let i=0;i<5;i++){x.fillStyle='#8fa3b8';x.beginPath();x.arc(W/2+(cv?70:0),150+i*76,9,0,7);x.fill();}},
 khan:(x,W,H)=>{x.fillStyle='#d9e6f7';x.fillRect(W/2-5,0,10,H);x.fillStyle='#d33d35';x.beginPath();x.moveTo(W/2-80,0);x.lineTo(W/2+80,0);x.lineTo(W/2+28,120);x.lineTo(W/2+60,230);x.lineTo(W/2,180);x.lineTo(W/2-60,230);x.lineTo(W/2-28,120);x.fill();x.fillStyle='#28508e';for(let i=0;i<4;i++){x.beginPath();x.arc(W/2+30,270+i*62,8,0,7);x.fill();}x.strokeStyle='#28508e';x.lineWidth=6;x.strokeRect(W*.64,190,110,90);},
 vest:(m)=>(x,W,H)=>{x.fillStyle='#f4efe4';x.beginPath();x.moveTo(W/2-120,0);x.lineTo(W/2+120,0);x.lineTo(W/2,270);x.fill();x.fillStyle='#b5342b';x.beginPath();x.moveTo(W/2-34,20);x.lineTo(W/2+34,20);x.lineTo(W/2+20,70);x.lineTo(W/2+42,230);x.lineTo(W/2,280);x.lineTo(W/2-42,230);x.lineTo(W/2-20,70);x.fill();x.fillStyle=mix(m,'#000000',.22);for(const s of[-1,1]){x.beginPath();x.moveTo(W/2+s*120,0);x.lineTo(W/2+s*200,70);x.lineTo(W/2+s*150,110);x.lineTo(W/2,290);x.lineTo(W/2+s*70,120);x.fill();}for(let i=0;i<3;i++){x.fillStyle='#e8c25a';x.beginPath();x.arc(W/2+18,320+i*62,11,0,7);x.fill();}},
 soc:(a,b,n=6,doc=false)=>(x,W,H)=>{for(let i=0;i<n;i+=1){x.fillStyle=i%2?a:b;if(doc)x.fillRect(i*W/n,0,W/n,H);else x.fillRect(0,i*H/n,W,H/n);}},
 hoa:(m='#fff',c='#ffd23e',n=16)=>(x,W,H)=>{const r=rng(n);for(let i=0;i<n;i++){const X=r()*W,Y=r()*H;x.fillStyle=m;for(let k=0;k<5;k++){const a=k*1.257;x.beginPath();x.arc(X+Math.cos(a)*20,Y+Math.sin(a)*20,15,0,7);x.fill();}x.fillStyle=c;x.beginPath();x.arc(X,Y,12,0,7);x.fill();}},
 cham:(m='#fff',s=20)=>(x,W,H)=>{x.fillStyle=m;for(let j=0;j<8;j++)for(let i=0;i<8;i++){x.beginPath();x.arc(i*68+(j%2)*34,j*66+20,s,0,7);x.fill();}},
 so10:(n,m='#fff')=>(x,W,H)=>{x.fillStyle=m;x.fillRect(0,0,34,H);x.fillRect(W-34,0,34,H);chuVua(x,n,W/2,H*.52,300,260,m);},
 dai:(m)=>(x,W,H)=>{x.strokeStyle=mix(m,'#ffffff',.5);x.lineWidth=9;x.beginPath();x.moveTo(W/2,0);x.quadraticCurveTo(W*.60,110,W*.92,210);x.stroke();x.fillStyle='#ffd23e';for(const[a,b]of[[W*.55,60],[W*.68,130],[W*.85,190]]){x.beginPath();x.arc(a,b,12,0,7);x.fill();}tranhAo.hoa(mix(m,'#ffffff',.7),'#ffd23e',7)(x,W,H);},
 baba:(m)=>(x,W,H)=>{x.fillStyle=mix(m,'#000000',.3);x.fillRect(W/2-7,0,14,H);x.beginPath();x.moveTo(W/2-100,0);x.quadraticCurveTo(W/2,120,W/2+100,0);x.fill();for(let i=0;i<5;i++){x.fillStyle='#f3ead6';x.beginPath();x.arc(W/2,110+i*78,11,0,7);x.fill();}x.strokeStyle=mix(m,'#000000',.3);x.lineWidth=8;for(const s of[-1,1])x.strokeRect(W/2+s*140-56,H*.66,112,120);},
 tamgiac:(a,b)=>(x,W,H)=>{for(let i=0;i<6;i++)for(let j=0;j<6;j++){x.fillStyle=(i+j)%2?a:b;x.beginPath();x.moveTo(i*86,j*86);x.lineTo(i*86+86,j*86);x.lineTo(i*86+43,j*86+86);x.fill();}},
 sao:(m='#ffe24a')=>(x,W)=>{x.fillStyle=m;x.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283-1.571,r=i%2?58:138;x.lineTo(W/2+Math.cos(a)*r,260+Math.sin(a)*r);}x.fill();},
 giap:(x,W,H)=>{for(let j=0;j<7;j++)for(let i=-1;i<8;i++){x.fillStyle=(i+j)%2?'#b98a3a':'#a07428';x.beginPath();x.roundRect(i*70+(j%2)*35,j*76,66,86,[4,4,30,30]);x.fill();}},
 yem:(m)=>(x,W,H)=>{x.fillStyle=m;x.beginPath();x.moveTo(W/2-90,40);x.lineTo(W/2+90,40);x.lineTo(W/2+190,H*.55);x.lineTo(W/2+190,H);x.lineTo(W/2-190,H);x.lineTo(W/2-190,H*.55);x.fill();x.strokeStyle=m;x.lineWidth=26;for(const s of[-1,1]){x.beginPath();x.moveTo(W/2+s*80,50);x.lineTo(W/2+s*150,-10);x.stroke();}x.fillStyle=mix(m,'#000000',.25);x.beginPath();x.roundRect(W/2-90,H*.55,180,130,20);x.fill();},
};
const nut='s .018@0,.40,.155:#fff n4,0,-.10,0';
export const PHUC={
 'đồng phục học sinh':{ao:'#ffffff',quan:'#28508e',dai:true,veAo:tranhAo.khan},
 'áo phông quần soóc':{ao:'#46b5a5',quan:'#e8a53c',veAo:tranhAo.sao()},
 'sơ mi quần tây':{ao:'#bcd6ee',quan:'#4a4038',dai:true,tayDai:true,veAo:tranhAo.so('#bcd6ee')},
 'đồ bộ ở nhà':{ao:'#f2a3b8',quan:'#f2a3b8',dai:true,veAo:tranhAo.hoa(),veQuan:tranhAo.hoa()},
 'váy xòe':{ao:'#ff7a5c',quan:'#ff7a5c',vay:true,veAo:tranhAo.cham('#fff3dc',18)},
 'đồ nông dân':{ao:'#6b4a34',quan:'#4a3a30',dai:true,tayDai:true,veAo:tranhAo.baba('#6b4a34'),than:`d .19,.03@0,.0,0:#c9a563`,khan:true},
 'com lê':{ao:'#33425e',quan:'#33425e',dai:true,tayDai:true,veAo:tranhAo.vest('#33425e'),than:`b .10,.06,.02@.15,.36,.155:#fff`},
 'đồ thể thao':{ao:'#d9432f',quan:'#2b2b36',veAo:tranhAo.so10('7')},
 'áo bà ba':{ao:'#7a4a8a',quan:'#25262b',dai:true,tayDai:true,veAo:tranhAo.baba('#7a4a8a')},
 'áo dài':{ao:'#e8506a',quan:'#fbf6ea',dai:true,tayDai:true,veAo:tranhAo.dai('#e8506a'),hong:`b .46,.46,.03@0,-.44,.15,.012:#e8506a%;b .46,.46,.03@0,-.44,-.15,.012:#e8506a%;s .04,1,.4@.1,-.2,.17:#ffd23e;s .04,1,.4@-.1,-.32,.17:#fff`,than:`o .13,.07,.11,.02@0,.49,0:#e8506a%`},
 'áo khoác mùa đông':{ao:'#3a7fc4',quan:'#4a4a5a',dai:true,tayDai:true,than:`b .56,.13,.36@0,.02,0,.06:#3a7fc4%;b .56,.13,.36@0,.16,0,.06:#4a8fd4%;b .56,.13,.36@0,.30,0,.06:#3a7fc4%;b .02,.42,.02@0,.03,.185:#ffd23e;d .17,.06@0,.44,0:#fff3dc%`},
 'áo mưa':{mu:true,la:false,ao:'#ffd23e',quan:'#4d6b3a',tayDai:true,than:`b .58,.52,.38@0,-.10,0,.06:#ffd23e;s .02@0,.30,.20:#d9432f n3,0,-.12,0;d .20,.05@0,.42,0:#ffd23e`,dau:`b .76,.52,.60@0,.12,-.05,.16:#ffd23e;b .80,.08,.20@0,.50,.24,.04:#ffd23e`,bochop:true},
 'tạp dề người bán hàng':{ao:'#f3d9b0',quan:'#6b4a3a',dai:true,veAo:tranhAo.yem('#d9432f'),hong:`b .46,.28,.03@0,-.22,.155,.012:#d9432f%;b .18,.12,.02@.0,-.16,.175:#b3301f%`,than:`b .52,.05,.32@0,-.01,0:#b3301f%`},
 'đồ thợ sửa':{ao:'#5a6f8a',quan:'#3f5570',dai:true,tayDai:true,veAo:tranhAo.yem('#3f5570'),than:`s .02@.10,.38,.155:vang mx;b .05,.12,.03@.13,.16,.165:bac;b .52,.06,.32@0,-.01,0:#6b4023`,ban:false},
 'áo blouse trắng':{ao:'#fbfbf8',quan:'#8fb0c0',dai:true,tayDai:true,veAo:tranhAo.so('#fbfbf8',null),hong:`b .50,.30,.33@0,-.26,0,.04:#fbfbf8%`,than:`w .012,-.12,.52,.10,-.13,.30,.165,-.04,.24,.17,.02,.30,.165:#33363d;w .012,.12,.52,.10,.10,.40,.16,.02,.30,.165:#33363d;c .03,.02@.02,.27,.17/90,0,0:bac;b .10,.08,.02@.15,.30,.155:#e3e8ee;b .02,.09,.02@.16,.33,.17:#3a7fc4`},
 'đồ bảo vệ':{mu:true,ao:'#3f6f9a',quan:'#2b3a52',dai:true,veAo:tranhAo.so('#3f6f9a','#1f2b40'),than:`b .10,.03,.12@.20,.49,0:#ffd23e mx;x .02,-.05,.02,0,-.05,.05,.02,.04,.06,-.04,.06@.15,.32,.16:vang;b .53,.06,.33@0,-.01,0:#25262b;b .07,.06,.02@0,-.01,.17:vang;c .02,.18@.28,-.10,.05:#25262b`,dau:`b .74,.13,.66@0,.52,-.01,.05:#2b3a52;b .80,.08,.72@0,.60,-.01,.035:#3f6f9a;b .50,.03,.20@0,.52,.38/10,0,0:#25262b;x .02,-.05,.02,0,-.05,.05,.02,.04,.06,-.04,.06@0,.60,.36:vang`},
 'áo tứ thân':{ao:'#8a4a2a',quan:'#25262b',vay:true,mauVay:'#25262b',tayDai:true,veAo:tranhAo.yem('#d9432f'),hong:`b .16,.42,.03@.14,-.42,.17/0,0,4,.01:#8a4a2a% mx;b .06,.36,.03@.02,-.36,.19:#5aa544%;b .06,.30,.03@-.05,-.30,.19:#ffd23e%`.replace('/0,0,4,.01:','/0,0,4:'),than:`b .52,.07,.32@0,-.01,0:#5aa544%`},
 'áo the khăn xếp':{ao:'#2b2f45',quan:'#fbf6ea',dai:true,tayDai:true,veAo:tranhAo.dai('#2b2f45'),hong:`b .50,.40,.03@0,-.38,.15,.012:#2b2f45%;b .50,.40,.03@0,-.38,-.15,.012:#2b2f45%`,dau:`d .35,.055@0,.47,-.01:#25262b%;d .34,.055@0,.54,-.01:#2b2f45%;d .32,.05@0,.60,-.01:#25262b%`,khongToc:true},
 'đồ lính xưa':{mu:true,ao:'#b3402a',quan:'#6b4a34',dai:true,veAo:tranhAo.giap,than:`b .54,.07,.34@0,-.01,0:#6b4023;c .05,.02@0,.01,.17/90,0,0:vang`,dau:`k .46,.30@0,.52,-.01:rom();d .44,.02@0,.52,-.01:#d9432f;s .05@0,.80,-.01:#d9432f`,cam:`c .024,1.7@0,-.7,.06:gs;k .05,.22,4@0,1.0,.06:bac;g 10,.04,.14,.03,2@0,.86,.06:#d9432f`},
 'đồ ngủ':{mu:true,la:false,ao:'#8fb8e8',quan:'#8fb8e8',dai:true,tayDai:true,veAo:tranhAo.sao('#fff3b0'),veQuan:tranhAo.cham('#fff3b0',14),dau:`b .72,.16,.64@0,.50,-.01,.07:#8fb8e8%;k .30,.50@.06,.58,-.05/0,0,-26:#8fb8e8%;b .75,.10,.67@0,.44,-.01,.045:#fff%;s .08@.33,.90,-.05:#fff%`,khongMu:false},
 'đồ đi biển':{ao:'#46c7d8',quan:'#ff8a3c',veAo:tranhAo.soc('#46c7d8','#ffffff',8),dep:'#ffd23e',than:`d .30,.09@0,-.04,0:#ff5d73`},
 'đồ công nhân':{mu:true,ao:'#ff8a2a',quan:'#3f5570',dai:true,tayDai:true,than:`b .52,.05,.32@0,.12,0:#e8f0a0;b .52,.05,.32@0,.28,0:#e8f0a0;b .04,.50,.32@.15,.0,0:#e8f0a0 mx`,dau:`b .76,.32,.68@0,.43,-.01,.15:#ffd23e;b .82,.045,.76@0,.42,.0,.02:#ffd23e;b .46,.04,.22@0,.42,.42:#ffd23e;b .08,.05,.56@0,.735,-.01:#e8b92e;b .05,.05,.50@.17,.715,-.01:#e8b92e mx;c .05,.02@0,.60,.335/90,0,0:#fff6cf*`},
 'đồ biểu diễn':{ao:'#8a3ab5',quan:'#25262b',dai:true,tayDai:true,veAo:tranhAo.sao(),than:`d .13,.05@0,.48,0:#ffd23e;b .60,.09,.34@0,.42,0,.04:#ffd23e;b .04,.12,.02@.24,.32,.16:#ffd23e mx;s .02@.10,.10,.16:vang;s .02@-.12,.16,.16:vang;s .02@.16,.22,.16:vang`},
 'đồ hóa trang lễ hội':{mu:true,la:false,ao:'#ff9f43',quan:'#d9432f',dai:true,tayDai:true,veAo:tranhAo.tamgiac('#ffd23e','#d9432f'),veQuan:tranhAo.tamgiac('#46c7d8','#ff9f43'),than:`d .22,.07@0,.44,0:#7ed957%;s .035@.20,.42,.12:vang mx;s .035@0,.40,.24:vang`,dau:`k .20,.52@.16,.52,0/0,0,-34:#d9432f mx;d .34,.05@0,.49,-.01:#ffd23e;s .06@.50,.78,0:vang mx;k .16,.46@0,.56,0:#46c7d8;s .06@0,1.0,0:vang`},
 // bộ riêng của dàn vai
 'bi':{ao:'#f5ae1b',quan:'#4d6b3a',veAo:aoBi,bang:true,bi:true},
 'tết':{mu:true,la:.63,ao:'#d9232a',quan:'#fbf6ea',dai:true,tayDai:true,veAo:tranhAo.dai('#d9232a'),hong:`b .46,.36,.03@0,-.34,.15,.012:#d9232a%;b .46,.36,.03@0,-.34,-.15,.012:#d9232a%`,than:`o .13,.06,.11,.02@0,.49,0:vang`,dau:`d .345,.05@0,.49,-.01:#d9232a%;d .335,.05@0,.555,-.01:#b3161c%;d .32,.045@0,.61,-.01:#d9232a%`},
 'thời xưa':{ao:'#8a6a4a',quan:'#6b4a34',veAo:tranhAo.baba('#8a6a4a'),than:`b .52,.06,.32@0,-.01,0:#d9432f%;b .05,.22,.03@.16,-.18,.16:#d9432f%`,dep:'#8a5a34'},
};
// ---------- phụ kiện ----------
export const PHUKIEN={
 'nón lá':{mu:true,dau:`k .62,.42@0,.46,-.01:rom();d .605,.012@0,.455,-.01:gd;d .42,.008@0,.59,-.01:#c9a045;d .24,.008@0,.72,-.01:#c9a045;w .010,.32,.46,.06,.28,.0,.18,0,-.06,.24,-.28,.0,.18,-.32,.46,.06:#d9432f`},
 'mũ lưỡi trai':{mu:true,dau:`b .75,.29,.67@0,.41,-.01,.14:#3a7fc4;b .54,.045,.30@0,.42,.43/8,0,0:#2f6aa8;s .035,.6@0,.69,-.01:#ffd23e;x .02,0,.09,.022,.03,.086,.028,.035,-.01,.053,-.073,0,-.035,-.053,-.073,-.035,-.01,-.086,.028,-.022,.03@0,.56,.335/-8,0,0:#ffd23e`},
 'mũ bảo hiểm':{mu:true,dau:`b .84,.46,.76@0,.31,-.01,.20:#d9432f;b .855,.05,.775@0,.33,-.01,.02:#25262b;b .50,.045,.22@0,.345,.44/10,0,0:#25262b;b .10,.47,.77@0,.312,-.01,.05:#fff;w .014,.41,.36,.02,.34,.0,.18,0,-.05,.22,-.34,.0,.18,-.41,.36,.02:#25262b`},
 'kính cận':{kinh:true},
 'kính râm':{dau:`b .27,.17,.05@.155,.24,.29,.05:#17171c mx;b .10,.03,.05@0,.33,.295:#17171c;b .03,.03,.34@.335,.33,.14:#17171c mx;b .10,.02,.01@.12,.35,.318/0,0,24:#8fa8c8 mx`},
 'khăn quàng':{than:`d .20,.085@0,.42,0:#d9432f%;d .19,.075@0,.50,0:#d9432f%;b .14,.34,.06@.13,.10,.19/-6,0,-6:#d9432f%;b .145,.05,.065@.14,.14,.195/-6,0,-6:#ffd23e%;b .145,.05,.065@.13,.24,.19/-6,0,-6:#ffd23e%`},
 'ba lô':{than:`b .42,.46,.20@0,.02,-.26,.07:#5aa544%;b .30,.20,.08@0,.05,-.38,.04:#4a8f38%;b .43,.14,.21@0,.36,-.26,.05:#4a8f38%;w .03,.15,.48,-.16,.16,.52,.02,.16,.36,.165,.17,.12,.12,.18,.06,-.14:#4a8f38% mx`},
 'túi xách':{than:`w .018,-.18,.52,.0,.10,.30,.17,.30,.06,.10:#8a5530;w .018,-.18,.52,.0,.06,.30,-.17,.30,.06,-.02:#8a5530;b .12,.24,.32@.33,-.16,.04,.04:#a86a3a;b .13,.12,.33@.335,-.03,.04,.03:#8a5530;s .02@.405,-.0,.04:vang`},
 'tạp dề':{than:`b .36,.34,.025@0,.06,.16,.01:#fff3dc%;w .012,.16,.40,.16,.12,.54,.04:#fff3dc mx;b .52,.04,.32@0,.02,0:#d9432f%;b .20,.12,.02@0,.10,.175:#ffd23e%`,hong:`b .44,.30,.025@0,-.25,.165,.01:#fff3dc%;b .44,.03,.03@0,-.25,.168:#d9432f%`},
 'ria mép':{dau:`e .22,.10,.07,3@.09,.16,.30/0,0,-14:#2b1b16 mx;s .035@0,.175,.31:#2b1b16`},
 'râu dài':{dau:`n .62,.34,.16,.18,.12@0,.20,.26/176,0,0:#eceae4;n .46,.20,.14,.15,.12,.2@.14,.20,.24/176,0,-8:#eceae4;n .46,.20,.14,.15,.12,-.2@-.14,.20,.24/176,0,8:#eceae4;e .22,.09,.07,3@.09,.17,.31/0,0,-18:#eceae4 mx;b .06,.30,.20@.33,.10,.10,.03:#eceae4 mx`},
 'mũ rơm':{mu:true,dau:`c .66,.035@0,.47,-.01:rom();d .645,.02@0,.465,-.01:gd;b .74,.32,.66@0,.47,-.01,.14:rom();b .77,.08,.69@0,.50,-.01,.03:#d9432f%`},
 'khăn mỏ quạ':{anToc:true,dau:`b .78,.70,.46@0,-.04,-.10,.15:#2b2933%;x .13,-.39,-.05,-.40,.40,-.36,.60,-.22,.70,0,.78,.22,.70,.36,.60,.40,.40,.39,-.05,.13,-.05,.275,.10,.285,.34,.17,.47,0,.565,-.17,.47,-.285,.34,-.275,.10,-.13,-.05@0,-.05,.25:#2b2933%;s .055,.8@0,-.09,.30:#2b2933%;n .24,.13,.05,.3,.2@.02,-.05,.31/170,0,-24:#2b2933%;n .24,.13,.05,.3,.2@-.02,-.05,.31/170,0,24:#2b2933%`},
 'mũ len':{mu:true,dau:`b .76,.34,.68@0,.42,-.01,.16:#8a5ab5%;b .80,.13,.72@0,.40,-.01,.06:#ffd23e%;s .11@0,.73,-.01:#ffd23e%`},
 'đồng hồ đeo tay':{khuyuT:`o .11,.05,.11,.03@0,-.20,0:#25262b;c .065,.03@.0,-.21,.115/90,0,0:vang;c .05,.012@.0,-.20,.135/90,0,0:#fff`},
 'cà vạt':{than:`x .03,-.045,.10,.045,.10,.03,.02,-.03,.02@0,.40,.165:#3a7fc4;x .03,-.03,.0,.03,.0,.07,-.30,0,-.38,-.07,-.30@0,.42,.165:#3a7fc4;b .10,.02,.034@0,.24,.167/0,0,24:#ffd23e;b .11,.02,.034@0,.14,.167/0,0,24:#ffd23e`},
};
// ---------- khung thân ----------
export const KHUNG={
 'trẻ em':{ti:1},'người lớn dáng gầy':{ti:1.14,chan:1.28,than:[1,1.10,1]},'người lớn dáng tròn':{ti:1.12,chan:1.10,than:[1.26,1.04,1.45]},'người già':{ti:1.06,chan:1.05,than:[1.04,1,1.08],cong:.20},'em bé':{ti:.58,chan:.72,than:[1.05,.86,1.15],dau:1.18},
};
export function gan(q,s,mau){if(!s)return;const g=dung(mau?s.replace(/:T(?=[ ;]|$)/g,':'+mau):s);q.add(g);return g;}
// đặt món đồ vào bàn tay, giữ đứng thẳng theo người dù tay đang gập
export function cam(p,j,k,theoTay){const q=p.J[j],a=new THREE.Group();a.add(typeof k==='string'?dung(k):k);a.position.y=-.045;q.add(a);if(!theoTay){p.g.updateMatrixWorld(true);const w=new THREE.Quaternion(),g=new THREE.Quaternion();q.getWorldQuaternion(w);p.g.getWorldQuaternion(g);a.quaternion.copy(w.invert().multiply(g));}return a;}
export function vaiDien(o={}){
 const P={...(typeof o.phuc==='string'?PHUC[o.phuc]:{}),...(typeof o.phuc==='object'?o.phuc:{}),...(o.doi||{})};const K=KHUNG[o.khung||'trẻ em'];const pk=(o.pk||[]).map(k=>typeof k==='string'?PHUKIEN[k]:k);
 const kieu=TOC[o.toc];const coMu=!!P.mu||pk.some(k=>k.mu);const matO={...(BIEUCAM[o.cam]||{}),...(o.mat||{})};if(pk.some(k=>k.kinh))matO.kinh=true;if(o.khung==='người già')matO.them=[...(matO.them||[]),'nhan'];if(o.tocMau&&!matO.mauMay)matO.mauMay=mix(o.tocMau,'#1c1210',.35);
 const p=nguoi({da:'#efae7c',tocMau:T,seed:7,toong:!!P.bi,...P,...o,toc:o.toc===null||P.khongToc?'khong':(kieu||o.toc||'bi'),mat:matO,ti:(o.ti||1)*K.ti});const J=p.J;
 if(P.anToc||pk.some(k=>k.anToc))J.toc.visible=false;if(coMu){epToc(J);J.toc.traverse(m=>{if(m.userData.la){if(P.la===false)m.visible=false;else m.position.y=P.la||.74;}});}
 if(K.chan){for(const s of'PT')J['chan'+s].scale.y=K.chan;J.hong.position.y=.5*K.chan;}if(K.than)J.than.scale.set(...K.than);if(K.than)J.co.scale.set(1/K.than[0]*(K.dau||1),1/K.than[1]*(K.dau||1),1/K.than[2]*(K.dau||1));if(K.cong){J.than.rotation.x=K.cong;J.co.rotation.x=-K.cong*.9;}
 if(P.veQuan){const t=mat({map:tex(vai(P.quan,P.veQuan,3)),roughness:.9});for(const s of'PT')for(const j of['chan','goi'])J[j+s].children.forEach(m=>{if(m.isMesh&&m.material.map&&m!==undefined&&!(m.parent.name==='d'))m.material=t;});}
 for(const k of[P,...pk])for(const n of['dau','than','hong','khuyuT','khuyuP'])if(k[n]&&!(K.than&&0))gan(J[n],k[n]);
 if(P.mauVay)J.than.traverse(m=>{if(m.isMesh&&m.geometry.type==='CylinderGeometry'&&m.scale.z<.8)m.material=mat({color:P.mauVay,roughness:.9});});
 if(o.the)dat(J,o.the);for(const[j,k]of[['banP',P.cam],['banP',o.cam2],['banT',o.camT]])if(k)cam(p,j,k,o.theoTay);p.g.userData.J=J;p.o=o;return p;}
// ---------- động tác: hàm theo thời gian t (giây), đặt khớp và trả về độ dời thân ----------
const S=Math.sin,PI=Math.PI,C=Math.cos;
const dg=(J,o={})=>{for(const k of['than','co','dau','vaiP','vaiT','khuyuP','khuyuT','banP','banT','chanP','chanT','goiP','goiT','hong'])J[k].rotation.set(0,0,0);J.vaiT.rotation.z=.12;J.vaiP.rotation.z=-.12;for(const k in o)J[k].rotation.set(...o[k]);};
export const DONGTAC={
 'đứng thở':(J,t)=>{const b=S(t*2);dg(J,{vaiT:[0,0,.12+.03*b],vaiP:[0,0,-.12-.03*b],dau:[.02*b,0,.02*S(t)]});return{y:.006*b};},
 'đi':(J,t)=>{const a=t*6.5,s=S(a);dg(J,{chanP:[-.55*s,0,0],chanT:[.55*s,0,0],goiP:[.55*Math.max(0,S(a+2.2)),0,0],goiT:[.55*Math.max(0,-S(a+2.2)),0,0],vaiP:[.55*s,0,-.12],vaiT:[-.55*s,0,.12],khuyuP:[-.35,0,0],khuyuT:[-.35,0,0],than:[.05,.08*s,0],dau:[0,-.06*s,0]});return{y:.03*Math.abs(C(a))};},
 'chạy':(J,t)=>{const a=t*11,s=S(a);dg(J,{chanP:[-1.0*s-.15,0,0],chanT:[1.0*s-.15,0,0],goiP:[.5+.8*Math.max(0,S(a+2.1)),0,0],goiT:[.5+.8*Math.max(0,-S(a+2.1)),0,0],vaiP:[1.0*s,0,-.18],vaiT:[-1.0*s,0,.18],khuyuP:[-1.5,0,0],khuyuT:[-1.5,0,0],than:[.26,.12*s,0],co:[-.16,0,0]});return{y:.09*Math.abs(C(a))};},
 'ngồi':(J,t)=>{dg(J,{chanP:[-1.5,0,-.08],chanT:[-1.5,0,.08],goiP:[1.45,0,0],goiT:[1.45,0,0],vaiP:[-.55,0,-.1],vaiT:[-.55,0,.1],khuyuP:[-.45,0,0],khuyuT:[-.45,0,0],than:[.02*S(t*2),0,0],dau:[.03*S(t*1.4),.1*S(t*.8),0]});return{y:-.12,ghe:true};},
 'nói chuyện':(J,t)=>{dg(J,{vaiP:[-.5+.2*S(t*4),0,-.3],khuyuP:[-1.3+.35*S(t*5),0,.1],vaiT:[-.35+.15*S(t*3.3+1),0,.25],khuyuT:[-1.1+.3*S(t*4.3),0,-.1],dau:[.07*S(t*6),.12*S(t*2),.04*S(t*3)],than:[0,.08*S(t*2),0]});return{};},
 'chỉ tay':(J,t)=>{const k=Math.min(1,t*3);dg(J,{vaiT:[-.55*k,0,.12+1.36*k],khuyuT:[-.05,0,0],vaiP:[0,0,-.75],khuyuP:[-.1,0,1.45],than:[.02,.10*k,-.04*k],dau:[-.03,.45*k,.03*S(t*5)]});return{};},
 'ngủ':(J,t)=>{const b=S(t*1.6);dg(J,{dau:[.1,0,.25],vaiP:[.05,0,-.3],vaiT:[-.8,0,.4],khuyuT:[-1.0,0,0],chanT:[-.35,0,.08],goiT:[.6,0,0],chanP:[-.05,0,-.05]});return{nam:true,phong:1+.02*b};},
 'lơ lửng':(J,t)=>{const s=S(t*1.7);dg(J,{than:[.18,0,.06*s],dau:[.22,0,.15],vaiP:[-.35,0,-.9-.12*s],vaiT:[-.25,0,.8+.12*s],khuyuP:[-.4,0,0],khuyuT:[-.4,0,0],chanP:[-.1+.1*s,0,-.12],chanT:[-.45-.1*s,0,.10],goiP:[.5,0,0],goiT:[.8,0,0]});return{y:.55+.09*s,rz:.25+.06*S(t*1.1)};},
 'ngạc nhiên lùi lại':(J,t)=>{const k=Math.min(1,t*4);dg(J,{than:[-.22*k,0,0],co:[.12*k,0,0],vaiP:[-.9*k,0,-.75*k],vaiT:[-.9*k,0,.75*k],khuyuP:[-1.3*k,0,0],khuyuT:[-1.3*k,0,0],chanP:[-.5*k,0,-.1],goiP:[.35*k,0,0],chanT:[.35*k,0,.1]});return{z:-.18*k,cam:'ngạc nhiên'};},
 'cười ôm bụng':(J,t)=>{const s=S(t*13)*.05;dg(J,{than:[.38+s,0,0],co:[-.5+s,0,.05],vaiP:[-.55,0,.15],vaiT:[-.55,0,-.15],khuyuP:[-1.25,0,.55],khuyuT:[-1.25,0,-.55],chanP:[-.15,0,-.06],chanT:[-.15,0,.06],goiP:[.2,0,0],goiT:[.2,0,0]});return{y:-.02+s*.3,cam:'cười to'};},
 'vẫy tay':(J,t)=>{dg(J,{vaiT:[-.15,0,2.55],khuyuT:[0,0,.35*S(t*9)],vaiP:[0,0,-.15],dau:[0,0,.10*S(t*3)],than:[0,0,-.04]});return{cam:'cười to'};},
 'gật và lắc đầu':(J,t)=>{const n=t%2<1;dg(J,{dau:n?[.28*Math.abs(S(t*7)),0,0]:[0,.45*S(t*8),0],vaiP:[0,0,-.15],vaiT:[0,0,.15]});return{};},
 'cầm đồ':(J,t)=>{dg(J,{vaiP:[-.75,0,-.05],vaiT:[-.75,0,.05],khuyuP:[-.75,0,.25],khuyuT:[-.75,0,-.25],than:[-.05+.01*S(t*2),0,0]});return{do:'hop'};},
 'nhìn quanh':(J,t)=>{dg(J,{vaiP:[-1.9,0,-.35],khuyuP:[-1.7,0,.35],dau:[0,.55*S(t*2),0],than:[.05,.2*S(t*2-.4),0]});return{};},
 'nhảy':(J,t)=>{const a=(t*1.3)%1,h=4*a*(1-a);dg(J,{chanP:[-.7*h,0,-.12],chanT:[-.25*h,0,.12],goiP:[1.1*h+.15,0,0],goiT:[.9*h+.15,0,0],vaiP:[-.3,0,-.3-2.2*h],vaiT:[-.3,0,.3+2.2*h]});return{y:.62*h,cam:'cười to'};},
 'ngã':(J,t)=>{const k=Math.min(1,t*1.6);dg(J,{than:[-.15*k,0,.1],vaiP:[-.4,0,-1.9*k],vaiT:[-.6,0,1.7*k],chanP:[-1.0*k,0,-.15],chanT:[-.55*k,0,.2],goiP:[.5*k,0,0],goiT:[.25*k,0,0],co:[.2*k,0,0]});return{rx:-1.25*k,y:.22*S(k*PI)+.10*k,z:-.3*k,cam:'đau'};},
 'đẩy và kéo':(J,t)=>{const s=S(t*3)*.12;dg(J,{than:[.45+s,0,0],co:[-.3,0,0],vaiP:[-1.75-s,0,0],vaiT:[-1.75-s,0,0],khuyuP:[-.2,0,0],khuyuT:[-.2,0,0],chanP:[-.65,0,0],goiP:[.75,0,0],chanT:[.5,0,0],goiT:[.1,0,0]});return{do:'thung',y:-.05,cam:'đau'};},
 'trèo':(J,t)=>{const s=S(t*5);dg(J,{vaiP:[-2.4-.35*s,0,-.05],vaiT:[-2.4+.35*s,0,.05],khuyuP:[-.7+.4*s,0,0],khuyuT:[-.7-.4*s,0,0],chanP:[-1.0-.35*s,0,-.1],chanT:[-1.0+.35*s,0,.1],goiP:[1.4+.3*s,0,0],goiT:[1.4-.3*s,0,0],co:[-.3,0,0]});return{y:.5,do:'thang'};},
 'ôm':(J,t)=>{dg(J,{vaiP:[-1.25,.45,-.05],vaiT:[-1.25,-.45,.05],khuyuP:[-.5,0,.65],khuyuT:[-.5,0,-.65],than:[.10,0,.03*S(t*2)],dau:[.05,.1,.16]});return{do:'gau',cam:'cười mỉm'};},
 'khóc':(J,t)=>{const s=S(t*12)*.04;dg(J,{than:[.22+s,0,0],co:[.15+s,0,0],vaiP:[-1.35,0,.05],vaiT:[-1.35,0,-.05],khuyuP:[-1.75,0,.25],khuyuT:[-1.75,0,-.25]});return{cam:'khóc'};},
 'quỳ':(J,t)=>{dg(J,{chanP:[0,0,-.05],chanT:[0,0,.05],goiP:[1.55,0,0],goiT:[1.55,0,0],vaiP:[-.7,0,.1],vaiT:[-.7,0,-.1],khuyuP:[-1.0,0,.35],khuyuT:[-1.0,0,-.35],dau:[.1+.03*S(t*2),0,0]});return{y:-.27};},
 'ăn':(J,t)=>{const s=.5+.5*S(t*4);dg(J,{vaiP:[-.9-.3*s,0,.05],khuyuP:[-1.3-.5*s,0,.35],vaiT:[-.8,0,-.05],khuyuT:[-1.1,0,-.35],dau:[.12-.08*s,0,0]});return{do:'bat',cam:s>.5?'ngạc nhiên':'cười mỉm'};},
 'viết':(J,t)=>{dg(J,{than:[.22,0,0],co:[.12,0,0],vaiP:[-.85,0,.05],khuyuP:[-.85+.05*S(t*11),.12*S(t*7),.25],vaiT:[-.7,0,-.05],khuyuT:[-.95,0,-.35]});return{do:'ban'};},
 'quét nhà':(J,t)=>{const s=S(t*4);dg(J,{than:[.18,.28*s,0],vaiP:[-.85,0,.15],vaiT:[-.6,0,-.35],khuyuP:[-.8,0,.2],khuyuT:[-.9,0,-.3],chanP:[-.18,0,-.08],chanT:[.15,0,.08]});return{do:'choi'};},
 'bơi':(J,t)=>{const a=t*5;dg(J,{co:[-.85,0,0],vaiP:[-PI+a%(2*PI),0,-.1],vaiT:[-PI+(a+PI)%(2*PI),0,.1],chanP:[.35*S(a*2),0,0],chanT:[-.35*S(a*2),0,0]});return{rx:1.35,y:.32,do:'nuoc'};},
 'chèo thuyền':(J,t)=>{const s=S(t*2.6);dg(J,{chanP:[-1.45,0,-.08],chanT:[-1.45,0,.08],goiP:[1.0,0,0],goiT:[1.0,0,0],than:[.25*s,.25,0],vaiP:[-1.0-.3*s,0,.1],vaiT:[-1.1-.4*s,0,-.1],khuyuP:[-.5+.3*s,0,0],khuyuT:[-.6+.3*s,0,-.2]});return{y:-.05,do:'thuyen'};},
 'lái xe máy':(J,t)=>{dg(J,{than:[.12,0,0],chanP:[-1.2,0,-.28],chanT:[-1.2,0,.28],goiP:[1.0,0,0],goiT:[1.0,0,0],vaiP:[-1.15,0,-.12],vaiT:[-1.15,0,.12],khuyuP:[-.15,0,0],khuyuT:[-.15,0,0],dau:[-.05,.06*S(t*2),0]});return{y:.36+.012*S(t*22),do:'xemay'};},
 'đạp xe':(J,t)=>{const a=t*6;dg(J,{than:[.28,0,0],co:[-.2,0,0],chanP:[-1.0+.4*S(a),0,-.08],chanT:[-1.0-.4*S(a),0,.08],goiP:[1.2-.35*C(a),0,0],goiT:[1.2+.35*C(a),0,0],vaiP:[-1.05,0,-.1],vaiT:[-1.05,0,.1],khuyuP:[-.2,0,0],khuyuT:[-.2,0,0]});return{y:.30,do:'xedap'};},
 'múa hát':(J,t)=>{const s=S(t*4);dg(J,{hong:[0,0,.12*s],than:[0,.15*s,-.10*s],vaiP:[-.2,0,-2.2+.4*s],khuyuP:[0,0,-.5],vaiT:[-1.5,0,.0],khuyuT:[-1.5,0,-.35],chanP:[-.2*Math.max(0,s),0,-.15],chanT:[-.2*Math.max(0,-s),0,.15],dau:[-.08,0,.15*s]});return{do:'micro',cam:'cười to',y:.03*Math.abs(s)};},
 'đánh trống':(J,t)=>{const a=S(t*10);dg(J,{than:[.15,0,0],vaiP:[-1.0-.35*a,0,.0],vaiT:[-1.0+.35*a,0,0],khuyuP:[-.7-.5*a,0,.1],khuyuT:[-.7+.5*a,0,-.1],chanP:[0,0,-.12],chanT:[0,0,.12]});return{do:'trong',cam:'cười to'};},
 'vỗ tay':(J,t)=>{const k=Math.abs(S(t*9));dg(J,{vaiP:[-1.0,0,-.05-.12*k],vaiT:[-1.0,0,.05+.12*k],khuyuP:[-.8,0,.62-.35*k],khuyuT:[-.8,0,-.62+.35*k],dau:[-.06,0,.05*S(t*4)]});return{cam:'cười to'};},
 'rón rén':(J,t)=>{const s=S(t*3);dg(J,{than:[.35,0,.06*s],co:[-.25,.15*s,0],vaiP:[-1.0+.2*s,0,-.35],vaiT:[-1.0-.2*s,0,.35],khuyuP:[-1.5,0,0],khuyuT:[-1.5,0,0],chanP:[-.6-.4*s,0,0],chanT:[-.6+.4*s,0,0],goiP:[1.0+.3*s,0,0],goiT:[1.0-.3*s,0,0]});return{y:-.08,cam:'cười gian'};},
 'run sợ':(J,t)=>{const s=S(t*38)*.03;dg(J,{than:[.12+s,s,s],co:[.05,0,s*2],vaiP:[-1.1,0,.05+s],vaiT:[-1.1,0,-.05+s],khuyuP:[-1.9,0,.35],khuyuT:[-1.9,0,-.35],chanP:[-.12,0,.05+s],chanT:[-.12,0,-.05+s],goiP:[.3,0,0],goiT:[.3,0,0]});return{y:-.02,x:s*.4,cam:'sợ'};},
 'ném và bắt':(J,t)=>{const a=(t*1.2)%1,k=a<.4?a/.4:1-(a-.4)/.6;dg(J,{vaiP:[-2.6+1.6*(1-k),0,-.15],khuyuP:[-.9*k,0,0],vaiT:[-1.0,0,.3],khuyuT:[-.5,0,0],than:[-.18*k+.1,.25*k,0],chanP:[.25,0,0],chanT:[-.35,0,0],goiT:[.25,0,0]});return{do:'bong',cam:'cười to'};},
 'đá bóng':(J,t)=>{const a=(t*1.2)%1,k=S(a*2*PI);dg(J,{chanP:[-.95*k,0,0],goiP:[Math.max(0,-k)*1.1+.1,0,0],chanT:[.08,0,.05],goiT:[.12,0,0],vaiP:[.6*k,0,-.5],vaiT:[-.6*k,0,.8],khuyuP:[-.5,0,0],khuyuT:[-.4,0,0],than:[-.12*k,.12*k,0]});return{do:'bongda',cam:'cười to'};},
 'bế em bé':(J,t)=>{const s=S(t*2);dg(J,{vaiP:[-.8,0,.05],vaiT:[-.85,0,-.05],khuyuP:[-1.1,0,.55],khuyuT:[-1.05,0,-.55],than:[-.04,.10*s,.03*s],dau:[.22,.15,.06*s]});return{do:'be',cam:'cười mỉm'};},
 'cúi chào':(J,t)=>{const k=.5-.5*C(t*2.4);dg(J,{than:[.85*k,0,0],co:[.15*k,0,0],vaiP:[-.75*k,0,.05],vaiT:[-.75*k,0,-.05],khuyuP:[-.7*k,0,.45*k],khuyuT:[-.7*k,0,-.45*k]});return{cam:'cười mỉm'};},
 'đếm tay':(J,t)=>{dg(J,{vaiT:[-.95,0,-.05],khuyuT:[-1.2,0,-.25],vaiP:[-.95-.08*S(t*6),0,.05],khuyuP:[-1.25-.15*S(t*6),0,.5],dau:[.2,.12,0]});return{cam:'nghi ngờ'};},
 'gõ cửa':(J,t)=>{const k=Math.max(0,S(t*12));dg(J,{vaiP:[-1.35,0,-.05],khuyuP:[-1.0+.35*k,0,0],vaiT:[0,0,.15],than:[.06,-.12,0],dau:[0,.15,.06]});return{do:'cua'};},
 'huýt sáo':(J,t)=>{dg(J,{than:[-.04,0,.05*S(t*3)],vaiP:[.35,0,-.05],vaiT:[.35,0,.05],khuyuP:[-.6,0,.5],khuyuT:[-.6,0,-.5],dau:[-.14,0,.12*S(t*3)],chanP:[-.1*Math.max(0,S(t*6)),0,0]});return{cam2:{mieng:'thoi',matKieu:'cung'}};},
};
