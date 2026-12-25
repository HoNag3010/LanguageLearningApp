// Keep strokes during the current lesson, including when the card flips.
let notebook
function resetWriting(){
  notebook={hidden:false,guide:true,scores:new Map(),pages:new Map(),selected:new Map()}
}
function targets(card){
  return [...new Set(day.type==='kana'?[...card.jp]:card.jp.match(/\p{Script=Han}/gu)||[])]
}
function writingPanel(card){
  const letters=targets(card)
  if(!letters.length)return ''
  if(notebook.hidden)return '<button class="secondary reopen" onclick="toggleWriting()">Tập viết</button>'
  const selected=notebook.selected.get(step)??0
  const glyph=letters[selected]
  const key=step+'-'+selected
  if(!notebook.pages.has(key))notebook.pages.set(key,[])
  const strokes=notebook.pages.get(key)
  return `<section class="writing">
    <div class="row"><h2>Tập viết</h2><button class="skipPen" onclick="toggleWriting()">Bỏ qua tập viết cả bài ›</button></div>
    <div class="workspace">
      <div class="paper">
        <canvas width="300" height="300" data-letter="${glyph}" lang="ja" aria-hidden="true" style="visibility:${notebook.guide?'visible':'hidden'}"></canvas>
        <svg class="ink" viewBox="0 0 300 300" aria-label="Ô tập viết chữ ${glyph}" data-page="${key}" onpointerdown="startStroke(event)">
          ${strokes.map(d=>`<path d="${d}"/>`).join('')}
        </svg>
      </div>
      <div class="penTools">
        <p>${letters.length>1?'Chọn từng chữ để luyện viết. ':''}Dùng chuột, bút hoặc ngón tay để tô theo mẫu.</p>
        <div class="letters" lang="ja">${letters.map((letter,i)=>`<button aria-pressed="${selected===i}" onclick="notebook.selected.set(step,${i});refreshWriting()">${letter}</button>`).join('')}</div>
        <p class="penScore" role="status"></p>
        <label><input type="checkbox" ${notebook.guide?'checked':''} onchange="notebook.guide=this.checked;refreshWriting()"> Hiện chữ mẫu</label>
        <div class="actions">
          <button class="secondary" onclick="eraseInk(false)">Hoàn tác</button>
          <button class="secondary" onclick="eraseInk(true)">Xóa hết</button>
        </div>
      </div>
    </div>
  </section>`
}
function refreshWriting(){
  document.querySelector('.writingSlot').innerHTML=writingPanel(day.cards[step])
  updateWriting()
}
function toggleWriting(){
  notebook.hidden=!notebook.hidden
  render()
}
function eraseInk(all){
  const strokes=notebook.pages.get(document.querySelector('.ink').dataset.page)
  if(all)strokes.length=0
  else strokes.pop()
  refreshWriting()
}
function startStroke(event){
  if(!event.isPrimary||event.button!==0)return
  const svg=event.currentTarget
  if(svg.onpointermove)return
  event.preventDefault()
  svg.setPointerCapture(event.pointerId)
  const path=document.createElementNS('http://www.w3.org/2000/svg','path')
  const strokes=notebook.pages.get(svg.dataset.page)
  const transform=svg.getScreenCTM().inverse()
  function point(e){
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(transform)
    return p.x.toFixed(1)+' '+p.y.toFixed(1)
  }
  const index=strokes.length
  strokes.push('M'+point(event)+'l0 0')
  path.setAttribute('d',strokes[index])
  svg.appendChild(path)
  svg.onpointermove=e=>{
    if(e.pointerId!==event.pointerId)return
    strokes[index]+='L'+point(e)
    path.setAttribute('d',strokes[index])
  }
  svg.onlostpointercapture=e=>{
    if(e.pointerId!==event.pointerId)return
    svg.onpointermove=svg.onlostpointercapture=null
    updateWriting()
  }
}

const writingThreshold=80
function passedWriting(key){
  return (notebook.scores.get(key)?.score??0)>=writingThreshold
}
function readyCard(i){
  return notebook.hidden || targets(day.cards[i]).every((_,j)=>passedWriting(i+'-'+j))
}
function readyLesson(){
  return day.detail || day.cards.every((_,i)=>readyCard(i))
}
function writingMask(ctx){
  const data=ctx.getImageData(0,0,300,300).data
  const mask=new Uint8Array(90000)
  for(let i=0;i<mask.length;i++)mask[i]=Number(data[4*i+3]>=100)
  return mask
}
// Use a summed-area table to allow a small gap between the two outlines.
function overlap(source,target,radius){
  const sums=new Int32Array(301*301)
  for(let y=0;y<300;y++){
    let row=0
    for(let x=0;x<300;x++){
      row+=target[y*300+x]
      sums[(y+1)*301+x+1]=sums[y*301+x+1]+row
    }
  }
  let hits=0,total=0
  for(let i=0;i<source.length;i++){
    if(!source[i])continue
    total++
    const x=i%300,y=Math.floor(i/300)
    const l=Math.max(0,x-radius),r=Math.min(300,x+radius+1)
    const t=Math.max(0,y-radius)*301,b=Math.min(300,y+radius+1)*301
    if(sums[b+r]-sums[b+l]-sums[t+r]+sums[t+l]>0)hits++
  }
  return total?hits/total:0
}
function compareWriting(model,ink){
  const coverage=overlap(model,ink,11)
  const precision=overlap(ink,model,7)
  // Both measures must reach the threshold.
  return {coverage,precision,score:Math.floor(100*Math.min(coverage,precision))}
}
function updateWriting(){
  const svg=document.querySelector('.writingSlot .ink')
  if(!svg?.dataset)return
  const guide=document.querySelector('.paper canvas')
  const ctx=guide.getContext('2d',{willReadFrequently:true})
  ctx.clearRect(0,0,300,300)
  ctx.font='400 246px "Hiragino Sans","Yu Gothic",sans-serif'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  ctx.fillStyle='#e9cecb'
  ctx.fillText(guide.dataset.letter,150,150)
  const key=svg.dataset.page
  const strokes=notebook.pages.get(key)
  if(strokes.length){
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=300
    const pen=canvas.getContext('2d',{willReadFrequently:true})
    pen.lineWidth=8
    pen.lineCap=pen.lineJoin='round'
    for(const d of strokes)pen.stroke(new Path2D(d))
    notebook.scores.set(key,compareWriting(writingMask(ctx),writingMask(pen)))
  }else notebook.scores.delete(key)
  const result=notebook.scores.get(key)
  const label=document.querySelector('.penScore')
  label.classList.toggle('passed',passedWriting(key))
  label.textContent=!result?'Viết đạt ít nhất '+writingThreshold+'% cho từng chữ.':
    result.score+'% · '+(passedWriting(key)?'Đạt':result.coverage<result.precision?'Còn thiếu nét':'Hãy viết sát mẫu hơn')
  document.querySelectorAll('.letters button').forEach((btn,i)=>btn.classList.toggle('checked',passedWriting(step+'-'+i)))
  document.querySelector('.nextCard').disabled=!readyCard(step)
  document.querySelector('.endStudy').disabled=!readyLesson()
}
