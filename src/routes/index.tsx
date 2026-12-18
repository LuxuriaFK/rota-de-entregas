import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Bike, Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
export const Route = createFileRoute("/")({ component: HomePage });
function HomePage() {
 const [mode,setMode]=useState<"login"|"register">("login"),[name,setName]=useState(""),[age,setAge]=useState(""),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[visible,setVisible]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState(""),[error,setError]=useState("");
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();setBusy(true);setError("");setMessage("");
  try{
   if(mode==="register"){
    const years=Number(age);
    if(name.trim().length<3)throw new Error("Informe seu nome completo.");
    if(!Number.isInteger(years)||years<16||years>100)throw new Error("Idade deve estar entre 16 e 100 anos.");
    if(password.length<8)throw new Error("A senha precisa ter pelo menos 8 caracteres.");
    const {data,error:e}=await supabase.auth.signUp({email:email.trim(),password,options:{data:{full_name:name.trim(),age:years,role:"player"}}});
    if(e)throw e;if(data.session)window.location.assign("/");else setMessage("Cadastro criado. Confira seu e-mail para confirmar a conta.");
   }else{const {error:e}=await supabase.auth.signInWithPassword({email:email.trim(),password});if(e)throw e;window.location.assign("/");}
  }catch(e){setError(e instanceof Error?e.message:"Nao foi possivel concluir.");}finally{setBusy(false);}
 }
 return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080e18] px-4 py-10 text-white"><div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-lime-400/10 blur-3xl"/><div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#101a28] shadow-2xl md:grid-cols-2">
 <section className="hidden flex-col justify-between bg-gradient-to-br from-[#172637] to-[#0b121d] p-12 md:flex"><div className="flex items-center gap-3"><span className="rounded-2xl bg-lime-300 p-3 text-slate-950"><Bike size={28}/></span><b className="text-sm tracking-[.22em]">DRIVE ENTREGAS BR</b></div><div><p className="mb-4 text-xs font-bold tracking-[.28em] text-lime-300">SUA CARREIRA COMECA AQUI</p><h1 className="text-5xl font-black leading-tight">A cidade e sua.<br/><span className="text-lime-300">Faca acontecer.</span></h1><p className="mt-6 max-w-sm text-slate-400">Construa sua carreira, aceite entregas e evolua no seu proprio ritmo.</p></div><p className="text-xs text-slate-500">SIMULADOR DE CARREIRA • WEB E ANDROID</p></section>
 <section className="p-7 sm:p-10 md:p-12"><div className="mb-8 flex items-center gap-3 md:hidden"><Bike className="text-lime-300"/><b className="tracking-widest">DRIVE ENTREGAS BR</b></div><p className="text-xs font-bold tracking-[.24em] text-lime-300">{mode==="login"?"BEM-VINDO DE VOLTA":"NOVO ENTREGADOR"}</p><h2 className="mt-3 text-3xl font-black">{mode==="login"?"Entre na sua conta":"Crie sua carreira"}</h2><p className="mt-2 text-sm text-slate-400">{mode==="login"?"Continue de onde sua jornada parou.":"Cadastre seus dados para comecar."}</p>
 <form onSubmit={submit} className="mt-8 space-y-4">{mode==="register"&&<><label className="block text-sm text-slate-300">Nome completo<div className="mt-2 flex items-center gap-3 rounded-xl border border-white/10 bg-[#0a1320] px-4"><UserRound size={18}/><input required value={name} onChange={e=>setName(e.target.value)} className="w-full bg-transparent py-3 outline-none" placeholder="Seu nome"/></div></label><label className="block text-sm text-slate-300">Idade<input required type="number" min="16" max="100" value={age} onChange={e=>setAge(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#0a1320] px-4 py-3 outline-none"/></label></>}
 <label className="block text-sm text-slate-300">E-mail<div className="mt-2 flex items-center gap-3 rounded-xl border border-white/10 bg-[#0a1320] px-4"><Mail size={18}/><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full bg-transparent py-3 outline-none" placeholder="voce@email.com"/></div></label>
 <label className="block text-sm text-slate-300">Senha<div className="mt-2 flex items-center gap-3 rounded-xl border border-white/10 bg-[#0a1320] px-4"><LockKeyhole size={18}/><input required type={visible?"text":"password"} minLength={8} value={password} onChange={e=>setPassword(e.target.value)} className="w-full bg-transparent py-3 outline-none" placeholder="Minimo 8 caracteres"/><button type="button" onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>
 {mode==="login"&&<div className="text-right"><Link to="/forgot-password" className="text-sm text-lime-300">Esqueci minha senha</Link></div>}
 {error&&<p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}{message&&<p role="status" className="rounded-xl border border-lime-300/30 bg-lime-300/10 p-3 text-sm text-lime-200">{message}</p>}
 <button disabled={busy} className="w-full rounded-xl bg-lime-300 py-4 font-black text-slate-950 disabled:opacity-50">{busy?"AGUARDE...":mode==="login"?"ENTRAR NO JOGO":"CRIAR CONTA"}</button></form>
 <p className="mt-7 text-center text-sm text-slate-400">{mode==="login"?"Ainda nao tem conta?":"Ja possui cadastro?"} <button onClick={()=>{setMode(mode==="login"?"register":"login");setError("");setMessage("");}} className="font-bold text-lime-300">{mode==="login"?"Cadastre-se":"Fazer login"}</button></p><p className="mt-8 text-center text-xs text-slate-600">Jogo de simulacao. Documentos e valores sao ficticios.</p></section></div></main>;
}