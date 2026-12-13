import {readFileSync} from 'node:fs';
async function run(html){
let checks=0;const ok=(x,msg)=>{if(!x)throw Error(msg);checks++};
const engine=html.match(/<script>([\s\S]*?)<\/script>/)[1].replace('};init();','};');
const scene=html.match(/<script id="svara-scene-script">([\s\S]*?)<\/script>/)[1];
for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))new Function(m[1]);
ok(!engine.includes('};init();'),'engine init excluded');
const items=new Map(),listeners=new Map(),sources=[],storage=new Map();let callback=null,clock=null;
class El{constructor(){this.value='';this.textContent='';this.dataset={};this.classList={contains:()=>true};this.events={};this.options=[]}setAttribute(){}append(){}replaceChildren(){this.options=[]}add(x){this.options.push(x)}addEventListener(k,f){this.events[k]=f}getContext(){return {}}getBoundingClientRect(){return {width:800,height:400,left:0,top:0}}}
const doc={getElementById(id){if(!items.has(id))items.set(id,new El());return items.get(id)},createElement(){return new El()},addEventListener(k,f){listeners.set(k,f)},hidden:false};
const param=()=>({events:[],setValueAtTime(...a){this.events.push(['set',...a])},linearRampToValueAtTime(...a){this.events.push(['ramp',...a])},setTargetAtTime(...a){this.events.push(['target',...a])},cancelScheduledValues(...a){this.events.push(['cancel',...a])}});
class Ctx{constructor(){this.currentTime=0;this.sampleRate=24000;this.state='running';this.destination={};clock=this}createAnalyser(){return {connect(){}}}createBuffer(ch,n,sr){return {duration:n/sr,copyToChannel(d){this.data=d}}}createBufferSource(){const s={detune:param(),connect(x){return x},disconnect(){},start(at,offset){this.at=at;this.offset=offset},stop(at){this.end=at}};sources.push(s);return s}createGain(){return {gain:param(),connect(x){return x},disconnect(){}}}}
const win={AudioContext:Ctx,SvaraCockpit:{activate(){}},addEventListener(){}};
const store={getItem(k){return storage.get(k)||null},setItem(k,v){storage.set(k,v)}};
const runCode=new Function('document','window','localStorage','Option','ResizeObserver','MutationObserver','requestAnimationFrame','setInterval','clearInterval',engine+'\n'+scene+'\nreturn {scene:window.SvaraScene,test:window.SvaraTest};');
const api=runCode(doc,win,store,class{constructor(text,value){this.text=text;this.value=value}},class{observe(){}},class{observe(){}},()=>0,f=>{callback=f;return 1},()=>{callback=null});
const s=api.scene,el=id=>doc.getElementById('vs'+id);
ok(s.notes.length===6,'default demo');
ok(s.notes.every(n=>n.start>=0&&n.start+n.length<=8),'demo bounds');
ok(s.pitchCurve([0,50,100,50,0],.5)===100,'curve midpoint');
ok(s.pitchCurve([0,100,0,0,0],.125)===50,'curve interpolation');
ok(s.sanitize({pitch:999,start:8,length:99,label:'ā',curve:[500]}).pitch===71,'pitch clamp');
const clamped=s.sanitize({pitch:50,start:8,length:99,label:'ā',curve:[500]});
ok(clamped.start===7.75&&clamped.length===.25&&clamped.curve[0]===200,'time and bend bounds');
const vowel=api.test.VOWELS[0],params=api.test.getState().params;
const flat=api.test.makePCM(vowel,{sr:24000,params,seconds:.2,baseFreq:220});
const bent=api.test.makePCM(vowel,{sr:24000,params,seconds:.2,baseFreq:220,pitchAt:()=>200});
ok(flat.data.length===bent.data.length&&bent.data.every(Number.isFinite),'pitch rendering preserves sample duration and finite PCM');
ok(flat.data.some((v,i)=>Math.abs(v-bent.data[i])>.01),'pitch contour changes PCM');
await s.play();ok(s.running&&typeof callback==='function','loop starts');
clock.currentTime=.06;callback();ok(sources.length===1&&Math.abs(sources[0].at-.12)<.001,'first note audio-clock schedule');
ok(sources[0].buffer.data.some(x=>Math.abs(x)>.001),'actual nonzero formant audio');
clock.currentTime=.2;el('Pitch').value='62';el('Pitch').onchange();ok(s.running&&sources[0].detune.events.some(x=>x[0]==='target'),'live pitch retunes sounding note');
ok(s.notes[0].pitch===62,'note model updated');
clock.currentTime=.25;el('Lyric').value='ā';el('Lyric').onchange();ok(s.running&&s.notes[0].label==='ā','live lyric edit');
el('Add').onclick();ok(s.running&&s.notes.length===7,'live add');el('Delete').onclick();ok(s.running&&s.notes.length===6,'live delete');
const before=s.phase;el('Bpm').value='120';el('Bpm').onchange();ok(Math.abs(before-s.phase)<1e-8&&s.bpm===120,'tempo preserves beat phase');
clock.currentTime=4.01;callback();ok(s.running,'scheduler survives loop boundary');
s.stop();ok(!s.running&&callback===null,'stop cancels scheduler');
s.loadDemo('glide');ok(s.notes.length===4&&s.notes[0].curve[0]===-180,'glide preset');
s.loadDemo('svara');ok(s.notes.length===8,'scale preset');
ok(storage.has('svara_scene_v1'),'local persistence');
return checks;
}
const html=readFileSync(new URL('../../index.html',import.meta.url),'utf8');
console.log('Scene checks passed:',await run(html));
