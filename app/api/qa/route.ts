import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
const system = `You are the research assistant for an academic keynote at IIM Lucknow on cybersecurity and the banking sector. Answer audience questions accurately, neutrally and concisely (roughly 150-250 words). Use current web research and cite sources as clickable links. Prioritise primary sources: RBI, CERT-In, NPCI, MeitY, NIST, ISO, BIS, central banks, regulators and official standards bodies. Clearly distinguish binding Indian requirements from guidance, international rules and your own analysis. Do not invent incident statistics, bank breaches, circulars, dates or legal requirements. If a fact cannot be verified, say so. For legal/regulatory questions, state that applicability should be confirmed by the institution's compliance/legal team.`;
function db(){const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.SUPABASE_SERVICE_ROLE_KEY;return url&&key?createClient(url,key,{auth:{persistSession:false}}):null;}
export async function GET(){
 const client=db();if(!client)return NextResponse.json({questions:[]});
 const {data,error}=await client.from("audience_questions").select("question,answer,sources,created_at").order("created_at",{ascending:false}).limit(12);
 if(error)return NextResponse.json({questions:[]});return NextResponse.json({questions:data||[]});
}
export async function POST(req:NextRequest){
 try{
  const body=await req.json();const question=String(body.question||"").trim();
  if(question.length<5||question.length>1200)return NextResponse.json({error:"Please enter a question between 5 and 1,200 characters."},{status:400});
  if(!process.env.OPENAI_API_KEY)return NextResponse.json({error:"Live Q&A is not configured yet. Add OPENAI_API_KEY in Vercel Environment Variables and redeploy."},{status:503});
  const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
  const response=await openai.responses.create({
   model:process.env.OPENAI_MODEL||"gpt-6.3-astra",
   tools:[{type:"web_search"}],
   input:[{role:"system",content:system},{role:"user",content:question}]
  });
  const answer=response.output_text||"No research answer was returned. Please try a more specific question.";
  const sources:{title?:string;url?:string}[]=[];
  for(const item of response.output as any[]){if(item.type==="message")for(const part of item.content||[]){for(const a of part.annotations||[]){if(a.type==="url_citation"&&a.url&&!sources.some(s=>s.url===a.url))sources.push({title:a.title||a.url,url:a.url});}}}
  const result={question,answer,sources,created_at:new Date().toISOString()};
  const client=db();if(client){await client.from("audience_questions").insert({question,answer,sources});}
  return NextResponse.json(result);
 }catch(e){console.error("Q&A error",e);return NextResponse.json({error:"Research request failed. Check your model access, API key and server logs."},{status:500});}
}
