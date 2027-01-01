"""Máy nghe lại bản trộn cuối: cắt từng câu trong ra/tieng.wav, chép lại chữ, so với kịch bản. Bắt câu bị nhạc hay tiếng động che.
  ~/.vieneu-tts/venv/bin/python xuong/nghe.py <thư mục phim>     → ra/nghe.json"""
import sys, json, os, argparse
from pathlib import Path
G = Path(__file__).resolve().parents[1]; os.environ.setdefault('VIENEU_DIR', str(G / 'cong-cu/vieneu/scripts')); sys.path.insert(0, os.environ['VIENEU_DIR'])
import soundfile as sf, numpy as np, vieneu_tts as vt, textproc as tp, audio_qa as aq
R = Path(sys.argv[1]) / 'ra'; F = json.loads((R / 'phim.json').read_text('utf8')); x, sr = sf.read(R / 'tieng.wav', dtype='float32'); x = x.mean(1); asr = vt.make_asr(argparse.Namespace(asr=True, asr_model=None, threads=0)); lex = tp.Lexicon.load(None); may = vt.Engine('fp32'); K = []
for l in F['loi']:
    y = np.concatenate([np.zeros(sr // 4, np.float32), x[max(0, int((l['t'] - .08) * sr)):int((l['t'] + l['giay'] + .10) * sr)], np.zeros(sr // 4, np.float32)]); n = asr.transcribe(y, sr); K.append(dict(id=l['id'], chu=l['chu'], may_nghe=n, sai_chu=round(float(aq.cer(may.norm(tp.to_spoken(l['chu'], lex)), may.norm(tp.to_spoken(n, lex)))), 2))); print(K[-1], flush=True)
tb = sum(k['sai_chu'] for k in K) / len(K); json.dump(dict(sai_trung_binh=round(tb, 3), cau=K), open(R / 'nghe.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('sai chữ trung bình', round(tb * 100, 1), '%')
