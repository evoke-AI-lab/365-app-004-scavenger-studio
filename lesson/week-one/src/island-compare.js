// Re-render two actual inputs with the same model as the game. Both clocks
// start together and hold their last frame once the shorter run finishes.
import {$,$$,btn,esc,icon,on,panel} from './dom.js'
import {materials} from './island-levels.js'
import {describeLab} from './island-play.js'

export function observation(level,attempt,result){
 const choice=materials[attempt.id]
 const reason=result.why?.split(/[。，]/)[0]
 if(level.kind==='bridge')return choice+'做橋面，'+(result.ok?'小車能過橋':result.wet?'橋面彎至水面':'橋面下彎，小車未能過橋')
 if(level.kind==='rain')return choice+'接到 '+result.caught+' 滴水'
 if(level.kind==='scale')return choice+'令'+(result.ok?'天秤平衡':result.moment<0?'左邊較低':'右邊較低')
 if(level.flight)return choice+'飛行 '+result.seconds.toFixed(2)+' 秒，'+(result.ok?'擊中目標':reason||'未達目標')
 const metric={car:['前進',result.distance],ball:['前進',result.distance],bounce:['彈起',result.height],
  lift:['升高',result.height],float:['吃水',result.depth],sail:['前進',result.distance]}[level.kind]
 return choice+(metric?'，'+metric[0]+' '+Math.round(metric[1])+' 格':'')+'，'+(result.ok?'到達目標':reason||'未達目標')
}
function drawFrame(el,play){
 const nodes=new Map()
 function attr(selector,key,value){
   if(!nodes.has(selector))nodes.set(selector,el.querySelectorAll(selector))
   for(const node of nodes.get(selector))node.setAttribute(key,value)
 }
 return time=>play.draw(Math.min(time,play.duration),(s,value)=>attr(s,'transform',value),attr)
}
const opt=(v,i)=>'第 '+(i+1)+' 次 · '+materials[v.id]
export function compareRuns(level,notes){
 if(!notes.length)return
 const n=notes.length
 let choice=n===1?[0]:[n-2,n-1],raf=0,renderers=[],max=0
 let evidence=''
 const title=level.name+'　·　'+(n===1?'回看試驗':'並排重播')
 const dialog=panel(title,
    `<p class="mReviewAsk">${n===1?'這次發生了甚麼？換一項條件，再來比較。':'兩次試驗有何不同？拖動時間軸，找出關鍵一刻。'}</p>
    <div class="mPairRuns"></div>
    <div class="mRunTime">${btn('mRepeatPair','重播','Play','pale')}<input type="range" min="0" max="1" step=".01" aria-label="兩次試驗的播放時間"><output></output></div>
    <p class="mReviewHint">${icon('Lightbulb')}<span>${n===6?'保留最近六次。':''}${level.flight?'比較發射方向和飛行路線。':level.kind==='bridge'?'留意橋面中間下彎的程度。':'兩次使用同一個模型，格數表示畫面中的相對距離。'}</span></p>`,
    'mCompareRuns',
    btn('mBackToGame','返回遊戲','ArrowLeft','ghost')+(document.querySelector('dd365-desk')?btn('mUseEvidence','放入我的回答','NotebookPen','fill'):''),
    ()=>cancelAnimationFrame(raf))
 const holder=$('.mPairRuns',dialog),scrub=$('input',dialog),timer=$('output',dialog),toggle=$('[data-w=mRepeatPair]',dialog)
 function show(time){
   for(const draw of renderers)draw(time)
   scrub.value=time
   timer.value=Number(time).toFixed(1)+' 秒'
 }
 function pause(){
   cancelAnimationFrame(raf)
   raf=0
   $('span',toggle).textContent='重播'
   toggle.setAttribute('aria-label','重播')
   toggle.querySelector('.wicon').outerHTML=icon('Play')
 }
 function refresh(){
   pause()
   const rows=choice.map(i=>notes[i])
   const runs=rows.map(row=>describeLab(level,level.sites,{...row,misses:0,win:false},true))
   const messages=rows.map((v,i)=>observation(level,v,runs[i].result))
   evidence=messages.map((x,i)=>'第 '+(choice[i]+1)+' 次，'+x+'。').join('')
   holder.dataset.sides=String(choice.length)
   holder.innerHTML=runs.map((lab,i)=>`<section>
   <div class="mRunHead"><b>${i===0?'甲':'乙'}</b><select aria-label="${i?'乙':'甲'}組試驗" ${n===1?'disabled':''}>${notes.map((v,j)=>'<option value="'+j+'" '+(choice[i]===j?'selected':'')+'>'+esc(opt(v,j))+'</option>').join('')}</select></div>
   ${lab.scene}<p><b class="mRunVerdict" data-ok="${lab.result.ok}">${lab.result.ok?'成功':'再試'}</b>${esc(messages[i])}</p></section>`).join('')
   const plays=runs.map(l=>l.play())
   renderers=$$('.mBuild',holder).map((scene,i)=>{
     // This is a view of an earlier attempt, not an interactive launcher.
     scene.disabled=true
     scene.setAttribute('aria-label',messages[i])
     scene.dataset.phase='test'
     return drawFrame(scene,plays[i])
   })
   max=Math.max(...plays.map(p=>p.duration))
   scrub.max=max
   show(max)
   $$('select',holder).forEach((pick,i)=>pick.onchange=()=>{
     if(choice[1-i]===Number(pick.value))choice[1-i]=choice[i]
     choice[i]=Number(pick.value)
     refresh()
     $$('select',holder)[i].focus({preventScroll:true})
   })
 }
 scrub.oninput=()=>{pause();show(+scrub.value)}
 on({
   mBackToGame:()=>dialog.close(),
   mRepeatPair:()=>{
     if(raf)return pause()
     const initial=+scrub.value>=max-.015?0:+scrub.value
     const start=performance.now()
     $('span',toggle).textContent='暫停'
     toggle.querySelector('.wicon').outerHTML=icon('Pause')
     toggle.setAttribute('aria-label','暫停')
     const advance=now=>{
       if(!dialog.open)return
       const value=Math.min(max,initial+Math.max(0,now-start)/1000)
       show(value)
       if(value<max)raf=requestAnimationFrame(advance)
       else pause()
     }
     raf=requestAnimationFrame(advance)
   },
   mUseEvidence:()=>{
     dialog.close()
     window.dispatchEvent(new CustomEvent('dd365:add-evidence',{detail:{code:level.code,text:evidence}}))
   }
 },dialog)
 refresh()
}
