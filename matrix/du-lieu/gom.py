import re,json,collections,unicodedata
V=[]
nhom=None
for f in ('s1.txt','s2.txt','s3.txt','l.txt'):
    for l in open(f,encoding='utf-8'):
        l=l.rstrip('\n')
        if not l: continue
        if l[0]=='#': nhom=l[1:]; continue
        p=l.split('|')
        V.append(dict(id=p[0],nhom=nhom,ten=p[1],luat=p[2],leo=p[3],lat=p[4 if p[0][0]=='S' else 5],chot=p[5] if p[0][0]=='S' else '',gia=p[4] if p[0][0]=='L' else '',cc=p[6],nv=p[7].split(';'),bc=p[8].split(';'),do=p[9].split(';'),hu=p[10].split(';'),bt=p[11].split(';') if len(p)>11 else []))
NV=[l.rstrip('\n').split('|') for l in open('nv.txt',encoding='utf-8') if l[0]!='#']
DD=[l.rstrip('\n').split('|') for l in open('dd.txt',encoding='utf-8')]
ten=[n[1] for n in NV]+[d[0] for d in DD]
C={k:collections.Counter(x for v in V for x in v[k]) for k in ('nv','bc','do','hu','bt')}
if __name__=='__main__':
    print(len(V),{k:len(c) for k,c in C.items()})
    print('NV la:',[x for x in C['nv'] if x not in ten]); print('chua dung:',len([x for x in ten if x not in C['nv']]),[x for x in ten if x not in C['nv']])
    dup=[t for t,c in collections.Counter(v['ten'] for v in V).items() if c>1]; print('trung ten',dup)
    for k in ('bc','do','hu','bt'): print('\n==',k); print(' | '.join(f'{x} {n}' for x,n in sorted(C[k].items(),key=lambda t:t[0])))
