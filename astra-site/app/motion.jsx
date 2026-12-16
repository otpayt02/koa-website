'use client'
import {useEffect,useRef,useState} from 'react'

export function Contact(){
  const [notice,setNotice]=useState('')
  const [busy,setBusy]=useState(false)
  async function submit(event){
    event.preventDefault()
    setBusy(true)
    try{
      const res=await fetch('/api/contact',{method:'POST',body:new FormData(event.currentTarget)})
      const data=await res.json()
      setNotice(data.message)
    }catch{
      setNotice('This form is not yet connected — your message has not been sent. Please email op@koamerica.org instead.')
    }finally{setBusy(false)}
  }
  return <><h2><a href="mailto:op@koamerica.org">op@koamerica.org</a></h2>
    <form method="post" action="/api/contact" onSubmit={submit}>
      {Object.entries({name:120,email:254,subject:180,message:5000}).map(([key,max])=>
        <label key={key}>{key}{key==='message'?<textarea name={key} required rows="7" maxLength={max}/>:<input type={key==='email'?'email':'text'} required name={key} maxLength={max}/>}</label>)}
      <input hidden name="website" autoComplete="off"/>
      <button disabled={busy}>Send message →</button>
      <p role="status">{notice}</p>
    </form></>
}

export function Motion(){
  useEffect(()=>{
    const hero=document.querySelector('.hero')
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    function update(){
      const p=reduced.matches?0:Math.min(1,Math.max(0,-hero.getBoundingClientRect().top/hero.offsetHeight))
      hero.style.setProperty('--progress',String(p))
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    reduced.addEventListener('change',update)
    return ()=>{window.removeEventListener('scroll',update);reduced.removeEventListener('change',update)}
  },[])
  return null
}

export function Field({scatter=false}){
  const ref=useRef(null)
  useEffect(()=>{
    const canvas=ref.current,ctx=canvas.getContext('2d')
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let w,h,frame,points=[]
    function draw(x=-500,y=-500,amount=0){
      ctx.clearRect(0,0,w,h)
      for(const [a,b,g,alpha] of points){
        const dx=a-x,dy=b-y,d=Math.hypot(dx,dy)||1
        const force=amount*Math.max(0,1-d/160)**2*92
        ctx.globalAlpha=alpha
        ctx.fillText(g,a+force*dx/d,b+force*dy/d)
      }
    }
    function resize(){
      w=canvas.clientWidth;h=canvas.clientHeight
      const scale=Math.min(2,devicePixelRatio)
      canvas.width=w*scale;canvas.height=h*scale
      ctx.scale(scale,scale);ctx.font='11px monospace';ctx.fillStyle='#e8c18a'
      points=[]
      for(let x=0;x<w;x+=12)for(let y=0;y<h;y+=12){
        const wave=Math.sin(x/134+y/84+1.9*Math.sin(x/190))
        const tone=(.5+.5*Math.cos(y/39+wave*3+x/91))**2
        const level=tone*Math.min(1,x/w*1.35)
        if(level>.06)points.push([x,y,'.:∙+×#'[Math.floor(5.99*level)],level*(scatter ? .53 : .37)])
      }
      draw()
    }
    const observer=new ResizeObserver(resize)
    observer.observe(canvas)
    const parent=canvas.parentElement
    function move(e){
      if(reduced.matches)return
      const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top
      cancelAnimationFrame(frame)
      const start=performance.now()
      const ease='cubic-bezier(0.22, 1, 0.36, 1)'
      const timing=new KeyframeEffect(null,[],{duration:900,easing:ease,fill:'both'})
      const animator=new Animation(timing)
      function settle(now){
        animator.currentTime=Math.max(0,now-start)
        const progress=timing.getComputedTiming().progress
        draw(x,y,1-progress)
        if(progress<1)frame=requestAnimationFrame(settle)
      }
      frame=requestAnimationFrame(settle)
    }
    if(scatter)parent.addEventListener('pointermove',move)
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);parent.removeEventListener('pointermove',move)}
  },[scatter])
  return <canvas aria-hidden="true" ref={ref}/>
}
