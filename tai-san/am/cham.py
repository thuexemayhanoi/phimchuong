"""Chấm AL001–AL050: 5 điểm đo kỹ thuật + 5 điểm máy nghe nhận ra đúng loại. Tiếng cách điệu tối đa 7.5; nhạc tối đa 8. Chưa có người nghe."""
import json
D=json.load(open('do-am.json'));N=json.load(open('nghe-am.json'))
MONG={'AL007':'Water|Gurgling|Splash, splatter|Plop|Waves, surf|Stream|Liquid','AL008':'Rumble|Hum|Throbbing|Vehicle','AL012':'Whoosh, swoosh, swish|Wind','AL014':'Splash, splatter|Water|Plop|Boing','AL015':'Ding|Ping|Clang|Chink, clink|Scrape','AL016':'Whoosh, swoosh, swish|Swing','AL017':'Ding|Clang|Chink, clink|Ping','AL018':'Tuning fork|Sine wave|Singing bowl|Chime','AL020':'Chink, clink|Glass|Shatter|Breaking|Clang','AL022':'Whip|Whoosh, swoosh, swish','AL023':'Wood block|Percussion|Knock','AL024':'Ping|Ding|Clang|Gong|Bell','AL025':'Ding|Clang|Gong','AL026':'Ding|Jingle, tinkle|Snap|Tick','AL027':'Chicken, rooster|Crowing, cock-a-doodle-doo|Fowl','AL028':'Moo|Cattle, bovinae','AL029':'Wood block|Percussion|Knock','AL030':'Drum|Bass drum|Percussion','AL031':'Gong|Ding|Bell','AL032':'Ding|Clang|Bell|Church bell','AL033':'Echo|Speech|Chant|Beep, bleep','AL034':'Boiling|Plop|Gurgling|Bubbling|Liquid','AL036':'Coin (dropping)|Chink, clink|Glass','AL037':'Drum|Thump, thud|Knock|Bass drum','AL038':'Wood block|Tick|Clicking|Percussion|Typewriter','AL039':'Rub|Sanding|Crumpling, crinkling|Rustle|Rustling leaves','AL040':'Boing|Plop|Burst, pop','AL041':'Glockenspiel|Chime|Mallet percussion','AL043':'Percussion|Wood block|Clatter|Shatter|Breaking','AL044':'Chink, clink|Fire|Eruption|Crackle|Hammer','AL045':'Drum|Thump, thud|Slam|Smash, crash|Drum machine','AL046':'Wood block|Rumble|Thunder|Crack|Percussion','AL047':'Drum|Gong|Wood block|Whoosh, swoosh, swish','AL048':'Music|Musical instrument','AL049':'Speech|Conversation|Crowd|Hubbub, speech noise, speech babble','AL050':'Speech|Crowd|Cheering|Inside, public space'}
O=[]
for d in D:
    m=d['ma'];t=-27 if d['vong'] else -16
    k=(2 if d['dinh']<=-1 and abs(d['lufs']-t)<=1.5 else 0)+(1 if d['vong'] or d['lang_dau_ms']<=150 else 0)+(1 if abs(d['lech'])<=3 else 0)+(1 if d['kb']>0 and d['giay']>.3 else 0)
    h=[a for a,_ in N[m]];g=set(MONG.get(m,'').split('|'))
    v=next((i+1 for i,a in enumerate(h) if a in g),0)
    if v: s=k+(4 if v==1 else 3 if v<=3 else 2.5)+(1 if v<=2 and dict(map(tuple,N[m])).get(h[v-1],0)>=.3 else 0);c='máy đo + máy nghe nhận đúng loại'
    elif 'Sound effect' in h or 'Synthesizer' in h or 'Music' in h: s=k+2.5;c='máy đo; tiếng cách điệu, máy chỉ nghe ra tiếng hiệu ứng'
    else: s=k+1;c='máy đo; máy chưa nhận ra'
    if m=='AL048': s=min(s,8)
    O.append(dict(ma=m,ten=d['ten'],ky_thuat=k,may_nghe=h[:3],diem=round(min(s,10)*2)/2,cach_cham=c))
json.dump(O,open('qa-am.json','w'),ensure_ascii=False,indent=0)
import collections;print(collections.Counter(o['diem'] for o in O));[print(o) for o in O if o['diem']<7.5]
