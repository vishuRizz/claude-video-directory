# word-level VO timings with WhisperX -> JSON  (usage: wx/bin/python wordsync.py in.wav out.json)
import sys, json, whisperx
dev='cpu'; audio=whisperx.load_audio(sys.argv[1])
m=whisperx.load_model('small.en',dev,compute_type='int8',vad_method='silero'); r=m.transcribe(audio,batch_size=8,language='en')
a,meta=whisperx.load_align_model(language_code='en',device=dev); r=whisperx.align(r['segments'],a,meta,audio,dev)
W=[{'w':x['word'],'s':round(x.get('start',-1),3),'e':round(x.get('end',-1),3)} for s in r['segments'] for x in s['words']]
json.dump(W,open(sys.argv[2],'w'),indent=0); print(' '.join(f"{x['w']}@{x['s']}" for x in W))
