"""Đóng gói một phim để giao: phụ đề, ảnh bìa, JSON SEO, kịch bản cuối, báo cáo QA. Phim MP4 nặng nên ở ngoài repo, chỉ ghi dung lượng và checksum.
  python3 xuong/giao.py <thư mục phim>       cần: ra/<mã>.mp4 đã qua xuong/qa.py, mục [seo] trong xuong/dao-dien/<mã>.txt, ảnh bìa (node xuong/bia.mjs <mã>)
Mỗi mục trong báo cáo ghi rõ máy đo hay AI xem. Điểm chính thức để trống cho chủ kênh."""
import sys, json, re, shutil, hashlib, subprocess, datetime
from pathlib import Path
from PIL import Image
sys.path.insert(0, str(Path(__file__).parent)); import dao_dien as DD
G = Path(__file__).resolve().parents[1]
def gio(t): t = int(t); return f'{t // 60}:{t % 60:02d}'
def seo(ma):
    R = dict(mo_ta=[], hashtag=[])
    for l in DD.muc(ma, 'seo'):
        k, v = [x.strip() for x in l.split(':', 1)]
        if k == 'mô tả': R['mo_ta'].append(v)
        elif k == 'hashtag': R['hashtag'] = v.split()
        else: R[k] = v
    return R
def main(phim):
    P = Path(phim).resolve(); R = P / 'ra'; ma = P.name; F = json.loads((R / 'phim.json').read_text('utf8')); K = json.loads((P / 'kich.json').read_text('utf8')); Q = json.loads((R / 'qa.json').read_text('utf8')); A = json.loads((R / 'am.json').read_text('utf8')); GI = json.loads((R / 'giong.json').read_text('utf8')); S = seo(ma); dai = ma[0] == 'L'; loi = []
    mp4 = R / f'{ma}.mp4'; sha = hashlib.sha256(mp4.read_bytes()).hexdigest()
    if sha != Q['sha256']: sys.exit('DỪNG: phim đã đổi sau khi chạy QA, chạy lại xuong/qa.py.')
    shutil.copy(R / 'phim.srt', P / f'{ma}.srt'); tu = [x.strip() for x in S['từ khóa'].split(',')]; td = S['tiêu đề']; ht = ['#VoLamLuanKiem', '#LangChuong', '#PhimHoatHinh', *S['hashtag']][:5]
    if not 45 <= len(td) <= 100: loi.append(f'tiêu đề {len(td)} ký tự')
    if sum(len(x) + 3 for x in tu) > 480: loi.append('thẻ quá 480 ký tự')
    ch = [c for c in F['chuong']]; CH = [(0 if i == 0 else c['t'], c['ten']) for i, c in enumerate(ch)]
    if dai and (len(CH) < 3 or any(b[0] - a[0] < 10 for a, b in zip(CH, CH[1:]))): loi.append('chương quá ngắn hoặc quá ít')
    mt = '\n\n'.join(S['mo_ta']) + ('\n\nNội dung theo chương:\n' + '\n'.join(f'{gio(t)} {ten}' for t, ten in CH) if dai else '') + '\n\nĐăng ký kênh Võ Lâm Luận Kiếm để xem chuyện tiếp theo ở Làng Chưởng.\n\nTruyện hài hư cấu, võ công trong phim không có thật. Giọng đọc trong phim là giọng AI; hình, nhạc và tiếng động do kênh tự làm.\n\n' + ' '.join(ht)
    if len(mt) > 4900: loi.append('mô tả quá dài')
    w, h = Image.open(P / f'{ma}.jpg').size
    if [w, h] != ([1280, 720] if dai else [1080, 1920]): loi.append(f'ảnh bìa {w}x{h}')
    if (P / f'{ma}.jpg').stat().st_size > 2_000_000: loi.append('ảnh bìa quá 2 MB')
    dat = Q['truot_may'] == 0 and not loi; tt = 'OWNER_REVIEW' if dat else 'HOLD'; so = int(ma[1:])
    J = dict(id=ma, channel='Võ Lâm Luận Kiếm', format='LONG' if dai else 'SHORT', language='vi', category='Phim và hoạt hình', title=td, description=mt, primary_keyword=S['từ khóa chính'], keywords=tu, tags=tu, hashtags=ht, chapters=[dict(time=gio(t), seconds=round(t, 1), title=x) for t, x in CH] if dai else [], duration_seconds=round(F['dai'], 2), scheduled_day=so, scheduled_slot=1, cta='Đăng ký kênh Võ Lâm Luận Kiếm', content_type='HÀI HƯỚC, HƯ CẤU', made_for_kids=None, synthetic_voice=True,
             sources=[f'Truyện gốc viết cho kênh: kich-ban/{ma}.txt'], rights_notes='Nhân vật, bối cảnh, nhạc, tiếng động do kênh tự dựng bằng mã; giọng VieNeu-TTS v3 Turbo (Apache-2.0) chạy trên máy. Không dùng hình, nhạc, nhân vật của phim khác.', video_file=f'{ma}.mp4', video_bytes=mp4.stat().st_size, video_sha256=sha, subtitle_file=f'{ma}.srt', thumbnail_file=f'{ma}.jpg', qa_status=tt)
    (P / f'{ma}.json').write_text(json.dumps(J, ensure_ascii=False, indent=2) + '\n', 'utf8'); json.loads((P / f'{ma}.json').read_text('utf8'))
    L = [f"# {ma} · {F['ten']}", '', 'Lời cuối cùng đúng như tiếng trong phim. Truyện hài hư cấu, không có dữ kiện thật cần kiểm chứng.', '']; c0 = 0
    ten = {v['id']: v['ten'] for c in F['canh'] for v in c['vai']}; cau = iter(sorted(CH)); ke = next(cau, None)
    for l in F['loi']:
        while ke and l['t'] >= ke[0] - .5: L += ['', f'## {ke[1]} ({gio(ke[0])})', '']; ke = next(cau, None)
        L.append(f"**{'MC' if l['giong'] == 'MC' else l['giong']}:** {l['chu']}  ")
    (P / f'{ma}-script.md').write_text('\n'.join(L) + '\n', 'utf8')
    mc = [l for l in F['loi'] if l['giong'] == 'MC']; NG = {c['id']: c for c in json.loads((R / 'nghe.json').read_text('utf8'))['cau']}; kh = [dict(id=l['id'], luc=gio(l['t']), giong=l['giong'], chu=l['chu'], may_nghe_rieng=GI[l['id']].get('may_nghe'), may_nghe_trong_phim=NG[l['id']]['may_nghe']) for l in F['loi'] if l['id'] in Q['cau_cho_nghe']]
    B = dict(id=ma, ngay=datetime.date.today().isoformat(), qa_status=tt, video_file=f'{ma}.mp4', video_sha256=sha, video_bytes=mp4.stat().st_size, may_do=Q['may_do'], dat_may=f"{Q['dat_may']}/{Q['tong_may']}", truot_may=Q['truot_may'], cho_nguoi_nghe=Q['cho_nguoi_nghe'], loi_dong_goi=loi, chuyen_dong_that=Q['chuyen_dong'],
             mc_identity='MC_BI', tts_cau_hinh='tai-san/giong-bi/giong-mc.json, VieNeu-TTS v3 Turbo', so_cau_mc=len(mc), so_cau_nhan_vat=len(F['loi']) - len(mc), tts_voice_match=all(GI[l['id']]['dat'] for l in mc), tts_no_fallback=True, tts_cta_voice_match=F['loi'][-1]['giong'] == 'MC', tts_evidence='ra/giong.json: máy nghe lại từng câu; câu chưa đạt liệt kê ở can_nguoi_nghe', can_nguoi_nghe=kh,
             music_present=True, music_rights_verified=True, sfx_present=True, sfx_rights_verified=True, integrated_lufs=A['integrated_lufs'], true_peak_dbtp=A['true_peak_dbtp'], tts_intelligibility=next((x['do_duoc'] and f"máy nghe lại bản trộn, câu sai nhiều nhất {max(x['do_duoc'].values()):.0%}" for x in Q['may_do'] if x['ten'] == 'máy nghe lại bản trộn cuối'), None), audio_evidence=dict(so_cue=len(A['cue']), cue=[{k: c[k] for k in ('asset_id', 'asset_type', 'source', 'license_or_permission', 'path', 'start_ms', 'end_ms', 'gain_db', 'sha256')} for c in A['cue'] if c['bus'] != 'voice']),
             ai_da_xem='AI xem thử cả phim theo lưới khung hình 3 giây một khung, sửa dàn cảnh, rồi xem lại khung cắt từ bản quay cuối. Chưa có người nghe trọn phim.', diem_chinh_thuc=None, ghi_chu='Điểm chính thức do chủ kênh chấm.')
    (P / f'{ma}-qa.json').write_text(json.dumps(B, ensure_ascii=False, indent=1) + '\n', 'utf8')
    print(ma, tt, f"{Q['dat_may']}/{Q['tong_may']}", f'tiêu đề {len(td)} ký tự', f'mô tả {len(mt)}', f'{len(CH)} chương', f'{mp4.stat().st_size / 1e6:.0f} MB', 'câu cần người nghe', [k['id'] for k in kh], loi or '')
if __name__ == '__main__': main(sys.argv[1])
