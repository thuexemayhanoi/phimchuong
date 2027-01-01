import sys,json,soundfile as sf,sherpa_onnx as so,numpy as np,glob
from huggingface_hub import hf_hub_download
from scipy.signal import resample_poly
K='k2-fsa/sherpa-onnx-ced-tiny-audio-tagging-2024-04-19';C=hf_hub_download(K,'class_labels_indices.csv')
m=so.AudioTagging(so.AudioTaggingConfig(model=so.AudioTaggingModelConfig(ced=hf_hub_download(K,'model.onnx'),num_threads=2),labels=C,top_k=5))
D={d['ma']:d['ten'] for d in json.load(open('do-am.json'))};O={}
for f in sorted(glob.glob('tep/*.ogg')):
    x,sr=sf.read(f,dtype='float32');x=resample_poly(x.mean(1),1,3).astype(np.float32);x=(x-x.mean());x=x/abs(x).max()*.6;x=x[:160000]
    if len(x)<16000:x=np.pad(x,(0,16000-len(x)))
    s=m.create_stream();s.accept_waveform(16000,x);r=m.compute(s,5);k=f[4:-4];O[k]=[(e.name,round(float(e.prob),2)) for e in r];print(k,D[k],'|',', '.join(f'{a} {b}' for a,b in O[k][:4]))
json.dump(O,open('nghe-am.json','w'),ensure_ascii=False,indent=0)
