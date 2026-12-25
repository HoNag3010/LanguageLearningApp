let courseView='home', day, phase, step, revealed, transcript, quiz, attempt, practice
const intervals=[1,3,7,14,30]
const cardsByText=new Map(course.flatMap(d=>d.cards.map(c=>[c.jp,c])))
function today(){
  const d=new Date()
  return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
}
function initCourse(){
  state.path ??= {done:0,best:{},due:{},streak:0,last:null}
  day=course[Math.min(state.path.done,89)]
  phase=day.phase
}
function courseText(c){
  if(!c.marked || state.known.includes(c.jp)) return c.jp
  return c.marked.replace(/(\p{Script=Han}+)\[([^\]]+)\]/gu,(_,k,r)=>
    state.known.includes(k)?k:`<ruby>${k}<rt>${r}</rt></ruby>`)
}
function dueCards(){
  return Object.entries(state.path.due).filter(([jp,v])=>cardsByText.has(jp)&&v.date<=today())
    .sort((a,b)=>a[1].date-b[1].date).map(([jp])=>cardsByText.get(jp))
}
function go(view){
  courseView=view
  render()
  window.scrollTo(0,0)
}
function openDay(n){
  if(n>state.path.done+1 || n>90)return
  day=course[n-1]
  phase=day.phase
  resetWriting()
  step=0
  revealed=false
  transcript=day.type==='read'
  practice=false
  go('study')
}
function markLearned(wholePhase,part='main'){
  const p=state.path,next=course[p.done]
  if(!next||next.phase!==phase)return
  const end=wholePhase?course.filter(d=>d.phase===phase).at(-1).day:next.day
  if(wholePhase){
    const title=part==='main'?'bài chính':'luyện N5'
    if(!window.confirm(`Chỉ bỏ qua phần ${title} từ ngày ${next.day} đến ngày ${end}? Phần còn lại vẫn giữ nguyên.`))return
  }else if(next!==day)return
  p.skips??={}
  for(let n=next.day;n<=end;n++){
    p.skips[n]??={}
    p.skips[n][part]=true
  }
  checkDailyUnlock()
  phase=course[Math.min(p.done,89)].phase
  dailyRun=false
  mode=3
  go(wholePhase||day.day<=p.done?'home':'study')
}
function home(){
  const {done,last,streak,best}=state.path
  const next=course[Math.min(done,89)]
  const passed=Object.values(best).filter(score=>score>=80).length
  const due=dueCards().length
  const records=Object.values(state.path.due)
  const nextDate=Math.min(...records.map(v=>v.date).filter(date=>date>today()))
  const nextReview=due?'Có '+due+' thẻ đến hạn':Number.isFinite(nextDate)?'Lần ôn tiếp theo sau '+(nextDate-today())+' ngày':'Hoàn thành bài đầu tiên để tạo lịch ôn' 
  return `<div class="row title"><h1>Lộ trình 90 ngày</h1><div class="stats">🔥 ${last>=today()-1?streak:0} ngày　⭐ ${passed*50} XP · Cấp ${1+Math.floor(passed/10)}</div></div>
  <div class="journey"><p>${done===90?'Hoàn thành lộ trình':'Ngày '+next.day+' · '+phases[next.phase]}</p>
  <h2>${done===90?'おめでとう！':next.title}</h2>
  <p>${done} / 90 ngày hoàn thành · Khoảng 45 phút mỗi ngày</p>
  <progress max="90" value="${done}"></progress>
  <div class="actions"><button class="primary" onclick="openDay(${next.day})">${done===90?'Thi lại':done?'Học tiếp':'Bắt đầu học'} ${icon(3)}</button>
  ${due?`<button class="secondary" onclick="startQuiz(true)">Ôn đến hạn · ${due} thẻ</button>`:''}</div></div>
  <details class="memory"><summary>Đã luyện ${records.length} thẻ · ${nextReview}</summary>
  <p>Trả lời sai thì ôn lại ngay. Sau mỗi lần nhớ đúng khi đến hạn, khoảng cách tăng dần từ 1 lên 3, 7, 14 và 30 ngày. Mỗi lượt ôn tối đa 15 thẻ.</p>
  <p>${intervals.map((n,i)=>n+' ngày · '+records.filter(v=>v.level===i).length+' thẻ').join('　')}</p>
  <p>Hoàn thành một bài kiểm tra hoặc lượt ôn mỗi ngày để giữ chuỗi. Mỗi 10 bài kiểm tra đạt 80% trở lên tăng một cấp.</p></details>
  <div class="grid path"><aside><h2>Giai đoạn</h2>${phases.map((name,i)=>{
    const entries=course.filter(d=>d.phase===i)
    return `<button class="lesson ${phase===i?'active':''}" onclick="phase=${i};render();document.querySelector('.days').scrollIntoView({block:'nearest'})"><span class="tile">${i+1}</span><span>${name}<small>Ngày ${entries[0].day}–${entries.at(-1).day}</small></span>${icon(3)}</button>`
  }).join('')}</aside>
  <section class="days"><div class="row phase-title"><h2>${phases[phase]}</h2>
  ${done<90&&next.phase===phase?'<button class="secondary learned" onclick="markLearned(true)">Đã học bài chính cả giai đoạn</button>':''}</div>
  <p>Mỗi phần cần đạt 80% hoặc được đánh dấu đã học. Bài chính đạt yêu cầu nhận 50 XP.</p>
  ${course.filter(d=>d.phase===phase).map(d=>`<button class="lesson ${d.day===done+1?'active':''}" ${d.day>done+1?'disabled':''} onclick="openDay(${d.day})"><span class="tile">${d.day}</span>${d.title}<small>${d.day<=done?(best[d.day]>=80?'✓ '+best[d.day]+'%':'✓ Đã học'):d.day===done+1?'Học ngay':'🔒'}</small></button>`).join('')}</section></div>`
}
function heading(){
  return `<button class="return" onclick="go('home')">‹ Lộ trình</button>
  <p>${practice?'Ôn ngắt quãng':'Ngày '+day.day+' / 90 · '+phases[day.phase]}</p>
  <h1>${practice?'Thẻ đến hạn':day.title}</h1>`
}
function passage(d,visible,translation=false){
  return d.cards.map((c,i)=>`<div class="line">${audioBtn(c.jp)}
  <div>${visible?`<span lang="ja">${courseText(c)}</span>`:'Lượt '+(i+1)}
  ${translation?`<p>${c.vi}</p>`:''}</div></div>`).join('')
}
function study(){
  const {cards,type,detail}=day
  const c=cards[step]
  const review=!cards.length
  let body=''
  if(detail){
    body=passage(day,transcript,revealed)+`<div class="actions">${type==='listen'?`<button class="secondary" onclick="transcript=!transcript;revealed=false;render()">${transcript?'Ẩn':'Hiện'} lời thoại</button>`:''}
    <button class="secondary" onclick="transcript=true;revealed=!revealed;render()">${revealed?'Ẩn':'Xem'} bản dịch</button></div>`
  }else if(review){
    body=`<p>Trả lời đúng tối thiểu ${Math.ceil(day.size*.8)}/${day.size} câu. ${type==='exam'?'Đáp án xuất hiện khi nộp bài.':'Bạn có thể làm lại để củng cố kiến thức.'}</p>`
  }else{
    body=`<div class="focus"><div class="row"><p>Thẻ ${step+1} / ${cards.length}</p>${audioBtn(c.jp)}</div>
    <div class="jp ${type}" lang="ja">${courseText(c)}</div>
    ${type==='kana'&&!revealed?`<span class="roma kanaReading">${c.vi}</span>`:''}
    ${revealed?`<h2>${c.vi}</h2>`:`<button class="secondary" onclick="revealed=true;render()">${type==='kana'?'Xem cách đọc':'Xem nghĩa'}</button>`}
    <div class="writingSlot">${writingPanel(c)}</div>
    <div class="actions"><button class="secondary" ${step?'':'disabled'} onclick="step--;revealed=false;render()">Thẻ trước</button>
    <button class="secondary nextCard" ${readyCard(step)?'':'disabled'} onclick="step=(step+1)%day.cards.length;revealed=false;render()">${step===cards.length-1?'Xem lại':'Thẻ tiếp'}</button></div></div>`
  }
  return heading()+`<section class="panel study"><h2>${review?'Mục tiêu':'Ghi nhớ'}</h2><p>${day.tip.replace(/(\p{Script=Han}+)\[(.*?)\]/gu,'<ruby>$1<rt>$2</rt></ruby>')}</p>
  ${review?'':`<p class="plan">10 phút N5 · 5 phút ôn bài cũ · 15 phút ${type==='kana'?'viết mỗi chữ 5 lần':'nghe và đọc theo'} · 10 phút ${detail?'kể lại nội dung':type==='kana'?'viết lại không nhìn mẫu':'tự đặt câu'} · 5 phút kiểm tra</p>`}
  ${dailyPanel()}
  ${body}

  <button class="primary endStudy" ${readyLesson()?'':'disabled'} onclick="startQuiz(false)">${review?'Bắt đầu làm bài':'Kiểm tra cuối bài'} ${icon(3)}</button></section>`
}
function question(c){
  const source=course.find(d=>d.cards.includes(c))
  const other=shuffle([...new Set(source.cards.map(x=>x.vi).filter(v=>v!==c.vi))]).slice(0,3)
  return {c,source,options:shuffle([c.vi,...other]),correct:c.vi}
}
function detailQuestion(d){
  return {source:d,options:shuffle(d.detail.options),correct:d.detail.options[0]}
}
function buildQuiz(d){
  if(d.cards.length){
    const items=shuffle(d.cards).map(question)
    if(d.detail) items.unshift(detailQuestion(d))
    return items
  }
  const pool=shuffle(course.slice(d.start-1,d.end))
  // Sample across all stages for the final two tests.
  if(d.type==='exam'){
    const result=[]
    for(let i=0;i<=(d.day===89?3:4);i++){
      const group=pool.filter(x=>x.phase===i)
      for(const src of group.slice(0,i===4?4:5)){
        result.push(src.detail?detailQuestion(src):question(shuffle(src.cards)[0]))
      }
    }
    return shuffle(result)
  }
  if(pool[0].detail)return pool.map(detailQuestion)
  return shuffle(pool.flatMap(x=>x.cards)).slice(0,d.size).map(question)
}
function startQuiz(spaced){
  if(!spaced && !readyLesson())return
  practice=spaced
  quiz=practice?dueCards().slice(0,15).map(question):buildQuiz(day)
  if(!quiz.length)return go('home')
  attempt=0
  transcript=false
  go('quiz')
}
function quizPage(){
  const item=quiz[attempt], {source,c,options,choice,correct}=item
  const listening=source.type==='listen'
  const reveal=choice!==undefined
  const prompt=c?(source.type==='kana'?'Chọn cách đọc':'Chọn nghĩa phù hợp'):source.detail.prompt
  return heading()+`<section class="panel"><p>Câu ${attempt+1} / ${quiz.length}</p>
  <progress value="${attempt+1}" max="${quiz.length}"></progress>
  <h2>${prompt}</h2>
  ${c?`<div class="jp" lang="ja">${!listening||transcript||reveal?courseText(c):''}</div>${source.type!=='kana'?audioBtn(c.jp):''}`:passage(source,!listening||transcript||reveal)}
  ${listening&&!reveal?`<button class="return" onclick="transcript=!transcript;render()">${transcript?'Ẩn':'Hiện'} lời thoại</button>`:''}
  <div class="options">${options.map((v,i)=>`<button class="secondary ${reveal?(v===correct?'good':v===choice?'bad':''):''}" onclick="choose(${i})">${v}</button>`).join('')}</div>
  ${reveal?`<b>${choice===correct?'Chính xác!':'Đáp án đúng là '+correct}</b><button class="primary" onclick="advance()">${attempt+1===quiz.length?'Xem kết quả':'Câu tiếp theo'}</button>`:''}</section>`
}
function choose(i){
  const item=quiz[attempt]
  if(item.choice!==undefined)return
  item.choice=item.options[i]
  if(!practice&&day.type==='exam')advance()
  else render()
}
function advance(){
  if(++attempt<quiz.length){transcript=false;return go('quiz')}
  const p=state.path, now=today()
  for(const {c,choice,correct} of quiz){
    if(!c)continue
    const old=p.due[c.jp]
    if(choice===correct && old?.date>now)continue
    const level=choice===correct?Math.min((old?.level??-1)+1,intervals.length-1):-1
    p.due[c.jp]={level,date:now+(intervals[level]??0)}
  }
  const percent=grade()
  if(!practice){
    p.best[day.day]=Math.max(p.best[day.day]||0,percent)
    checkDailyUnlock()
  }
  if(p.last!==now){p.streak=p.last===now-1?p.streak+1:1;p.last=now}
  go('result')
}
function grade(){return Math.floor(100*quiz.filter(t=>t.choice===t.correct).length/quiz.length)}
function result(){
  const errors=quiz.filter(t=>t.choice!==t.correct)
  const pass=day.day<=state.path.done
  return heading()+`<section class="panel"><h2>${quiz.length-errors.length}/${quiz.length} câu đúng · ${grade()}%</h2>
  ${practice?'<p>Đã cập nhật lịch ôn.</p>':dailyStatus()}

  ${errors.map(t=>`<div class="line">${t.c?audioBtn(t.c.jp):''}<div><b>${t.c?courseText(t.c):t.source.detail.prompt}</b><p>Bạn chọn ${t.choice} · Đáp án đúng là ${t.correct}</p>${t.c?'':passage(t.source,true,true)}</div></div>`).join('')}
  <div class="actions">${!practice&&pass&&day.day<90?'<button class="primary" onclick="openDay(day.day+1)">Ngày tiếp theo</button>':''}
  ${practice?'<button class="secondary" onclick="go(\'home\')">Về lộ trình</button>':'<button class="secondary" onclick="openDay(day.day)">Học lại</button>'}
  ${!practice?'<button class="secondary" onclick="startDaily()">Ôn N5 ngày '+day.day+'</button>':''}
  ${!practice&&day.day>=21?'<button class="secondary" onclick="beginN5('+dailyN5(day.day)+')">Luyện thêm N5</button>':''}
  ${dueCards().length?'<button class="secondary" onclick="startQuiz(true)">Ôn thẻ đến hạn</button>':''}</div></section>`
}
function renderCourse(){
  app.innerHTML=({home,study,quiz:quizPage,result})[courseView]()
  if(courseView==='study')updateWriting()
}
