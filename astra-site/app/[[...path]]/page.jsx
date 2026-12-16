import {notFound} from 'next/navigation'
import {Field,Contact,Motion} from '../motion'

const pages={
  home:['Home','Community photograph'],
  about:['About','Organization profile'],
  programs:['Programs','Program descriptions','Dictionary contribution'],
  advocacy:['Advocacy','Advocacy overview','Solidarity statement'],
  stories:['Stories / Community','Community stories'],
  upcoming:['Upcoming','Upcoming events'],
  contact:['Contact']
}
const reservedLabels=['Impact']
const href=k=>k==='home'?'/':'/'+k
const name='Karen Organization of America'
const seal='/seal.png'
export default async function Page({params}){
  const {path=[]}=await params
  const key=path[0]||'home'
  if(path.length>1||!Object.hasOwn(pages,key)||path[0]==='home')notFound()
  const [title,...slots]=pages[key]
  const home=key==='home'
  const next=Object.keys(pages)[(Object.keys(pages).indexOf(key)+1)%7]
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header>
      <a href="/" className="brand"><img src={seal} alt="" width="58" height="58"/>Karen Organization<br/>of America</a>
      <nav>{Object.entries(pages).map(([id,[label]])=><a key={id} href={href(id)} aria-current={key===id?'page':undefined}>{label}</a>)}</nav>
    </header>
    <main id="main">
      <section className="hero">
        <Field/>
        <div className="lead">
          <small>KOA &nbsp; / &nbsp; 0{Object.keys(pages).indexOf(key)+1}</small>
          <h1>{home?<>Karen<br/>Organization<br/><em>of America</em></>:title}</h1>
          <a className="down" href="#content">{home?'Explore':title} &nbsp; ↓</a>
        </div>
        <img className="stamp" src={seal} alt="" />
      </section>
      <section id="content">
        <small>{title}</small>
        {slots.map(slot=><article key={slot}>
          {['Dictionary contribution','Solidarity statement'].includes(slot)?
          <button disabled>{slot} {slot==='Solidarity statement'?'link':''}</button>:<h2>{slot}</h2>}
          <span>{'<Unconfirmed>'}</span>
        </article>)}
        {key==='contact'&&<Contact/>}
        {home&&<div className="index">{Object.entries(pages).slice(1).map(([id,[label]],i)=>
          <a href={href(id)} key={id}><small>0{i+2}</small>{label}<b>↗</b></a>)}</div>}
        {!home&&<a className="down" href={href(next)}>{pages[next][0]} →</a>}
      </section>
    </main>
    <footer><Field scatter/><div><img src={seal} width="86" height="86" alt=""/><h2>{name}</h2>
    <a href="mailto:op@koamerica.org">op@koamerica.org</a></div><a href="#main">Back to top ↑</a></footer>
    <Motion/>
  </>
}
