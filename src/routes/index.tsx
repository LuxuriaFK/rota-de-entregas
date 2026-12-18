import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Bike, Eye, EyeOff, LockKeyhole, Mail, UserRound, Home, Package, MapPin, Wallet, User, LogOut, Navigation, CheckCircle2, Clock3, Fuel, Wrench } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/")({ component: HomePage });
const offers = [
 { pickup:"Pizzaria Central",dropoff:"Av. Cinquentenario, 120",km:"3,8 km",reward:"R$ 18,50",time:"18 min",mood:"Cliente tranquilo" },
 { pickup:"Mercado Bom Preco",dropoff:"Rua Rui Barbosa, 45",km:"5,2 km",reward:"R$ 24,90",time:"25 min",mood:"Cliente apressado" },
 { pickup:"Farmacia Vida",dropoff:"Conceicao, Itabuna",km:"2,4 km",reward:"R$ 14,75",time:"14 min",mood:"Cliente cordial" },
];
const money=(value:number|string=0)=>Number(value||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const tabs=[["home","Inicio",Home],["deliveries","Entregas",Package],["map","Mapa",MapPin],["garage","Garagem",Bike],["wallet","Carteira",Wallet],["profile","Perfil",User]] as const;

function HomePage(){
 const [mode,setMode]=useState<"login"|"register">("login");
 const [name,setName]=useState(""),[age,setAge]=useState(""),[email,setEmail]=useState(""),[password,setPassword]=useState("");
 const [visible,setVisible]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState(""),[error,setError]=useState("");
 const [session,setSession]=useState<any>(null),[loading,setLoading]=useState(true),[tab,setTab]=useState("home");
 const [profile,setProfile]=useState<any>(null),[wallet,setWallet]=useState<any>(null),[bike,setBike]=useState<any>(null),[deliveries,setDeliveries]=useState<any[]>([]),[ledger,setLedger]=useState<any[]>([]);
 const [gps,setGps]=useState<{lat:number;lng:number}|null>(null),[gpsError,setGpsError]=useState("");

 useEffect(()=>{
  let active=true;
  void supabase.auth.getSession().then(({data})=>{if(active){setSession(data.session);setLoading(false);}});
  const {data:listener}=supabase.auth.onAuthStateChange((_event,next)=>{if(active)setSession(next);});
  return()=>{active=false;listener.subscription.unsubscribe();};
 },[]);

 useEffect(()=>{
  if(!session?.user?.id)return;
  let active=true;
  const load=async()=>{
   setLoading(true);
   const uid=session.user.id;
   const [p,w,b,d,l]=await Promise.all([
    (supabase as any).from("drive_profiles").select("*").eq("user_id",uid).maybeSingle(),
    (supabase as any).from("drive_wallets").select("*").eq("user_id",uid).maybeSingle(),
    (supabase as any).from("drive_motorcycles").select("*").eq("user_id",uid).order("purchased_at",{ascending:true}).limit(1).maybeSingle(),
    (supabase as any).from("drive_deliveries").select("*").eq("user_id",uid).order("created_at",{ascending:false}).limit(30),
    (supabase as any).from("drive_ledger").select("*").eq("user_id",uid).order("created_at",{ascending:false}).limit(30),
   ]);
   if(!active)return;
   setProfile(p.data);setWallet(w.data);setBike(b.data);setDeliveries(d.data||[]);setLedger(l.data||[]);
   if(!b.data){
    const created=await (supabase as any).from("drive_motorcycles").insert({user_id:uid,brand:"Shineray",model:"Worker 125 (usada)",year:2019,color:"Preta",fuel:100,mileage:18400,condition:68}).select().single();
    if(active&&created.data)setBike(created.data);
   }
   setLoading(false);
  };
  void load();
  return()=>{active=false;};
 },[session?.user?.id]);

 async function submitAuth(event:FormEvent<HTMLFormElement>){
  event.preventDefault();setBusy(true);setError("");setMessage("");
  try{
   if(mode==="register"){
    const years=Number(age);
    if(name.trim().length<3)throw new Error("Informe seu nome completo.");
    if(!Number.isInteger(years)||years<16||years>100)throw new Error("Idade deve estar entre 16 e 100 anos.");
    if(password.length<8)throw new Error("A senha precisa ter pelo menos 8 caracteres.");
    const {data,error:e}=await supabase.auth.signUp({email:email.trim(),password,options:{data:{full_name:name.trim(),age:years,role:"player"}}});
    if(e)throw e;
    if(data.session)setSession(data.session);else setMessage("Cadastro criado. Confirme seu e-mail para entrar.");
   }else{
    const {data,error:e}=await supabase.auth.signInWithPassword({email:email.trim(),password});if(e)throw e;setSession(data.session);
   }
  }catch(e){setError(e instanceof Error?e.message:"Nao foi possivel concluir.");}finally{setBusy(false);}
 }
 async function signInWithGoogle(){
  setBusy(true);setError("");setMessage("");
  try{
   const {error:e}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:window.location.origin}});
   if(e)throw e;
  }catch(e){setError(e instanceof Error?e.message:"Nao foi possivel entrar com Google.");setBusy(false);}
 }
 async function refresh(){
  if(!session?.user?.id)return;const uid=session.user.id;
  const [w,b,d,l]=await Promise.all([
   (supabase as any).from("drive_wallets").select("*").eq("user_id",uid).maybeSingle(),
   (supabase as any).from("drive_motorcycles").select("*").eq("user_id",uid).order("purchased_at",{ascending:true}).limit(1).maybeSingle(),
   (supabase as any).from("drive_deliveries").select("*").eq("user_id",uid).order("created_at",{ascending:false}).limit(30),
   (supabase as any).from("drive_ledger").select("*").eq("user_id",uid).order("created_at",{ascending:false}).limit(30),
  ]);setWallet(w.data);setBike(b.data);setDeliveries(d.data||[]);setLedger(l.data||[]);
 }
 async function acceptOffer(index:number){
  setBusy(true);setError("");try{const {error:e}=await (supabase as any).rpc("drive_accept_offer",{p_offer:index});if(e)throw e;await refresh();setTab("deliveries");}
  catch(e){setError(e instanceof Error?e.message:"Nao foi possivel aceitar a entrega.");}finally{setBusy(false);}
 }
 async function advanceDelivery(id:string,action:"pickup"|"complete"){
  setBusy(true);setError("");try{const {error:e}=await (supabase as any).rpc(action==="pickup"?"drive_mark_picked_up":"drive_complete_delivery",action==="pickup"?{p_delivery:id}:{p_delivery:id});if(e)throw e;await refresh();}
  catch(e){setError(e instanceof Error?e.message:"Nao foi possivel atualizar a entrega.");}finally{setBusy(false);}
 }
 async function logout(){await supabase.auth.signOut();setSession(null);setProfile(null);setWallet(null);setBike(null);}
 function locate(){setGpsError("");if(!navigator.geolocation){setGpsError("GPS nao disponivel neste navegador.");return;}navigator.geolocation.getCurrentPosition(pos=>setGps({lat:pos.coords.latitude,lng:pos.coords.longitude}),()=>setGpsError("Permita o acesso a localizacao ou use o mapa manual."),{enableHighAccuracy:true,timeout:12000});}

 if(loading)return <main className="flex min-h-screen items-center justify-center bg-[#080e18] text-lime-300">Carregando DRIVE ENTREGAS BR...</main>;
 if(!session)return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080e18] px-4 py-10 text-white"><div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-lime-400/10 blur-3xl"/><div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#101a28] shadow-2xl md:grid-cols-2">
  <section className="hidden flex-col justify-between bg-gradient-to-br from-[#172637] to-[#0b121d] p-12 md:flex"><div className="flex items-center gap-3"><span className="rounded-2xl bg-lime-300 p-3 text-slate-950"><Bike size={28}/></span><b className="text-sm tracking-[.22em]">DRIVE ENTREGAS BR</b></div><div><p className="mb-4 text-xs font-bold tracking-[.28em] text-lime-300">SUA CARREIRA COMECA AQUI</p><h1 className="text-5xl font-black leading-tight">A cidade e sua.<br/><span className="text-lime-300">Faca acontecer.</span></h1><p className="mt-6 max-w-sm text-slate-400">Construa sua carreira, aceite entregas e evolua no seu proprio ritmo.</p></div><p className="text-xs text-slate-500">SIMULADOR DE CARREIRA • WEB E ANDROID</p></section>
  <section className="p-7 sm:p-10 md:p-12"><div className="mb-8 flex items-center gap-3 md:hidden"><Bike className="text-lime-300"/><b className="tracking-widest">DRIVE ENTREGAS BR</b></div><p className="text-xs font-bold tracking-[.24em] text-lime-300">{mode==="login"?"BEM-VINDO DE VOLTA":"NOVO ENTREGADOR"}</p><h2 className="mt-3 text-3xl font-black">{mode==="login"?"Entre na sua conta":"Crie sua carreira"}</h2><p className="mt-2 text-sm text-slate-400">Sua jornada de entregador comeca aqui.</p><form onSubmit={submitAuth} className="mt-8 space-y-4">
  {mode==="register"&&<><label className="block text-sm text-slate-300">Nome completo<div className="mt-2 flex items-center gap-3 rounded-xl border border-white/10 bg-[#0a1320] px-4"><UserRound size={18}/><input required value={name} onChange={e=>setName(e.target.value)} className="w-full bg-transparent py-3 outline-none" placeholder="Seu nome"/></div></label><label className="block text-sm text-slate-300">Idade<input required type="number" min="16" max="100" value={age} onChange={e=>setAge(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#0a1320] px-4 py-3 outline-none"/></label></>}
  <label className="block text-sm text-slate-300">E-mail<div className="mt-2 flex items-center gap-3 rounded-xl border border-white/10 bg-[#0a1320] px-4"><Mail size={18}/><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full bg-transparent py-3 outline-none" placeholder="voce@email.com"/></div></label>
  <label className="block text-sm text-slate-300">Senha<div className="mt-2 flex items-center gap-3 rounded-xl border border-white/10 bg-[#0a1320] px-4"><LockKeyhole size={18}/><input required type={visible?"text":"password"} minLength={8} value={password} onChange={e=>setPassword(e.target.value)} className="w-full bg-transparent py-3 outline-none" placeholder="Minimo 8 caracteres"/><button type="button" onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>
  {mode==="login"&&<div className="text-right"><Link to="/forgot-password" className="text-sm text-lime-300">Esqueci minha senha</Link></div>}{error&&<p role="alert" className="rounded-xl bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}{message&&<p role="status" className="rounded-xl bg-lime-300/10 p-3 text-sm text-lime-200">{message}</p>}<button disabled={busy} className="w-full rounded-xl bg-lime-300 py-4 font-black text-slate-950 disabled:opacity-50">{busy?"AGUARDE...":mode==="login"?"ENTRAR NO JOGO":"CRIAR CONTA"}</button></form><div className="my-5 flex items-center gap-3 text-xs text-slate-500"><span className="h-px flex-1 bg-white/10"/><span>OU CONTINUE COM</span><span className="h-px flex-1 bg-white/10"/></div><button type="button" onClick={signInWithGoogle} disabled={busy} className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white py-3.5 font-semibold text-slate-900 transition hover:bg-slate-100 disabled:opacity-50"><svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.9c-.58 2.96-2.25 5.48-4.73 7.18l7.66 5.95c4.47-4.13 7.15-10.2 7.15-17.6Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.56 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.85l-7.66-5.95c-2.13 1.43-4.85 2.28-8.24 2.28-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>Continuar com Google</button><p className="mt-7 text-center text-sm text-slate-400">{mode==="login"?"Ainda nao tem conta?":"Ja possui cadastro?"} <button onClick={()=>{setMode(mode==="login"?"register":"login");setError("");setMessage("");}} className="font-bold text-lime-300">{mode==="login"?"Cadastre-se":"Fazer login"}</button></p><p className="mt-8 text-center text-xs text-slate-600">Jogo de simulacao. Documentos e valores sao ficticios.</p></section></div></main>;

 const completed=deliveries.filter(d=>d.status==="completed");
 const earnings=ledger.filter(x=>x.kind==="earning").reduce((sum,x)=>sum+Number(x.amount||0),0);
 const active=deliveries.find(d=>["accepted","picked_up"].includes(d.status));
 const title=tabs.find(x=>x[0]===tab)?.[1]||"Inicio";
 const mapDestination=active?.dropoff||offers[0].dropoff;
 return <main className="min-h-screen bg-[#080e18] pb-24 text-white"><header className="sticky top-0 z-20 border-b border-white/10 bg-[#0b1421]/95 backdrop-blur"><div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4"><div className="flex items-center gap-3"><span className="rounded-xl bg-lime-300 p-2 text-slate-950"><Bike size={22}/></span><div><b className="block text-sm tracking-widest">DRIVE ENTREGAS BR</b><span className="text-xs text-slate-500">Painel do entregador</span></div></div><button onClick={logout} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white"><LogOut size={17}/> Sair</button></div></header>
 <div className="mx-auto max-w-6xl px-4 py-6"><div className="mb-6"><p className="text-xs font-bold tracking-[.2em] text-lime-300">CENTRAL DO ENTREGADOR</p><h1 className="mt-1 text-2xl font-black">{title}</h1><p className="text-sm text-slate-400">Ola, {profile?.full_name||session.user.user_metadata?.full_name||"entregador"}!</p></div>
 {error&&<p role="alert" className="mb-5 rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}
 {tab==="home"&&<><div className="grid gap-3 sm:grid-cols-3"><Stat label="Saldo da carteira" value={money(wallet?.balance)} icon={Wallet}/><Stat label="Entregas concluidas" value={String(completed.length)} icon={Package}/><Stat label="Ganhos registrados" value={money(earnings)} icon={CheckCircle2}/></div><div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_.8fr]"><section className="rounded-2xl border border-white/10 bg-[#101a28] p-5"><div className="flex items-center justify-between"><h2 className="font-bold">Ofertas disponiveis</h2><span className="rounded-full bg-lime-300/10 px-3 py-1 text-xs text-lime-300">Modo simulacao</span></div><div className="mt-4 space-y-3">{offers.map((o,i)=><Offer key={i} offer={o} onAccept={()=>acceptOffer(i)} disabled={busy||!!active}/>)}</div></section><section className="rounded-2xl border border-white/10 bg-[#101a28] p-5"><h2 className="font-bold">Sua motocicleta</h2>{bike?<><div className="my-5 flex items-center gap-4"><div className="rounded-2xl bg-white/5 p-4 text-lime-300"><Bike size={36}/></div><div><b>{bike.brand} {bike.model}</b><p className="text-sm text-slate-400">Ano {bike.year} • {bike.color}</p></div></div><Meter label="Combustivel" value={Number(bike.fuel)} icon={Fuel}/><Meter label="Conservacao" value={Number(bike.condition)} icon={Wrench}/></>:<p className="mt-4 text-sm text-slate-400">Nenhuma moto cadastrada.</p>}<button onClick={()=>setTab("garage")} className="mt-5 w-full rounded-xl border border-white/10 py-3 text-sm font-semibold">Abrir garagem</button></section></div></>}
 {tab==="deliveries"&&<section className="rounded-2xl border border-white/10 bg-[#101a28] p-5"><h2 className="font-bold">Minhas entregas</h2>{deliveries.length===0?<p className="py-8 text-center text-sm text-slate-400">Voce ainda nao aceitou entregas. Volte ao Inicio para escolher uma oferta.</p>:<div className="mt-4 space-y-3">{deliveries.map(d=><div key={d.id} className="rounded-xl border border-white/10 bg-[#0a1320] p-4"><div className="flex flex-wrap items-center justify-between gap-2"><b>{d.pickup} → {d.dropoff}</b><b className="text-lime-300">{money(d.reward)}</b></div><p className="mt-1 text-xs text-slate-500">{Number(d.distance_km).toLocaleString("pt-BR")} km • {new Date(d.created_at).toLocaleString("pt-BR")}</p><p className="mt-3 text-sm text-slate-300">Status: {d.status==="accepted"?"Aceita":d.status==="picked_up"?"Pedido coletado":d.status==="completed"?"Concluida":"Cancelada"}</p>{d.status==="accepted"&&<button disabled={busy} onClick={()=>advanceDelivery(d.id,"pickup")} className="mt-3 rounded-lg bg-lime-300 px-4 py-2 text-sm font-bold text-slate-950">Confirmar coleta</button>}{d.status==="picked_up"&&<button disabled={busy} onClick={()=>advanceDelivery(d.id,"complete")} className="mt-3 rounded-lg bg-lime-300 px-4 py-2 text-sm font-bold text-slate-950">Finalizar entrega</button>}</div>)}</div>}</section>}
 {tab==="map"&&<section className="rounded-2xl border border-white/10 bg-[#101a28] p-5"><h2 className="font-bold">Mapa e navegacao</h2><p className="mt-2 text-sm text-slate-400">Localizacao usada somente nesta tela. As rotas e enderecos das ofertas sao simulados.</p><button onClick={locate} className="mt-4 flex items-center gap-2 rounded-xl bg-lime-300 px-4 py-3 font-bold text-slate-950"><Navigation size={18}/> Usar minha localizacao</button>{gps&&<p className="mt-3 text-sm text-lime-300">GPS: {gps.lat.toFixed(5)}, {gps.lng.toFixed(5)}</p>}{gpsError&&<p className="mt-3 text-sm text-amber-300">{gpsError}</p>}<div className="mt-5 rounded-xl border border-white/10 bg-[#0a1320] p-4"><p className="text-xs text-slate-500">DESTINO DA ENTREGA ATIVA</p><b className="mt-1 block">{mapDestination}</b><a className="mt-4 inline-flex rounded-lg border border-lime-300/40 px-4 py-2 text-sm font-bold text-lime-300" target="_blank" rel="noreferrer" href={"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(mapDestination)}>Abrir rota no Google Maps</a></div></section>}
 {tab==="garage"&&<section className="rounded-2xl border border-white/10 bg-[#101a28] p-5"><h2 className="font-bold">Garagem</h2>{bike?<div className="mt-4 rounded-xl border border-white/10 bg-[#0a1320] p-5"><Bike size={44} className="text-lime-300"/><h3 className="mt-4 text-xl font-bold">{bike.brand} {bike.model}</h3><p className="text-sm text-slate-400">{bike.year} • {bike.color} • Placa de jogo nao emitida</p><div className="mt-5 grid gap-3 sm:grid-cols-2"><Meter label="Combustivel" value={Number(bike.fuel)} icon={Fuel}/><Meter label="Conservacao" value={Number(bike.condition)} icon={Wrench}/></div><p className="mt-4 text-xs text-slate-500">Motocicleta inicial ficticia. Compra, manutencao e abastecimento avancados serao liberados na proxima etapa.</p></div>:<p className="mt-4 text-slate-400">Carregando garagem...</p>}</section>}
 {tab==="wallet"&&<section className="rounded-2xl border border-white/10 bg-[#101a28] p-5"><h2 className="font-bold">Carteira do jogo</h2><p className="mt-3 text-3xl font-black text-lime-300">{money(wallet?.balance)}</p><p className="text-xs text-slate-500">Saldo ficticio • sem valor monetario real</p><h3 className="mt-7 font-bold">Extrato</h3>{ledger.length===0?<p className="py-6 text-sm text-slate-400">Nenhuma movimentacao registrada.</p>:<div className="mt-3 divide-y divide-white/10">{ledger.map(x=><div key={x.id} className="flex justify-between gap-3 py-3 text-sm"><div><b>{x.description}</b><p className="text-xs text-slate-500">{new Date(x.created_at).toLocaleString("pt-BR")}</p></div><b className={Number(x.amount)>=0?"text-lime-300":"text-red-300"}>{money(x.amount)}</b></div>)}</div>}</section>}
 {tab==="profile"&&<section className="rounded-2xl border border-white/10 bg-[#101a28] p-5"><h2 className="font-bold">CNH digital do jogo</h2><div className="mt-4 rounded-2xl border border-lime-300/30 bg-gradient-to-br from-[#182c3d] to-[#0a1320] p-6"><p className="text-xs font-bold tracking-[.2em] text-lime-300">DRIVE ENTREGAS BR • DOCUMENTO FICTICIO</p><div className="mt-6 flex items-center gap-4"><div className="rounded-xl bg-white/10 p-4"><UserRound size={36}/></div><div><p className="text-xs text-slate-400">NOME DO CONDUTOR</p><b className="text-lg">{profile?.full_name||"Entregador"}</b><p className="mt-1 text-sm text-slate-400">Idade: {profile?.age||"Nao informada"}</p></div></div><div className="mt-6 grid grid-cols-2 gap-3"><div><p className="text-xs text-slate-500">CATEGORIA</p><b>AB (SIMULADA)</b></div><div><p className="text-xs text-slate-500">STATUS</p><b className="text-lime-300">ATIVA NO JOGO</b></div></div></div><p className="mt-4 text-xs text-slate-500">Este documento e parte de um jogo e nao tem validade legal.</p></section>}
 </div>
 <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/10 bg-[#0b1421]/95 backdrop-blur"><div className="mx-auto flex max-w-4xl items-center justify-around px-1 py-2">{tabs.map(([id,label,Icon])=><button key={id} onClick={()=>setTab(id)} className={"flex min-w-0 flex-col items-center gap-1 px-2 py-1 text-[10px] "+(tab===id?"text-lime-300":"text-slate-500")}><Icon size={19}/><span>{label}</span></button>)}</div></nav>
 </main>;
}

function Stat({label,value,icon:Icon}:{label:string;value:string;icon:any}){return <div className="rounded-2xl border border-white/10 bg-[#101a28] p-4"><Icon className="mb-3 text-lime-300" size={20}/><p className="text-xs text-slate-500">{label}</p><b className="mt-1 block text-xl">{value}</b></div>}
function Offer({offer,onAccept,disabled}:{offer:any;onAccept:()=>void;disabled:boolean}){return <div className="rounded-xl border border-white/10 bg-[#0a1320] p-4"><div className="flex items-start justify-between gap-3"><div><p className="text-xs text-slate-500">COLETA</p><b>{offer.pickup}</b><p className="mt-2 text-xs text-slate-500">ENTREGA</p><b>{offer.dropoff}</b></div><b className="text-lg text-lime-300">{offer.reward}</b></div><div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400"><span>{offer.km}</span><span>{offer.time}</span><span>{offer.mood}</span></div><button disabled={disabled} onClick={onAccept} className="mt-4 w-full rounded-lg bg-lime-300 py-2.5 text-sm font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40">{disabled?"Conclua a entrega ativa primeiro":"Aceitar entrega"}</button></div>}
function Meter({label,value,icon:Icon}:{label:string;value:number;icon:any}){return <div><div className="mb-2 flex items-center justify-between text-sm"><span className="flex items-center gap-2 text-slate-400"><Icon size={15}/>{label}</span><b>{Math.max(0,Math.min(100,value))}%</b></div><div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-lime-300" style={{width:Math.max(0,Math.min(100,value))+"%"}}/></div></div>}
