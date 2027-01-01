// Luật cờ tướng đủ để kiểm một thế cờ: sinh nước hợp lệ, chiếu, hết nước. Chạy được cả trong trình duyệt lẫn Node.
// Bàn: cột a–i (x 0..8), hàng 1–10 (y 0..9), đỏ ở dưới. Quân đỏ viết hoa: K tướng, A sĩ, B tượng, R xe, N mã, C pháo, P tốt.
// Tự kiểm: node xuong/may/luat-co-tuong.js  (so số nước với bảng perft công bố: 44 · 1.920 · 79.666)
export const FEN0='rnbakabnr/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C5C1/9/RNBAKABNR w';
export const doFen=f=>{const[b,l='w']=f.split(' '),B=Array(90).fill('');b.split('/').forEach((h,i)=>{let x=0;for(const c of h)if(/\d/.test(c))x+=+c;else B[(9-i)*9+x++]=c;});return{B,doi:l==='w'?1:-1};};
export const raFen=({B,doi})=>{const H=[];for(let y=9;y>=0;y--){let s='',n=0;for(let x=0;x<9;x++){const c=B[y*9+x];if(c){if(n)s+=n;n=0;s+=c;}else n++;}H.push(s+(n||''));}return H.join('/')+(doi>0?' w':' b');};
const phe=c=>c?(c<'a'?1:-1):0,trong=(x,y)=>x>=0&&x<9&&y>=0&&y<10,cung=(x,y,d)=>x>=3&&x<=5&&(d>0?y<=2:y>=7);
const THANG=[[1,0],[-1,0],[0,1],[0,-1]],CHEO=[[1,1],[1,-1],[-1,1],[-1,-1]];
export function nuocTho({B,doi},d=doi){const R=[],o=(x,y)=>B[y*9+x],them=(i,x,y)=>{if(trong(x,y)&&phe(o(x,y))!==d)R.push([i,y*9+x]);};
 for(let i=0;i<90;i++){const c=B[i];if(phe(c)!==d)continue;const x=i%9,y=(i-x)/9;switch(c.toUpperCase()){
  case'K':for(const[a,b]of THANG)if(cung(x+a,y+b,d))them(i,x+a,y+b);for(let q=y+d;q>=0&&q<10;q+=d){const e=o(x,q);if(e){if(e.toUpperCase()==='K')R.push([i,q*9+x]);break;}}break;   // lộ mặt tướng
  case'A':for(const[a,b]of CHEO)if(cung(x+a,y+b,d))them(i,x+a,y+b);break;
  case'B':for(const[a,b]of CHEO){const X=x+2*a,Y=y+2*b;if(trong(X,Y)&&(d>0?Y<=4:Y>=5)&&!o(x+a,y+b))them(i,X,Y);}break;
  case'N':for(const[a,b]of THANG)if(trong(x+a,y+b)&&!o(x+a,y+b))for(const s of[-1,1])them(i,x+2*a+(a?0:s),y+2*b+(b?0:s));break;
  case'R':for(const[a,b]of THANG)for(let X=x+a,Y=y+b;trong(X,Y);X+=a,Y+=b){them(i,X,Y);if(o(X,Y))break;}break;
  case'C':for(const[a,b]of THANG){let X=x+a,Y=y+b;for(;trong(X,Y)&&!o(X,Y);X+=a,Y+=b)R.push([i,Y*9+X]);for(X+=a,Y+=b;trong(X,Y);X+=a,Y+=b)if(o(X,Y)){them(i,X,Y);break;}}break;
  case'P':them(i,x,y+d);if(d>0?y>4:y<5){them(i,x-1,y);them(i,x+1,y);}}}
 return R;}
export const di=({B,doi},[a,b])=>{const C=B.slice();C[b]=C[a];C[a]='';return{B:C,doi:-doi};};
export const biChieu=(T,d)=>{const k=T.B.indexOf(d>0?'K':'k');return k<0||nuocTho(T,-d).some(q=>q[1]===k);};
export const nuoc=T=>nuocTho(T).filter(q=>!biChieu(di(T,q),T.doi));
export const chieuHet=T=>biChieu(T,T.doi)&&!nuoc(T).length;
export const perft=(T,n)=>n?nuoc(T).reduce((s,q)=>s+perft(di(T,q),n-1),0):1;
export const ten=i=>'abcdefghi'[i%9]+(Math.floor(i/9)+1),so=s=>(+s.slice(1)-1)*9+'abcdefghi'.indexOf(s[0]),uci=([a,b])=>ten(a)+ten(b),doc=s=>{const m=s.match(/^([a-i]\d+)([a-i]\d+)$/);return[so(m[1]),so(m[2])];};
// kiểm một chuỗi nước: nước nào cũng hợp lệ; trả từng lượt kèm quân bắt, chiếu, số nước đỡ còn lại
export function kiemVan(fen,V){let T=doFen(fen);return V.map(s=>{const q=doc(s),N=nuoc(T);if(!N.some(m=>m[0]===q[0]&&m[1]===q[1]))throw Error(`nước ${s} không hợp lệ ở ${raFen(T)}`);const o={nuoc:s,quan:T.B[q[0]],bat:T.B[q[1]]||null,soLuaChon:N.length};T=di(T,q);return{...o,chieu:biChieu(T,T.doi),conDo:nuoc(T).length,het:chieuHet(T),fen:raFen(T)};});}
if(typeof process!=='undefined'&&process.argv?.[1]?.endsWith('luat-co-tuong.js')){const T=doFen(FEN0),R=[1,2,3].map(n=>perft(T,n));console.log('perft',R.join(' · '),String(R)==='44,1920,79666'?'ĐÚNG':'SAI');}
