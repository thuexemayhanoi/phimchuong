// Biến thể chỉ dùng khi dựng phim, làm từ nhân vật có sẵn trong kho (không phải tài sản mới, không tính vào Excel).
import {NV} from '../../tai-san/kho/lang/tong.js';
// nạp sau tong.js: dam-dong.js cần bảng nhân vật đã xong
const {hang,nguoiDam}=await import('../../tai-san/kho/lang/dam-dong.js');
import {NV0} from '../../tai-san/kho/lang/con-vat-lang.js';
import {bienThe} from '../../tai-san/kho/lang/khung.js';
const T='#1a1416',TOC=`b .74,.16,.63@0,.40,-.02,.07:${T}%;b .10,.30,.34@.325,.17,-.10,.045:${T} mx;b .62,.36,.12@0,.12,-.25,.05:${T}`;
Object.assign(NV,{
 // trước ngày sao rơi: tay Tèo chưa phát sáng
 'Tèo chưa có võ':bienThe(NV['Tèo'],{them:[]}),
 // trước ngày lên làm minh chủ: người giữ chìa khóa đình, chưa có mũ rèm, chưa có băng đỏ
 'Ông giữ chìa khóa đình':bienThe(NV['Minh chủ'],{them:[],dauThem:TOC,ao:'#c9a86a',vien:'#6a4a2a',quan:'#5a4630',dai:'#6a4a2a',ve:null,mat:{mieng:'cuoi',mat:.8,nhin:[0,.1],may:.8,ng:-.2,day:20,ma:1.3},thanCong:'d .075,.014@.17,-.02,.21:vang;c .012,.13@.17,-.14,.215:vang;c .012,.11@.21,-.12,.215/0,0,14:vang;b .05,.02,.02@.19,-.20,.215:vang'}),
 'Gà thường':NV0['Gà mái'],'Trâu thường':NV0['Trâu chuồng'],'Ếch':NV0['Ếch'],
 // đám nhỏ đứng vừa trong nhà, hai bên sân khấu
 'Đám trong nhà':()=>hang(9,i=>nguoiDam(i+601),{cot:3,dx:.86}),
 'Đám trong nhà 2':()=>hang(9,i=>nguoiDam(i+641),{cot:3,dx:.86}),
 'Đám luật sư':()=>hang(9,i=>nguoiDam(i+501,{ao:'#22222c',c:{vien:'#8a1f22',quan:'#1c1c26',dai:'#8a1f22'}}),{cot:3,dx:.86}),
 'Đám luật sư 2':()=>hang(9,i=>nguoiDam(i+541,{ao:'#22222c',c:{vien:'#8a1f22',quan:'#1c1c26',dai:'#8a1f22'}}),{cot:3,dx:.86}),
 'Đám luật sư ngoài sân':()=>hang(24,i=>nguoiDam(i+561,{ao:'#22222c',c:{vien:'#8a1f22',quan:'#1c1c26',dai:'#8a1f22'}}),{cot:8}),
});
// đồ chỉ dùng khi dựng phim
import {themVat} from '../../tai-san/kho/boi-canh.js';
export const DO_PHIM={
 'Đống đất':'s .62,.52,.95@0,-.16,0:#8a5a34;s .44,.60,1@-.34,-.14,.12:#7a4c2a;s .40,.55,1@.36,-.14,.06:#96653c;s .30,.6,1@.05,.20,-.02:#a8744a;s .10,.7@-.52,-.02,.42:#6b4226;s .12,.7@.50,-.02,.38:#7a4c2a;s .07,.8@.16,.0,.58:#96653c;s .05,.8@-.18,.0,.62:#6b4226;b .05,.14,.02@-.20,.36,.10/0,20,14:#5a9a3a;b .05,.12,.02@.10,.44,.05/0,-20,-12:#6fb04a',
 'Gò cỏ':'s .70,.62,.95@0,-.18,0:#7fae4a;s .48,.66,1@-.38,-.16,.12:#6f9e3e;s .46,.62,1@.40,-.16,.04:#8cbc54;s .76,.30,.98@0,-.10,0:#8a5a34;b .05,.20,.02@-.20,.40,.10/0,20,14:#5a9a3a;b .05,.18,.02@.12,.46,.05/0,-20,-12:#6fb04a;b .05,.16,.02@.40,.24,.16/0,10,-16:#5a9a3a',
 'Mái nhà đội đầu':'b 1.50,.07,.80@0,.06,.31/33,0,0:ngoi();b 1.50,.07,.80@0,.06,-.31/-33,0,0:ngoi();b 1.56,.10,.14@0,.46,0:#a8381e%;b .10,.10,1.14@.60,.02,0:go;b .10,.10,1.14@-.60,.02,0:go;b .22,.30,.20@.42,.40,-.20,.02:#c9826a%',
};
// biển gỗ viết chữ theo truyện: "DÒNG LỚN/dòng nhỏ"
import {dung} from '../../tai-san/kho/lang/khuon-do.js';
export const bienChu=t=>{const[a,...b]=t.split('/');return dung(`c .05,1.5@-.62,0,-.05:go;c .05,1.5@.62,0,-.05:go;b 1.62,.86,.09@0,.74,0,.03:#8a5a34;b 1.50,.74,.05@0,.80,.035,.02:#f4e4bc;`+(b.length?`p 1.40,.34@0,1.24,.066:"${a}|#8a1f22|#f4e4bc";p 1.36,.26@0,.96,.066:"${b.join('/')}|#33180a|#f4e4bc"`:`p 1.40,.60@0,1.17,.066:"${a}|#8a1f22|#f4e4bc"`));};
themVat(DO_PHIM);
export {NV};
