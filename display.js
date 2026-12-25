const syllables={}
for(const row of [
  'あいうえお a i u e o','かきくけこ ka ki ku ke ko','さしすせそ sa shi su se so',
  'たちつてと ta chi tsu te to','なにぬねの na ni nu ne no','はひふへほ ha hi fu he ho',
  'まみむめも ma mi mu me mo','やゆよ ya yu yo','らりるれろ ra ri ru re ro',
  'わをん wa o n','がぎぐげご ga gi gu ge go','ざじずぜぞ za ji zu ze zo',
  'だぢづでど da ji zu de do','ばびぶべぼ ba bi bu be bo','ぱぴぷぺぽ pa pi pu pe po',
  'ぁぃぅぇぉ a i u e o'
]){
  const [chars,...sounds]=row.split(' ')
  ;[...chars].forEach((c,i)=>syllables[c]=sounds[i])
}
function romanize(text){
  const chars=[...text].map(c=>/[ァ-ヶ]/.test(c)?String.fromCharCode(c.charCodeAt(0)-96):c)
  const special={'こんにちは':'konnichiwa','こんばんは':'konbanwa','おはよう':'ohayou'}
  if(special[chars.join('')])return special[chars.join('')]
  let out='',double=false
  for(let i=0;i<chars.length;i++){
    const c=chars[i],next=chars[i+1]
    if(c==='っ'){double=true;continue}
    if(c==='ー'){out+=out.slice(-1);continue}
    let s=syllables[c]||c
    if(next && 'ゃゅょ'.includes(next)){
      s=s.replace(/i$/,'')+(['shi','chi','ji'].includes(s)?'':'y')+({ゃ:'a',ゅ:'u',ょ:'o'})[next]
      i++
    }else if(c==='ふ'&&next==='ぉ'){s='fo';i++}
    if(c==='ん'&&next&&'あいうえおやゆよ'.includes(next))s="n'"
    if(double)out+=s.startsWith('ch')?'t':s[0]
    out+=s
    double=false
  }
  return out
}
function roma(kana){
  return `<small class="roma" lang="ja-Latn">${romanize(kana)}</small>`
}
function applyDisplay(){
  if(!document.body)return
  document.body.classList.toggle('dark',!!state.dark)
  document.body.classList.toggle('noRoma',state.romaji===false)
  document.querySelector('#theme').textContent=state.dark?'☀ Giao diện sáng':'☾ Giao diện tối'
  document.querySelector('#romaji').checked=state.romaji!==false
}
function preference(key,value){
  state[key]=value
  applyDisplay()
  persist()
}
