// Người thêm cho 200 kịch bản (đợt bổ sung)
import {THREE,dung,MU,DC2,TOCB,the,bienThe,nguoiLC} from './khung.js';
import {nv,riaT,rauDai,B,X,D1,D2,D3,D4,D5} from './nguoi-hay-gap.js';
import {hang,PHAI} from './dam-dong.js';
const f2=x=>(+x).toFixed(3);
// va chéo và mạng lưới trên vạt áo
const vaLuoi=(x,W,H)=>{x.save();for(const[a,b,w,h,m]of[[.04,.50,.26,.26,'#4f6a78'],[.66,.24,.26,.24,'#b98a4a'],[.62,.70,.30,.24,'#4f6a78']]){x.fillStyle=m;x.fillRect(a*W,b*H,w*W,h*H);x.strokeStyle='#f4ead2';x.lineWidth=W*.010;x.setLineDash([W*.03,W*.02]);x.strokeRect(a*W,b*H,w*W,h*H);x.setLineDash([]);if(m!=='#b98a4a'){x.lineWidth=W*.006;for(let i=1;i<6;i++){x.beginPath();x.moveTo((a+w*i/6)*W,b*H);x.lineTo((a+w*i/6)*W,(b+h)*H);x.moveTo(a*W,(b+h*i/6)*H);x.lineTo((a+w)*W,(b+h*i/6)*H);x.stroke();}}}x.restore();};
const vaNho=m=>(x,W,H)=>{for(const[a,b,w,h]of[[.68,.62,.22,.18],[.08,.34,.18,.16]]){x.fillStyle=m;x.fillRect(a*W,b*H,w*W,h*H);x.strokeStyle='#e8d0a0';x.lineWidth=W*.008;x.setLineDash([W*.025,W*.018]);x.strokeRect(a*W,b*H,w*W,h*H);x.setLineDash([]);}};
const canhNhau=(...D)=>{const g=new THREE.Group(),L=[];for(const[p,x,z,ry]of D){p.g.position.set(x,0,z);p.g.rotation.y=ry;g.add(p.g);L.push(p);}g.userData.nguoi=L;return{g,J:{},L};};
const KHAN=m=>`b .70,.22,.16,.05@0,-.02,.235:${m}%;b .17,.16,.09,.03@0,.02,.305:${m}%;b .10,.34,.06,.02@.16,-.24,-.30/0,0,10:${m}%`;
// 14 kiểu mũ, mỗi chưởng môn một kiểu
const MU14=[
 `${MU.trum('#3a4a8a')};s .05@.0,.70,-.03:#ffe24a`,
 'o .36,.24,.40,.05@0,.40,-.02:#a8562a;d .40,.03@0,.62,-.02:#6b2a12;e .50,.06,.50,3@0,.64,-.02:#d9c27a%',
 MU.xep('#2f7a5a','#1c4a36')+';x .02,-.10,0,-.30,.34,0,.46,.30,.34,.10,0@0,.58,-.02:#fff6df',
 'b .72,.14,.60,.06@0,.41,-.02:#f4f4f4%;c .10,.34@0,.54,-.02:#fff;'+[0,1,2].map(i=>`d .100,.020@0,${f2(.60+i*.10)},-.02:${i%2?'#3a6ab5':'#c22a22'}`).join(';'),
 'b .70,.16,.60,.05@0,.42,-.02:#8a5a10%;b .13,.56,.13,.03@0,.55,-.02:#ffd98a%;b .18,.06,.18,.02@0,1.08,-.02:#8a5a10%',
 MU.quan('#1c2030'),
 'd .34,.045@0,.42,-.02:#6b5a30;'+Array.from({length:13},(_,i)=>{const a=i/13*6.283;return`n .36,.07,.03,.10,.03@${f2(Math.cos(a)*.20)},.44,${f2(Math.sin(a)*.18-.02)}/${f2(Math.sin(a)*26)},0,${f2(-Math.cos(a)*26)}:#d9b45a`;}).join(';'),
 'c .30,.34,.37@0,.41,-.02:#c9a86a%;d .36,.03@0,.43,-.02:#8a5a2a;u .30,.55@0,.74,-.02:#fffdf4;s .05@.10,.86,.10:#f2c84a;s .05@-.12,.84,.06:#f2c84a',
 MU.len('#e8a5c4','#8a2a5a')+';e .17,.26,.06,3@.34,.50,-.02/0,0,-20:#e8a5c4% mx',
 MU.nonla('rom()','#4a4a3a')+';p .26,.16@0,.50,.50/-28,0,0:"ĐỢI|#4a4a3a|#fff6df"',
 'u .44,.95@0,.38,-.02:#a8a294=;s .09,.6@.20,.66,.16:#8a8578=;s .07,.6@-.22,.60,.14:#8a8578=;e .16,.05,.12,3@-.05,.79,.02:#6fb342',
 MU.bep+';s .05@.0,.94,-.01:#d9643a',
 'b .72,.16,.62,.07@0,.40,-.02:#ffb87a%;k .13,.26,4@.22,.53,-.02/0,45,-10:#ffb87a% mx;k .075,.16,4@.22,.55,.03/0,45,-10:#ff8a8a mx;b .05,.02,.30,.008@0,.555,.05:#a8501c%;b .05,.02,.26,.008@.10,.55,.05:#a8501c% mx',
 MU.nonchop('#8a5ab5%'),
];
const DAI=['#ffe24a','#6b2a12','#ffffff','#c22a22','#1c1416','#f4f0e4','#5a8a3a','#ff8a2a','#ff5a9a','#3a8ad0','#8a5a2a','#d9643a','#7a2a10','#ffc62e'];
const chuongMon=i=>{const[ten,ao,vien]=PHAI[i];const g=(i%4===0||i%4===3)&&i!==12&&i!==8;return nv({k:['g','r','n','g'][i%4],ti:[.92,.98,1,.94,1.02][i%5],da:[D1,D2,D4,D3,D5][i%5],ao,vien,lot:'#fffaf0',quan:'#33343c',dai:DAI[i],toc:null,tocMau:g?B:undefined,vat:.30,m:['ngut','cuoi','kieu','gan','kieu','vui','gan','vui','nham','ngu','ngut','ranh','nham','kieu'][i],th:['khoanh','camP+chongT','chongP+chongT','chiP+chongT','khoanh','lung'][i%6],d:`${TOCB};${MU14[i]};${g?rauDai(B,.28):riaT(['#1a1416','#4a2c1a'][i%2])}`,p:i%6===1?DC2.gay(1.1,'go'):null})();};
// ba người da xanh trong đĩa bay
const khach=(ao,x,z,cao,m)=>{const p=nguoiLC({k:'n',da:'#7fdc6a',ao,vien:'#ffffff',lot:'#e4f4ff',quan:ao,dai:'#ffffff',toc:null,mui:0,giay:'#ffffff',ti:.62*cao,dau:1.36,vat:0,mat:{to:1.34,ti:1.15,...m},the:the('gioP+bung'),dauThem:'w .018,.12,.56,0,.16,.72,.02,.20,.84,.03:#5ab548 mx;s .060@.20,.82,.03:#ffe24a* mx;s .045,.5,.4@.24,.14,.25:#4fae3a mx;e .12,.22,.06,3@.38,.16,-.02/0,0,-34:#7fdc6a mx'});p.g.position.set(x,0,z);return p;};
export default {
'Hai Trộm':()=>canhNhau(
 [nv({k:'g',ti:1.04,da:D2,ao:'#3a4048',vien:'#1c2026',lot:'#8a929c',quan:'#26282e',dai:'#1c2026',toc:null,giay:'#14141a',m:'so',mui:0,th:'vaiPv+gioT+buoc',d:`${TOCB};b .71,.22,.61,.10@0,.40,-.015:#22262e%;${MU.khan('#1c2026')};${KHAN('#2b2f3a')}`,p:null,b:'b .50,.50,.44,.16@-.34,.34,-.28/0,0,16:#b98a4a%;b .16,.12,.16,.04@-.34,.84,-.28/0,0,16:#8a5a2a%;d .09,.022@-.34,.83,-.28/0,0,16:#f4ead2;'+[0,1,2].map(i=>`w .040,${f2(-.44+i*.09)},.86,-.24,${f2(-.50+i*.12)},1.00,-.14,${f2(-.48+i*.13)},1.10,-.02:#ffd23e`).join(';')})(),-.48,0,.28],
 [nv({k:'r',ti:.94,da:D3,ao:'#4a3f52',vien:'#251c2c',lot:'#9a8aa8',quan:'#26282e',dai:'#1c2026',toc:null,giay:'#14141a',m:'lo',mui:0,th:'om+buoc',d:`${TOCB};b .71,.22,.61,.10@0,.40,-.015:#33263c%;${MU.khan('#4a2c3a')};${KHAN('#4a2c3a')}`,b:'c .05,.20@0,.34,.50:#7a5a2a;'+Array.from({length:6},(_,i)=>{const a=(i-2.5)*.34;return`w .050,${f2(Math.sin(a)*.05)},.40,.48,${f2(Math.sin(a)*.26)},.30,.60,${f2(Math.sin(a)*.34)},.10,.60,${f2(Math.sin(a)*.32)},-.02,.52:${i%2?'#ffd23e':'#f2bc2e'}`;}).join(';')})(),.50,.06,-.30]),
'Ông Cụ Biển':nv({k:'g',da:'#a8683c',ao:'#3f6f8a',vien:'#f4ead2',lot:'#f4ead2',nguc:'#a8683c',tay:.5,quan:'#8a7a58',dai:'#d9c79a',toc:null,tocMau:B,dep:'dat',dat:1,m:'vui',mat:{mauMay:B},nep:1,mui:.066,th:'camP+camT',ve:vaLuoi,d:`${TOCB.replaceAll('TM','#eceae4')};${MU.nonla('#d9b06a%','#8a5a2a')};${rauDai(B,.36)};w .012,.34,.42,.05,.36,.08,.14,.16,-.08,.22:#f4ead2 mx`,b:'t .20,.05@-.30,.28,.16/0,30,0:#e8d9b0%;'+Array.from({length:8},(_,i)=>`w .010,${f2(-.50+i*.05)},.26,.26,${f2(-.50+i*.052)},-.02,.30,${f2(-.47+i*.05)},-.26,.24:#e8d9b0`).join(';')+';'+[0,1,2,3].map(j=>`w .010,-.50,${f2(.18-j*.12)},.27,-.32,${f2(.15-j*.12)},.31,-.14,${f2(.18-j*.12)},.27:#e8d9b0`).join(';'),p:'c .028,1.5,.034@0,-.72,0:go;b .22,.34,.05,.02@0,.66,0:gs',t:'w .008,0,.10,0,0,-.12,.02:#f4ead2;e .15,.34,.09,3@0,-.46,.02:#8fc4d9;x .02,-.08,0,0,.08,.08,0@0,-.55,.02:#5a9ab5;s .024,1,.5@.03,-.20,.065:#fff;s .013,1,.5@.03,-.19,.078:#1c1416'}),
'Mười bốn chưởng môn':()=>hang(14,chuongMon,{cot:7,dx:1.06,dz:1.0,bac:.34}),
'Bà Cụ Làng Bên':nv({k:'y',ti:.84,da:D1,ao:'#7a4a9a',vien:'#4a2a62',lot:'#f0e0f4',quan:'#26202e',dai:'#4a2a62',toc:null,m:'ranh',mat:{son:'#a8323a',mauMay:B},nep:1,vat:.28,mui:.055,th:'camP+chongT+cui',the:{than:[.34,0,0],dau:[-.26,0,.06]},ve:vaNho('#b58ad9'),d:`b .62,.20,.22,.09@0,.34,.14:#eceae4%;b .03,.16,.18,.01@0,.37,.17:#c9c4b8;${MU.trum('#5a3a7a')};b .30,.04,.05,.015@0,.44,.255:#eceae4%;t .060,.014@.395,.05,.03/0,70,0:#46c7a0 mx;s .016@-.15,.13,.285:#5a3a2a`,b:'b .24,.18,.10,.05@.26,-.14,.24:#c9562a%;w .016,.20,.06,.24,.26,.16,.24,.32,.06,.24:#8a3a1a%',p:'c .030,1.15@0,-.72,0:gd;w .034,0,.40,0,.0,.52,0,-.10,.58,.0,-.18,.50,0:gd;s .05@0,.14,0:gd'}),
'Hai Anh Em Bát Mắm':()=>{const r=canhNhau(
 [nv({k:'n',ti:1.0,da:D2,ao:'#7a5230',vien:'#4a2f1a',lot:'#d9c090',quan:'#5a3c22',dai:'#4a2f1a',dep:'dat',dat:1,toc:'tóc búi cao',m:'gian',th:'chiT+chongP',the:{vaiT:[-1.15,0,-.10],khuyuT:[-.30,0,0],dau:[0,.35,0]},ve:vaNho('#5a3c22'),d:'b .70,.055,.58,.02@0,.40,-.01:#4a2f1a%'})(),-.62,0,.62],
 [nv({k:'n',ti:.92,da:D1,ao:'#8f6a42',vien:'#4a2f1a',lot:'#d9c090',quan:'#6b4a2a',dai:'#6b2a12',dep:'dat',dat:1,toc:'tóc ngắn rẽ ngôi',m:'gan',th:'chiP+chongT',the:{vaiP:[-1.15,0,.10],khuyuP:[-.30,0,0],dau:[0,-.35,0]},ve:vaNho('#6b4a2a'),d:'b .70,.055,.58,.02@0,.40,-.01:#6b2a12%'})(),.62,0,-.62]);r.g.add(dung('o .20,.15,.27,.035@0,.50,.44:#f4ecd8;d .262,.018@0,.645,.44:#3a6ab5;c .225,.02@0,.60,.44:#8a3a12;c .13,.04@0,.47,.44:#f4ecd8;s .035,.5@-.07,.615,.50:#d9432f;s .028,.5@.06,.615,.40:#4f9a3a'));return r;},
'Khách đĩa bay':()=>{const g=new THREE.Group(),L=[khach('#ff8a5a',-.56,.02,1,{mieng:'toe'}),khach('#5a8ae0',0,.16,1.12,{mieng:'o'}),khach('#b56ad9',.56,.02,1,{mieng:'cuoi',nhin:[.5,0]})];for(const p of L){p.g.position.y=.34;g.add(p.g);}
 g.add(dung('s 1.30,.20@0,.16,0:#b9c4d6~;c 1.02,.10,.84@0,.50,0:#8a97ae~;d 1.02,.05@0,.51,0:#e4ecf6~;d 1.29,.035@0,.40,0:#5a6780~;u .62,-.34@0,.22,0:#6d7a92~;c .34,.06@0,.0,0:#8fe8ff*;'+Array.from({length:12},(_,i)=>{const a=(i+.5)/12*6.283;return`s .075,.8,.8@${f2(Math.cos(a)*1.14)},.45,${f2(Math.sin(a)*1.14)}:${['#ffe24a','#ff6a5a','#6ae0ff'][i%3]}*`;}).join(';')));
 const v=new THREE.Mesh(new THREE.SphereGeometry(1.0,48,24,0,Math.PI*2,0,Math.PI*.5),new THREE.MeshPhysicalMaterial({color:'#dff6ff',transparent:true,opacity:.16,roughness:.05,side:THREE.DoubleSide,depthWrite:false}));v.position.y=.58;v.scale.y=1.02;v.renderOrder=3;g.add(v);g.add(dung('s .06@0,1.57,0:#ff6a5a*'));g.position.y=.30;const G=new THREE.Group();G.add(g);g.userData.nguoi=L;return{g:G,J:{dia:g},L};},
};
