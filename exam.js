const examParts=['Từ vựng','Ngữ pháp và đọc hiểu','Nghe hiểu']
const minutes=[20,40,30]
let examTimer, n5View=''
function createPaper(){
  const take=(list,n)=>shuffle(list).slice(0,n)
  const group=(items,label)=>items.map(t=>({...t,label}))
  const reading=take(bank[0],7)
  const context=[...bank[3].slice(0,4),...bank[3].slice(10,15)]
  const [text,blanks]=take(cloze,1)[0]
  const sections=[
    [...group(reading,'読み方'),...group(take(bank[1].filter(t=>!reading.some(x=>x.prompt===t.correct)),5).map(t=>({...t,prompt:t.prompt.split(' · ')[0]})),'漢字'),
     ...group(take(context,6),'（　）に入ることば'),...group(take(bank[3].filter(t=>!context.includes(t)),3),'同じ意味')],
    [...group(take(bank[4],9),'（　）に入ることば'),...group(take(bank[5],4),'★ に入ることば'),
     ...blanks.map(([answers,why],i)=>{
       const [correct,...others]=answers.split('/')
       return {prompt:text,label:'文章の文法 · '+(i+1),correct,others,why}
     }),...group(take(bank[6].slice(4,10).filter(t=>!t.prompt.includes('（　）')),3),'短文'),
     ...group(take(bank[6].slice(-2),1),'中文'),...group(take([...bank[6].slice(0,4),bank[6][11]],1),'情報検索')],
    [...group(take(soundTasks.slice(0,8),7),'課題理解'),...group(take(soundTasks.slice(8,15),6),'ポイント理解'),
     ...group(take(soundTasks.slice(15),5),'発話表現'),...group(take(bank[8],6).map(t=>({...t,audio:t.prompt,prompt:'Nghe và chọn lời đáp'})),'即時応答')]
  ]
  return sections.map(part=>part.map(t=>{
    const choices=shuffle([t.correct,...take(t.others,3)])
    const spoken=t.label==='即時応答'||t.label==='発話表現'
    const audio=spoken?t.audio+'。'+choices.map((v,i)=>(i+1)+'番。'+v+'。').join(' '):t.audio
    return {...t,audio,spoken,choices,answer:null}
  }))
}
function examMenu(){
  const e=state.exam
  return `<section class="days mock"><h2>Thi thử N5 · 90 phút</h2>
  <p>67 câu · Từ vựng 20 phút · Ngữ pháp và đọc 40 phút · Nghe 30 phút</p>
  <p>Đồng hồ vẫn chạy khi đóng trang. Giữa các phần bạn có thể nghỉ. Bài nghe dùng giọng đọc thiết bị và cho phép phát lại.</p>
  <div class="actions"><button class="primary" onclick="openMock()">${!e?'Chuẩn bị thi':e.part===3?'Xem kết quả':'Tiếp tục thi'}</button>
  ${e?'<button class="secondary" onclick="newMock()">Tạo đề mới</button>':''}
  <button class="secondary" onclick="n5View='words';render()">Tra cứu ${lexicon.length} từ</button>
  <button class="secondary" onclick="n5View='rules';render()">Ôn ${bank[4].length} câu ngữ pháp</button></div></section>`
}
function openMock(){
  if(!state.exam)state.exam={part:0,index:0,until:0,paper:createPaper()}
  n5View='exam'
  render()
  window.scrollTo(0,0)
}
function newMock(){
  if(!window.confirm('Thay thế đề và kết quả hiện tại bằng đề mới?'))return
  delete state.exam
  openMock()
}
function startPart(){
  const e=state.exam
  if(!e.until&&e.part<3)e.until=Date.now()+minutes[e.part]*60000
  render()
}
function finishPart(auto=false){
  const e=state.exam
  if(!e?.until)return
  const missing=e.paper[e.part].filter(t=>t.answer===null).length
  if(!auto&&!window.confirm(`Còn ${missing} câu chưa trả lời. Nộp phần này và khóa đáp án?`))return
  window.speechSynthesis?.cancel()
  e.part++
  e.index=0
  e.until=0
  render()
  window.scrollTo(0,0)
}
function tickExam(){
  const e=state.exam
  if(!e?.until)return
  const left=Math.ceil((e.until-Date.now())/1000)
  if(left<=0)return finishPart(true)
  const clock=document.querySelector('#countdown')
  if(clock)clock.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
}
function examAction(i,answer=false){
  const e=state.exam
  if(Date.now()>=e.until)return finishPart(true)
  if(answer){
    const t=e.paper[e.part][e.index]
    t.answer=t.choices[i]
  }else e.index=i
  render()
}
function mockPage(){
  const e=state.exam
  const back='<button class="return" onclick="show(4)">‹ Luyện N5</button>'
  if(e.part===3){
    const score=items=>items.filter(t=>t.answer===t.correct).length
    return back+`<h1>Đúng ${score(e.paper.flat())} / 67 câu</h1><p>Điểm luyện tập, không phải điểm JLPT quy đổi. Mở từng phần để xem câu sai và câu bỏ trống.</p>
    ${e.paper.map((part,i)=>`<details class="memory"><summary>${examParts[i]} · ${score(part)}/${part.length}</summary>
    ${part.map((t,j)=>t.answer===t.correct?'':`<div class="reviewItem"><b>${j+1}. ${t.label} · ${t.prompt}</b>
    ${t.audio?audioBtn(t.audio)+t.audio:''}<p>Bạn chọn ${t.answer??'—'} · Đúng là ${t.correct}</p><p>${t.why}</p></div>`).join('')||'Đúng toàn bộ.'}</details>`).join('')}
    <button class="primary" onclick="newMock()">Tạo đề mới</button>`
  }
  const part=e.paper[e.part],t=part[e.index]
  const title=back+`<h1>Phần ${e.part+1} · ${examParts[e.part]}</h1>`
  if(!e.until)return title+`<section class="panel"><h2>${part.length} câu · ${minutes[e.part]} phút</h2>
  <p>Khi hết giờ, Mochi tự nộp phần này. Bạn có thể đổi đáp án trước khi nộp.</p>
  ${e.part===2?'<p>Kiểm tra âm thanh trước khi bắt đầu. Ở hai dạng cuối, hãy nghe cả ba đáp án rồi chọn số tương ứng. Nếu không nghe thấy, hãy bật giọng đọc tiếng Nhật trên thiết bị.</p>'+audioBtn('こんにちは'):''}
  <button class="primary" onclick="startPart()">Bắt đầu tính giờ</button></section>`
  return title+`<section class="panel"><div class="row"><b>${e.index+1} / ${part.length} · ${t.label}</b><strong id="countdown"></strong></div>
  <div class="n5text" lang="ja">${t.prompt.replace('／','<br>')}</div>
  ${t.audio?audioBtn(t.audio):''}
  <div class="options">${t.choices.map((v,j)=>`<button class="secondary" aria-pressed="${t.answer===v}" onclick="examAction(${j},true)">${t.spoken?j+1:v}</button>`).join('')}</div>
  <div class="actions">${e.index?'<button class="secondary" onclick="examAction(state.exam.index-1)">Câu trước</button>':''}
  ${e.index<part.length-1?'<button class="primary" onclick="examAction(state.exam.index+1)">Câu tiếp</button>':''}</div>
  <div class="actions nums">${part.map((x,j)=>`<button class="${x.answer!==null?'good':''}" aria-pressed="${j===e.index}" onclick="examAction(${j})">${j+1}</button>`).join('')}</div>
  <button class="return" onclick="finishPart()">Nộp phần này · Đã chọn ${part.filter(x=>x.answer!==null).length}/${part.length}</button></section>`
}
function referencePage(){
  const groups=[['Từ cơ bản',lexicon.slice(0,160)],...extraWords]
  return '<button class="return" onclick="show(4)">‹ Luyện N5</button>'+(n5View==='words'?
    `<h1>Sổ từ N5</h1><input class="searchN5" placeholder="Tìm tiếng Nhật hoặc nghĩa tiếng Việt" oninput="filterWords(this.value)">
    ${groups.map(([name,words])=>`<details class="memory vocab"><summary>${name} · ${words.length}</summary>${words.map(([jp,kana,vi])=>`<div class="entry row">${audioBtn(kana)}<b lang="ja">${jp}<small>${kana===jp?'':kana}</small>${roma(kana)}</b>${vi}</div>`).join('')}</details>`).join('')}`:
    `<h1>Ngữ pháp qua ví dụ</h1><button class="primary" onclick="n5View='';beginN5(4)">Luyện 10 câu</button>${bank[4].map(t=>`<details class="memory"><summary>${t.prompt}</summary><b>${t.prompt.replace('（　）',t.correct)}</b><p>${t.why}</p></details>`).join('')}`)
}
function filterWords(value){
  const query=value.trim().toLowerCase()
  document.querySelectorAll('.vocab').forEach(group=>{
    let found=false
    for(const row of group.querySelectorAll('.entry')){
      const match=row.textContent.toLowerCase().includes(query)
      row.style.display=match?'':'none'
      if(match)found=true
    }
    group.hidden=!found
    group.open=found&&!!query
  })
}
