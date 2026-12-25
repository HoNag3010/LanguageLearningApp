const lessons=[
['👋','Chào hỏi','#ffeadb','こんにちは|konnichiwa|Xin chào;おはよう|ohayō|Chào buổi sáng;こんばんは|konbanwa|Chào buổi tối;ありがとう|arigatō|Cảm ơn;さようなら|sayōnara|Tạm biệt;すみません|sumimasen|Xin lỗi / Xin phép;おやすみ|oyasumi|Chúc ngủ ngon;また明日|mata ashita|Hẹn mai gặp lại'],
['🍙','Ăn uống','#e1f3e7','ご飯|gohan|Cơm;水|mizu|Nước;お茶|ocha|Trà;魚|sakana|Cá;肉|niku|Thịt;パン|pan|Bánh mì;卵|tamago|Trứng;牛乳|gyūnyū|Sữa bò'],
['🏠','Gia đình','#ffedce','父|chichi|Bố tôi;母|haha|Mẹ tôi;姉|ane|Chị gái tôi;兄|ani|Anh trai tôi;妹|imōto|Em gái;弟|otōto|Em trai;祖父|sofu|Ông tôi;祖母|sobo|Bà tôi'],
['🚃','Đi lại','#e3efff','駅|eki|Nhà ga;車|kuruma|Ô tô;電車|densha|Tàu điện;地下鉄|chikatetsu|Tàu điện ngầm;バス|basu|Xe buýt;自転車|jitensha|Xe đạp;飛行機|hikōki|Máy bay;切符|kippu|Vé'],
['🌸','Thiên nhiên','#ffe3ef','花|hana|Hoa;山|yama|Núi;川|kawa|Sông;海|umi|Biển;空|sora|Bầu trời;雨|ame|Mưa;雪|yuki|Tuyết;月|tsuki|Mặt trăng']
].map(([emoji,name,color,data])=>({emoji,name,color,words:data.split(';').map(s=>s.split('|'))}))
const readings = {
  明日:'あした', 飯:'はん', 水:'みず', 茶:'ちゃ', 魚:'さかな', 肉:'にく', 卵:'たまご', 牛乳:'ぎゅうにゅう',
  父:'ちち', 母:'はは', 姉:'あね', 兄:'あに', 妹:'いもうと', 弟:'おとうと', 祖父:'そふ', 祖母:'そぼ',
  駅:'えき', 車:'くるま', 電車:'でんしゃ', 地下鉄:'ちかてつ', 自転車:'じてんしゃ', 飛行機:'ひこうき', 切符:'きっぷ',
  花:'はな', 山:'やま', 川:'かわ', 海:'うみ', 空:'そら', 雨:'あめ', 雪:'ゆき', 月:'つき'
}
function japanese(word) {
  if (state.known.includes(word)) return word
  return word.replace(/\p{Script=Han}+/gu, kanji =>
    readings[kanji] ? `<ruby lang="ja">${kanji}<rt>${readings[kanji]}</rt></ruby>` : kanji)
}
const paths=['M3 5Q8 3 12 6Q16 3 21 5V20Q16 18 12 21Q8 18 3 20ZM12 6V21','M5 3H19V21H5ZM8 12L11 15L16 9','M6 4H18V21L12 17L6 21Z','M9 6L15 12L9 18','M15 6L9 12L15 18','M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19','M4 12L10 18L20 6','M4 7H15Q23 7 20 16M4 7L8 3M4 7L8 11M20 18H9Q1 18 4 10M20 18L16 14M20 18L16 22']
const icon=(i,fill=false)=>`<svg viewBox="0 0 24 24" fill="${fill?'#ef5967':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[i]}"/></svg>`
let state={known:[],saved:[],lesson:0,index:0}
try{Object.assign(state,JSON.parse(localStorage.mochi1||'{}'))}catch{}
initCourse()
applyDisplay()
let mode=3,back=false,score=0,q=0,answer='',choices=[],questions=[]
const current=()=>lessons[state.lesson].words[state.index]
function persist(){try{localStorage.mochi1=JSON.stringify(state)}catch{notice.textContent='Không thể lưu tiến độ trên trình duyệt này.'}}
function toggle(key,w){state[key]=state[key].includes(w)?state[key].filter(x=>x!==w):[...state[key],w];render()}
function move(n){state.index=(state.index+n+8)%8;back=false;render()}
function selectLesson(i){state.lesson=i;state.index=0;show(0)}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function show(i){
dailyRun=false
n5View=''
if(i===4)runN5=[]
if(i===3) courseView='home'
mode=i;back=false;if(i===1){questions=shuffle(lessons[state.lesson].words);q=score=0;prepare()}render()}
function prepare(){answer='';if(q<8)choices=shuffle([questions[q],...shuffle(questions.filter(x=>x!==questions[q])).slice(0,3)])}
function pick(i){if(answer)return;answer=choices[i];if(answer===questions[q])score++;render()}
function speak(w){
const fail=()=>notice.textContent='Không phát được âm thanh. Hãy kiểm tra giọng đọc tiếng Nhật trên thiết bị.'
if(!window.speechSynthesis)return fail()
speechSynthesis.cancel()
const u=new SpeechSynthesisUtterance(w==='っ'||w==='ッ'?'きって':w);u.lang='ja-JP';u.rate=.85;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))fail()};speechSynthesis.speak(u)
}
const audioBtn=w=>`<button class="circle" aria-label="Nghe phát âm" onclick="event.stopPropagation();speak('${w}')">${icon(5)}</button>`
const saveBtn=w=>`<button class="circle" aria-label="Lưu từ" aria-pressed="${state.saved.includes(w)}" onclick="event.stopPropagation();toggle('saved','${w}')">${icon(2,state.saved.includes(w))}</button>`
function render(){
if(examTimer){clearInterval(examTimer);examTimer=null}
notice.textContent='';persist()
const l=lessons[state.lesson], [w,r,v]=current(),known=state.known.includes(w)
document.querySelectorAll('nav button').forEach((b,i)=>b.className=Number(b.dataset.mode)===mode?'active':'')
if(mode===4){renderN5();return}
if(mode===3){renderCourse();return}
if(mode===2){
const saved=lessons.flatMap(x=>x.words).filter(x=>state.saved.includes(x[0]))
app.innerHTML='<h1>Từ đã lưu</h1><div class="panel">'+(saved.map(([a,b,c])=>`<div class="row entry">${audioBtn(a)}<b lang="ja">${japanese(a)}<small>${b}</small></b>${c}${saveBtn(a)}</div>`).join('')||'Bấm biểu tượng đánh dấu trên thẻ để lưu từ vào đây.')+'</div>';return}
if(mode===1){
const item=questions[q]
app.innerHTML=`<h1>Kiểm tra · ${l.name}</h1><div class="panel">${item?`<p>Câu ${q+1} / 8 · Chọn nghĩa đúng</p><div class="word" lang="ja">${japanese(item[0])}</div><p>${item[1]}</p><div class="options">${choices.map((x,i)=>`<button class="secondary ${answer?(x===item?'good':x===answer?'bad':''):''}" onclick="pick(${i})">${x[2]}</button>`).join('')}</div>${answer?`<b>${item===answer?'Chính xác!':'Đáp án đúng là '+item[2]}</b><button class="primary" onclick="q++;prepare();render()">${q===7?'Xem kết quả':'Câu tiếp theo'}</button>`:''}`:`<h2>Bạn trả lời đúng ${score}/8 câu</h2><button class="primary" onclick="show(1)">Làm lại</button><button onclick="show(0)">Về thẻ học</button>`}</div>`;return}
app.innerHTML=`<h1>Học từ vựng</h1><p>Tiếng Nhật sơ cấp · N5</p><div class="grid"><section>
<div class="card" onclick="back=!back;render()"><div class="row"><span class="pill">${l.name}　${state.index+1} / 8</span><div class="row">${audioBtn(w)}${saveBtn(w)}</div></div>
<div class="word" ${back?'style="font-size:clamp(24px,4.5vw,46px)"':'lang="ja"'}>${back?v:japanese(w)}</div><div class="reading">${back?japanese(w)+' · ':''}${r}</div><button class="hint">${icon(7)} ${back?'Lật lại':'Lật thẻ'}</button></div>
<div class="controls row"><button class="circle" aria-label="Thẻ trước" onclick="move(-1)">${icon(4)}</button><button class="secondary" onclick="if(state.known.includes(current()[0]))state.known=state.known.filter(x=>x!==current()[0]);move(1)">Ôn lại</button><button class="primary" onclick="if(!state.known.includes(current()[0]))state.known.push(current()[0]);move(1)">${icon(6)} ${known?'Đã nhớ':'Đã thuộc'}</button><button class="circle" aria-label="Thẻ sau" onclick="move(1)">${icon(3)}</button></div></section>
<aside><h2>Chủ đề</h2><p>Đã thuộc ${state.known.length} / 40 từ</p><progress value="${state.known.length}" max="40"></progress>${lessons.map((x,i)=>`<button class="lesson ${i===state.lesson?'active':''}" onclick="selectLesson(${i})"><span class="tile" style="--bg:${x.color}">${x.emoji}</span><span>${x.name}<small>${x.words.filter(a=>state.known.includes(a[0])).length} / 8 từ</small></span>${icon(3)}</button>`).join('')}</aside></div>`
}
document.querySelector('.lang').insertAdjacentHTML('beforebegin',['Lộ trình','Thẻ học','Kiểm tra','Đã lưu','N5'].map((x,n)=>{const i=n===4?4:(n+3)%4;return `<button data-mode="${i}" onclick="show(${i})">${i===4?'':i===3?'◷':icon(i)}${x}</button>`}).join(''))
render()
