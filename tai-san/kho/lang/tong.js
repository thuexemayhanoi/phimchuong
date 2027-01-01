// Bảng tra chung của Làng Chưởng: NV (nhân vật), VAT (đồ vật), CANH (bối cảnh), HU (hiệu ứng)
import {VAI as C0} from './vai.js';
import HAYGAP from './nguoi-hay-gap.js';
export const NGAN={'Tèo':'Tèo Một Chiêu','Râu Cong':'Sư phụ Râu Cong','Bà Bán Cá':'Bà Bán Cá','Minh chủ':'Minh chủ Tự Phong','Gà':'Gà Nội Công','Kiếm Lười':'Kiếm Lười','Cô Bảy':'Cô Bảy Loa Làng','Thầy Đồ':'Thầy Đồ Mực Bay','Thầy Lang':'Thầy Lang Bắt Mạch Ngược','Bá Hộ':'Lão Bá Hộ Thu Mua','Cu Hỏi':'Cu Hỏi','Trâu Đồng':'Trâu Đồng'};
export const NV={};for(const k in NGAN)NV[k]=C0[NGAN[k]];
const them=async(f,B)=>{const m=await import(f).catch(e=>{if(/Failed to fetch|404/.test(e.message))return{};throw e;});Object.assign(B,m.default||{});};
Object.assign(NV,HAYGAP);
export const VAT={},CANH={},HU={};globalThis.LC_VAT=VAT;
await them('./dan-lang.js',NV);await them('./con-vat-lang.js',NV);globalThis.LC_NV=NV;await them('./dam-dong.js',NV);await them('./nguoi-them.js',NV);
for(const f of['vat-lai','vat-a','vat-b','vat-c','vat-d','vat-e'])await them(`./${f}.js`,VAT);
{const{themVat}=await import('../boi-canh.js');const lai=new Set(Object.keys((await import('./vat-lai.js')).default)),moi=(await import('./vat-d.js')).default;themVat(Object.fromEntries(Object.entries(VAT).filter(([k])=>!lai.has(k)||moi[k])));}
for(const f of['canh-a','canh-b','canh-c'])await them(`./${f}.js`,CANH);
for(const f of['hieu-a','hieu-b','hieu-c'])await them(`./${f}.js`,HU);
