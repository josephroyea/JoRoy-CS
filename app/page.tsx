"use client";
import { useEffect, useMemo, useState } from "react";
import { slides } from "@/lib/slides";

type QA = { question:string; answer:string; sources?:{title?:string;url?:string}[]; created_at?:string };
export default function Home() {
 const [index,setIndex] = useState(0);
 const [qaMode,setQaMode] = useState(false);
 const [question,setQuestion] = useState("");
 const [answer,setAnswer] = useState<QA|null>(null);
 const [busy,setBusy] = useState(false);
 const [history,setHistory] = useState<QA[]>([]);
 const [error,setError] = useState("");
 const slide = slides[index];
 const progress = useMemo(()=>((index+1)/slides.length)*100,[index]);
 const go = (n:number)=>{setIndex(Math.max(0,Math.min(slides.length-1,n)));setQaMode(false)};
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==="ArrowRight")go(index+1);if(e.key==="ArrowLeft")go(index-1);if(e.key.toLowerCase()==="q")setQaMode(true);if(e.key==="Escape")setQaMode(false);};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[index]);
 useEffect(()=>{fetch("/api/qa").then(r=>r.ok?r.json():null).then(d=>{if(d?.questions)setHistory(d.questions)}).catch(()=>{});},[]);
 async function ask(e:React.FormEvent){e.preventDefault();if(!question.trim())return;setBusy(true);setError("");setAnswer(null);try{const r=await fetch("/api/qa",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Unable to answer this question.");setAnswer(d);setHistory(h=>[d,...h].slice(0,12));}catch(err){setError(err instanceof Error?err.message:"Something went wrong.");}finally{setBusy(false)}}
 return <main className="shell">
  <aside className="rail"><div className="brand"><span className="brand-mark">JR</span><span>JoRoy<span className="accent">-CS</span></span></div><div className="rail-label">KEYNOTE INDEX</div><nav>{slides.map((s,i)=><button key={s.title} onClick={()=>go(i)} className={`nav-item ${index===i&&!qaMode?"active":""}`} title={s.title}><span>{String(i+1).padStart(2,"0")}</span><small>{s.section}</small></button>)}</nav><button className={`qa-nav ${qaMode?"active":""}`} onClick={()=>setQaMode(true)}>＋ <span>Audience Q&A</span></button><div className="rail-bottom">15 SLIDES<br/>IIM LUCKNOW</div></aside>
  <section className="stage">
   <header className="topbar"><div><span className="eyebrow">KEYNOTE PRESENTATION</span><span className="top-title">Cyber Security & the Banking Sector</span></div><div className="top-actions"><span className="live-dot"/> <span>DEC 2026</span><button onClick={()=>document.documentElement.requestFullscreen?.()} className="fullscreen">⛶ Fullscreen</button></div></header>
   {qaMode ? <section className="slide qa-slide"><div className="kicker">LIVE AUDIENCE DISCUSSION</div><h1>Questions &<br/><em>answers.</em></h1><p className="intro">Ask a question about banking cyber security, RBI expectations, AI risk, operational resilience or the global threat landscape. Answers are researched on the web and include source links.</p><form className="ask-form" onSubmit={ask}><textarea value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Type your question for the keynote speaker…" rows={3}/><button disabled={busy||!question.trim()}>{busy?"Researching sources…":"Research answer ↗"}</button></form>{error&&<div className="error">{error}</div>}{answer&&<article className="answer-card"><div className="kicker">RESEARCHED RESPONSE</div><h2>{answer.question}</h2><p className="answer-text">{answer.answer}</p>{answer.sources?.length? <div className="sources"><b>Sources</b>{answer.sources.map((s,i)=><a key={i} href={s.url} target="_blank" rel="noreferrer">{s.title||s.url}</a>)}</div>:null}</article>}<div className="history"><div className="kicker">RECENT AUDIENCE QUESTIONS</div>{history.slice(0,6).map((h,i)=><button key={i} onClick={()=>{setQuestion(h.question);setAnswer(h)}}>{h.question}</button>)}</div><button className="back-link" onClick={()=>setQaMode(false)}>← Return to keynote</button></section>
   : <article className={`slide ${index===0?"cover":""}`} key={slide.title}><div className="slide-meta"><span className="kicker">{slide.section}</span><span className="counter">{String(index+1).padStart(2,"0")} <i>/ 15</i></span></div><div className="slide-content"><h1>{slide.title}</h1>{slide.subtitle&&<h2 className="subtitle">{slide.subtitle}</h2>}{slide.lead&&<p className="lead">{slide.lead}</p>}
    {slide.bullets&&<ul className="bullet-list">{slide.bullets.map(x=><li key={x}>{x}</li>)}</ul>}
    {slide.cards&&<div className={`cards ${slide.cards.length>5?"dense":""}`}>{slide.cards.map((c,i)=><div className="info-card" key={c.title}><span className="card-num">{String(i+1).padStart(2,"0")}</span><h3>{c.title}</h3><p>{c.body}</p></div>)}</div>}
    {slide.columns&&<div className="columns">{slide.columns.map(c=><div className="column" key={c.title}><h3>{c.title}</h3><ul>{c.items.map(x=><li key={x}>{x}</li>)}</ul></div>)}</div>}
    {slide.rows&&<div className="rows">{slide.rows.map(r=><div className="data-row" key={r.label}><b>{r.label}</b><span>{r.value}</span></div>)}</div>}
    {slide.takeaway&&<div className="takeaway"><span>KEY INSIGHT</span>{slide.takeaway}</div>}
    {slide.source&&<div className="slide-sources">REFERENCE BASE: {slide.source.map((s,i)=><span key={s}>{i>0?" · ":""}{s}</span>)}</div>}
   </div><div className="slide-footer"><span>JoRoy-CS · Cyber Security & Banking</span><span>PROFESSIONAL KEYNOTE</span></div></article>}
   <footer className="controls"><button onClick={()=>qaMode?setQaMode(false):go(index-1)} disabled={!qaMode&&index===0}>← Previous</button><div className="progress"><div style={{width:`${progress}%`}}/></div><span className="page-count">{qaMode?"Q&A":`${index+1} / 15`}</span><button onClick={()=>qaMode?go(0):index===slides.length-1?setQaMode(true):go(index+1)}>{qaMode?"Start keynote":index===slides.length-1?"Audience Q&A":"Next slide →"}</button></footer>
  </section><div className="watermark">ai.josephroy</div>
 </main>
}
