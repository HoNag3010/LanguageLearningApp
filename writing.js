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
        <p class="aiNote">AI chấm hình dáng chữ, tự căn vị trí và kích thước.</p>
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

function writingThreshold(){
  return notebook.guide ? 80 : 50
}
function passedWriting(key){
  const result=notebook.scores.get(key)
  return !!result && result.score >= (key.startsWith(step+'-') ? writingThreshold() : result.threshold ?? writingThreshold())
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
// Crop to the ink bounds. Retain aspect ratio separately from grid density.
function glyphFeatures(mask){
  let left=300,top=300,right=-1,bottom=-1,count=0
  for(let i=0;i<mask.length;i++){
    if(!mask[i])continue
    const x=i%300,y=Math.floor(i/300)
    left=Math.min(left,x)
    top=Math.min(top,y)
    right=Math.max(right,x)
    bottom=Math.max(bottom,y)
    count++
  }
  if(!count)return null
  const w=right-left+1,h=bottom-top+1
  const grids=[4,8,16].map(n=>{
    const cells=new Float64Array(n*n)
    for(let y=0;y<h;y++){
      for(let x=0;x<w;x++){
        if(!mask[(top+y)*300+left+x])continue
        // Split a pixel's area across cells when it crosses a grid line.
        const x0=x*n/w,x1=(x+1)*n/w,y0=y*n/h,y1=(y+1)*n/h
        for(let j=Math.floor(y0);j<y1;j++){
          for(let i=Math.floor(x0);i<x1;i++){
            cells[j*n+i]+=(Math.min(i+1,x1)-Math.max(i,x0))*
              (Math.min(j+1,y1)-Math.max(j,y0))
          }
        }
      }
    }
    const length=Math.hypot(...cells)
    return cells.map(v=>v/length)
  })
  const points=[]
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    if(mask[(top+y)*300+left+x])points.push(Math.round(63*y/h)*64+Math.round(63*x/w))
  }
  return {points:[...new Set(points)],grids,aspect:w/(w+h),size:Math.max(w,h),density:count/(w*h)}
}
// Symmetric nearest-stroke similarity tolerates local handwriting variations.
function strokeFit(source,target){
  let sum=0
  for(const p of source.points){
    let best=100
    for(const q of target.points){
      const dx=(p%64)-(q%64),dy=(p>>6)-(q>>6)
      best=Math.min(best,dx*dx+dy*dy)
      if(!best)break
    }
    sum+=Math.max(0,1-best/30)
  }
  return sum/source.points.length
}
function compareWriting(model,ink){
  const a=glyphFeatures(model),b=glyphFeatures(ink)
  if(!a||!b||b.size<32)return {score:0,hint:'Viết chữ lớn hơn một chút'}
  if(Math.abs(a.aspect-b.aspect)>.32 || b.density>.7 && a.density<.5)return {score:0,hint:'Hãy tách rõ các nét'}
  const features=[1,1-Math.abs(a.aspect-b.aspect)]
  a.grids.forEach((grid,i)=>{
    features.push(grid.reduce((sum,x,j)=>sum+x*b.grids[i][j],0))
  })
  const logit=features.reduce((sum,x,i)=>sum+x*writingWeights[i],0)
  const fit=Math.min(strokeFit(a,b),strokeFit(b,a))-Math.abs(a.aspect-b.aspect)
  const score=Math.floor(100*Math.max(Math.max(0,fit)**1.12,1/(1+Math.exp(-logit))))
  return {score:features.every(x=>x>.999999)?100:score,hint:'Kiểm tra lại hình dáng và các nét'}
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
  for(const [id,entry] of notebook.scores){
    if(id.startsWith(step+'-'))entry.threshold=writingThreshold()
  }
  const result=notebook.scores.get(key)
  const label=document.querySelector('.penScore')
  label.classList.toggle('passed',passedWriting(key))
  label.textContent=!result?'Viết đạt ít nhất '+writingThreshold()+'% cho từng chữ.':
    result.score+'% · Cần '+writingThreshold()+'% · '+(passedWriting(key)?'Đạt':result.hint)
  document.querySelectorAll('.letters button').forEach((btn,i)=>btn.classList.toggle('checked',passedWriting(step+'-'+i)))
  document.querySelector('.nextCard').disabled=!readyCard(step)
  document.querySelector('.endStudy').disabled=!readyLesson()
}
