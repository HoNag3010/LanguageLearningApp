const fs=require('node:fs')
const vm=require('node:vm')
const assert=require('node:assert/strict')
const localStorage={mochi1:JSON.stringify({known:['花'],saved:['水'],lesson:2,index:1})}
const source=['curriculum.js','writing-model.js','writing.js','course.js','n5-extra.js','exam.js','n5.js','daily.js','display.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n')
function session(test){
  vm.runInNewContext(source+'\n'+test,{assert,console,setInterval:()=>1,clearInterval:()=>{},localStorage,app:{},notice:{},window:{scrollTo(){}},
    document:{querySelectorAll:()=>[],querySelector:()=>({insertAdjacentHTML(){}})}})
}
session(`
assert.equal(course.length,90)
assert.equal(state.known[0],'花')
assert.equal(state.saved[0],'水')
openDay(2)
assert.equal(day.day,1)
openDay(1)
notebook.hidden=true;startQuiz(false)
function complete(misses){
  for(const item of quiz){
    choose(item.options.findIndex(o=>misses>0?o!==item.correct:o===item.correct))
    misses--
    if(courseView==='quiz'&&quiz[attempt]===item)advance()
  }
  assert.equal(courseView,'result')
  assert(!app.innerHTML.includes('undefined'))
}
complete(2)
assert.equal(state.path.done,0)
assert.equal(dueCards().length,2)
startQuiz(true)
complete(0)
assert.equal(dueCards().length,0)
for(const d of course){
  openDay(d.day)
  assert.equal(day.day,d.day)
  for(const c of day.cards){
    assert(c.jp&&c.vi)
    assert(!courseText(c).includes('['))
    if(c.marked)assert(!/\\p{Script=Han}/u.test(c.marked.replace(/\\p{Script=Han}+\\[[^\\]]+\\]/gu,'')),c.jp)
  }
  notebook.hidden=true;startQuiz(false)
  assert.equal(quiz.length,d.size||d.cards.length+Number(!!d.detail))
  for(const item of quiz){
    assert(item.options.includes(item.correct))
    assert.equal(new Set(item.options).size,item.options.length)
  }
  complete(0)
  assert.equal(state.path.done,d.day-1)
  startDaily()
  for(const item of runN5){
    answerN5(item.choices.indexOf(item.correct))
    posN5++
  }
  resumeDaily()
  assert.equal(state.path.done,d.day)
}
assert.equal(state.path.streak,1)
for(const v of Object.values(state.path.due))v.date--
assert(dueCards().length)
startQuiz(true)
complete(1)
show(0);show(1);show(2);show(3)
`)
session(`
assert.equal(state.path.done,90)
assert(app.innerHTML.includes('90 / 90'))
assert.equal(state.lesson,2)
assert.equal(state.index,1)
console.log('90 days, progression, spaced review, legacy and reload passed')
`)
localStorage.mochi1='{}'
session(`
window.confirm=()=>false
markLearned(true)
assert.equal(state.path.done,0)
window.confirm=()=>true
markLearned(true)
assert.equal(state.path.done,0)
for(let n=1;n<=10;n++){
  openDay(n)
  assert(partDone(n,'main')&&!partDone(n,'n5'))
  markLearned(false,'n5')
}
assert.equal(state.path.done,10)
assert.equal(phase,1)
assert.equal(state.path.streak,0)
assert(app.innerHTML.includes('0 XP'))
openDay(11)
markLearned(false,'n5')
assert.equal(state.path.done,10)
markLearned(false)
assert.equal(state.path.done,11)
`)
session(`
assert.equal(day.day,12)
phase=0
assert(home().includes('✓ Đã học'))
openDay(1)
notebook.hidden=true;startQuiz(false)
for(const item of quiz){choose(item.options.indexOf(item.correct));advance()}
assert.equal(state.path.done,11)
assert(home().includes('50 XP'))
assert(home().includes('✓ 100%'))
console.log('Skip, cancellation, reload and replay passed')
`)
session(`
state.path.done=41
for(const n of [1,11,41]){
  openDay(n)
  assert(app.innerHTML.includes('class="ink"'))
  notebook.hidden=true
  render()
  assert(!app.innerHTML.includes('class="ink"'))
  assert.equal(state.path.done,41)
}
`)
session(`
const sample=new Uint8Array(90000)
sample.fill(1,30000,30300)
assert.equal(compareWriting(sample,sample).score,100)
assert.equal(compareWriting(sample,new Uint8Array(90000)).score,0)
assert(compareWriting(sample,new Uint8Array(90000).fill(1)).score<50)
openDay(41)
startQuiz(false)
assert.equal(courseView,'study')
notebook.guide=false
notebook.scores.set('0-0',{score:50})
assert(!readyCard(0))
for(const [i] of targets(day.cards[0]).entries())notebook.scores.set('0-'+i,{score:50})
assert(readyCard(0))
notebook.guide=true
assert(!readyCard(0))
for(const [i] of targets(day.cards[0]).entries())notebook.scores.set('0-'+i,{score:80})
assert(readyCard(0))
notebook.scores.set('0-0',{score:79})
assert(!readyCard(0))
notebook.guide=false
assert(readyCard(0))
notebook.scores.set('0-0',{score:49})
assert(!readyCard(0))
toggleWriting()
assert(readyLesson())
console.log('Writing score and skip passed')
`)
session(`
function cross(x,y,n){
  const mask=new Uint8Array(90000)
  for(let i=0;i<n;i++){
    mask[(y+i)*300+x+n/2]=1
    mask[(y+n/2)*300+x+i]=1
  }
  return mask
}
const ref=cross(40,40,200)
assert(compareWriting(ref,cross(170,20,100)).score>=50)
assert(compareWriting(ref,cross(20,85,200)).score>=50)
const line=new Uint8Array(90000)
line.fill(1,45050,45250)
assert(compareWriting(ref,line).score<50)
console.log('Shift, scale and missing stroke passed')
`)
session(`
show(4)
assert.equal(lexicon.length,809)
for(const t of n5Items){
  assert(t.prompt&&t.correct&&t.why&&t.others.length>=2)
  assert(!t.others.includes(t.correct))
}
beginN5(-1)
assert.equal(runN5.length,27)
for(const item of runN5){
  assert.equal(item.choices.length,new Set(item.choices).size)
  answerN5(item.choices.findIndex(x=>posN5===0?x!==item.correct:x===item.correct))
  posN5++;render()
}
beginN5(-2)
assert.equal(runN5.length,1)
answerN5(runN5[0].choices.indexOf(runN5[0].correct))
console.log(n5Items.length,'N5 items passed')
`)
session(`show(4);assert(app.innerHTML.includes('27 / '+n5Items.length))`)
session(`
assert.equal(new Set(lexicon.map(w=>w[0])).size,lexicon.length)
assert(lexicon.every(([jp,read,vi])=>jp&&read&&vi))
assert.equal(bank[4].length,80)
for(let i=0;i<30;i++){
  const paper=createPaper()
  assert.equal(paper.map(p=>p.length).join(','),'21,22,24')
  assert(paper[2].every(t=>t.audio))
  assert(paper.flat().every(t=>t.choices.includes(t.correct)&&t.choices.length===new Set(t.choices).size))
}
show(4)
openMock()
startPart()
examAction(1,true)
examAction(2)
`)
session(`
show(4)
openMock()
const e=state.exam
assert.equal(e.index,2)
assert.equal(e.paper[0][0].answer,e.paper[0][0].choices[1])
for(const m of [20,40,30]){
  startPart()
  assert(Math.abs(e.until-Date.now()-m*60000)<10000)
  e.until=Date.now()-1
  tickExam()
  assert.equal(e.until,0)
}
assert.equal(e.part,3)
assert(app.innerHTML.includes('/ 67'))
console.log('Mock timing, answers, reload and expiry passed')
`)
session(`
assert.equal(dayPlans.length,90)
const initial=dayPlans.slice(0,80)
const ids=initial.flatMap(p=>p.words)
assert.equal(ids.length,809)
assert.equal(new Set(ids).size,809)
assert(ids.every(i=>lexicon[i]))
assert.equal(new Set(initial.flatMap(p=>p.rules)).size,80)
assert.equal(dayPlans.slice(80).flatMap(p=>p.words).join(),ids.join())
assert.equal(new Set(dayPlans.slice(80).flatMap(p=>p.rules)).size,80)
state.path.done=90
show(3)
for(let n=1;n<=90;n++){
  openDay(n)
  assert(app.innerHTML.includes('Luyện N5 ngày '+n+' ·'))
  const before=notebook
  startDaily()
  assert.equal(runN5.length,n>80?18:n>=21&&n<=29?12:11)
  for(const q of runN5){
    answerN5(q.choices.indexOf(q.correct))
    posN5++;render()
  }
  assert(app.innerHTML.includes('Tiếp tục bài ngày '+n))
  resumeDaily()
  assert.equal(notebook,before)
  assert.equal(day.day,n)
}
assert(ids.every(i=>state.n5['2-'+i]))
console.log('90 daily sets, 809 words, 80 grammar items and return to study passed')
`)
localStorage.mochi1='{}'
session(`
openDay(1)
function dailyAttempt(misses){
  startDaily()
  for(const item of runN5){
    answerN5(item.choices.findIndex(v=>posN5<misses?v!==item.correct:v===item.correct))
    posN5++
  }
  render()
  resumeDaily()
}
dailyAttempt(3)
assert.equal(state.path.dailyBest[1],72)
assert.equal(state.path.done,0)
dailyAttempt(2)
assert.equal(state.path.dailyBest[1],81)
assert.equal(state.path.done,0)
`)
session(`
openDay(1)
notebook.hidden=true
startQuiz(false)
for(const item of quiz){
  choose(item.options.indexOf(item.correct))
  advance()
}
assert.equal(state.path.done,1)
openDay(2)
markLearned(false)
assert.equal(state.path.done,1)
markLearned(false,'n5')
assert.equal(state.path.done,2)
assert.equal(state.path.dailyBest[2],undefined)
console.log('N5 first, retry, reload and bypass passed')
`)
localStorage.mochi1='{}'
session(`
openDay(1)
markLearned(false,'main')
assert.equal(state.path.done,0)
assert(!partDone(1,'n5'))
startDaily()
for(const t of runN5){answerN5(t.choices.indexOf(t.correct));posN5++}
assert.equal(state.path.done,1)
resumeDaily()
openDay(2)
markLearned(false,'n5')
assert.equal(state.path.done,1)
notebook.hidden=true
startQuiz(false)
for(const t of quiz){choose(t.options.indexOf(t.correct));advance()}
assert.equal(state.path.done,2)
for(const [,kana] of lexicon)assert(/^[a-z' ]+$/.test(romanize(kana)),kana)
assert.equal(romanize('きって'),'kitte')
assert.equal(romanize('しゃしん'),'shashin')
assert.equal(romanize('コーヒー'),'koohii')
console.log('Independent skips and romaji passed')
`)
