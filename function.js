const K="kairos_app_v1";let S=null;
try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
S=S||{clients:[],appts:[],exps:[],seq:1,profile:{name:"",title:"",pix:"",tel:""},techs:["Reiki","Florais","PNL","Hipnoterapia","Constelação Familiar","Aromaterapia","EFT","Cristais","Meditação guiada"]};
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s),uid=()=>S.seq++;
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const brl=n=>n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const dt=s=>s.split("-").reverse().join("/"),cl=id=>S.clients.find(c=>c.id===id)||{name:"(removido)"};
const wa=(t,m)=>"https://wa.me/55"+String(t||"").replace(/\D/g,"")+"?text="+encodeURIComponent(m);
const MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const NAV=[["painel","Painel"],["agenda","Agenda"],["clientes","Clientes"],["aniversariantes","Aniversariantes"],["financeiro","Financeiro"],["recibos","Recibos"],["tecnicas","Minhas técnicas"],["perfil","Meu perfil"],["assinatura","Minha assinatura"]];
let cur=null,q="";
const inp=(n,l,t,x)=>`<div><label>${l}</label><input name="${n}" type="${t||"text"}" ${x||""}></div>`;
const gcal=a=>{const d=a.date.replace(/-/g,""),h=a.time.replace(":","")+"00",e=String(Math.min(23,+a.time.slice(0,2)+1)).padStart(2,"0")+a.time.slice(3)+"00";return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Atendimento: "+cl(a.cid).name)}&dates=${d}T${h}/${d}T${e}`};
const apCard=a=>`<div class="row"><div><b>${a.time}</b> · <b style="color:var(--br)">${esc(cl(a.cid).name)}</b><span class="tag">${a.status}</span><span class="tag">${a.mode}</span><div class="mu">${dt(a.date)}</div></div><div>${a.status==="agendado"?`<a class="btn" target="_blank" rel="noopener" href="${gcal(a)}">Google Agenda</a> <button class="btn p" data-act="reg" data-id="${a.id}">Registrar atendimento</button> <button class="btn" data-act="falt" data-id="${a.id}">Faltou</button> `:""}<button class="lk" data-act="dela" data-id="${a.id}">Excluir</button></div></div>`;
const done=()=>S.appts.filter(a=>a.status==="realizado");
const V={};
V.painel=()=>{const t=iso(new Date()),m=t.slice(0,7),d=done(),n=S.profile.name.split(" ")[0].toUpperCase();
const pend=d.filter(a=>!a.paid),hoje=S.appts.filter(a=>a.date===t&&a.status==="agendado"),
bd=S.clients.filter(c=>c.birth&&c.birth.slice(5)===t.slice(5)),dd=new Date();
const ct=S.exps.filter(x=>!x.paid).sort((a,b)=>a.date<b.date?-1:1).slice(0,4),ult=d.slice(-4).reverse();
return `<div class="top"><div><h1>Olá${n?", "+esc(n):""}!</h1><p class="sub">${dd.toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long",year:"numeric"})}</p></div><a class="btn p" href="#novocliente">+ Novo cliente</a></div>
<div class="g4"><div class="card st"><small>Atendimentos neste mês</small><b>${d.filter(a=>a.date.startsWith(m)).length}</b><small>${S.clients.length} cliente(s) ativo(s)</small></div>
<div class="card st"><small>Recebido no mês</small><b>${brl(d.filter(a=>a.paid&&a.date.startsWith(m)).reduce((s,a)=>s+a.value,0))}</b></div>
<div class="card st"><small>Total a receber</small><b>${brl(pend.reduce((s,a)=>s+a.value,0))}</b><a class="lk" href="#financeiro">Ver financeiro →</a></div>
<div class="card st"><small>Em atraso</small><b>${brl(pend.filter(a=>a.date<t).reduce((s,a)=>s+a.value,0))}</b></div></div>
<div class="g2"><div><div class="card"><div class="top"><h2>Agenda de hoje</h2><a class="lk" href="#agenda">+ agendar</a></div>${hoje.map(apCard).join("")||'<p class="mu">Nenhum atendimento hoje.</p>'}<a class="lk" href="#agenda">Ver agenda →</a></div>
<div class="card"><h2>Aniversariantes de hoje</h2>${bd.map(c=>`<div class="row"><span>${esc(c.name)}</span><a class="btn" target="_blank" rel="noopener" href="${wa(c.phone,"Feliz aniversário, "+c.name.split(" ")[0]+"! Muita luz e saúde.")}">Parabéns</a></div>`).join("")||'<p class="mu">Nenhum aniversariante hoje.</p>'}<a class="lk" href="#aniversariantes">Ver aniversariantes do mês →</a></div></div>
<div><div class="card"><h2>Contas a pagar</h2>${ct.map(x=>`<div class="row"><span>${esc(x.desc)} <span class="mu">${dt(x.date)}</span></span><b>${brl(x.value)}</b></div>`).join("")||'<p class="mu">Cadastre o aluguel da sala e outras contas e veja aqui o que vence.</p>'}</div>
<div class="card"><h2>Últimos atendimentos</h2>${ult.map(a=>`<div class="row"><span>${esc(cl(a.cid).name)} <span class="mu">${dt(a.date)}</span></span><span class="mu">${a.before}→${a.after}</span></div>`).join("")||'<p class="mu">Nenhum atendimento registrado ainda. Cadastre um cliente e registre o primeiro.</p>'}</div></div></div>`};
V.agenda=()=>{const l=[...S.appts].sort((a,b)=>(a.date+a.time)<(b.date+b.time)?-1:1);
return `<h1>Agenda</h1><p class="sub">Marque atendimentos avulsos ou repita toda semana para um pacote.</p>
<form class="card" data-f="appt">${S.clients.length?`<div class="f c3"><div><label>Cliente</label><select name="cid">${S.clients.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select></div>${inp("date","Data","date","required")}${inp("time","Hora","time","required")}</div>
<div class="f c3"><div><label>Modalidade</label><select name="mode"><option>Presencial</option><option>Online</option></select></div>${inp("value","Valor (R$)","number",'step="0.01" value="0"')}${inp("weeks","Repetir por quantas semanas","number",'min="1" value="1"')}</div><button class="btn p">Agendar</button>`:'<p class="mu">Cadastre um cliente primeiro.</p>'}</form>
<div class="card">${l.map(apCard).join("")||'<p class="mu">Nada agendado.</p>'}</div>`};
V.clientes=()=>{const l=S.clients.filter(c=>c.name.toLowerCase().includes(q.toLowerCase()));
return `<div class="top"><div><h1>Clientes</h1><p class="sub">${S.clients.length} cadastrado(s)</p></div><a class="btn p" href="#novocliente">+ Novo cliente</a></div>
<div class="card"><input id="q" placeholder="Buscar por nome" value="${esc(q)}"><div id="cl">${list(l)}</div></div>`};
const list=l=>l.map(c=>`<div class="row"><div><b>${esc(c.name)}</b><div class="mu">${esc(c.phone||"")} · ${S.appts.filter(a=>a.cid===c.id&&a.status==="realizado").length} sessão(ões)</div></div><div>${c.phone?`<a class="btn" target="_blank" rel="noopener" href="${wa(c.phone,"Olá, "+c.name.split(" ")[0]+"!")}">WhatsApp</a> `:""}<button class="lk" data-act="delc" data-id="${c.id}">Excluir</button></div></div>`).join("")||'<p class="mu">Nenhum cliente.</p>';
V.novocliente=()=>`<h1>Novo cliente</h1><p class="sub">Só o nome é obrigatório. O resto você pode completar depois.</p>
<form data-f="cli" style="max-width:1090px"><div class="card"><h2>Dados pessoais</h2><div class="f c2">${inp("name","Nome completo *","text","required")}${inp("birth","Data de nascimento","date")}</div>
<div class="f c3">${inp("phone","Telefone / WhatsApp","tel",'placeholder="(11) 99999-9999"')}${inp("email","E-mail","email")}${inp("cpf","CPF")}${inp("gender","Gênero")}${inp("civil","Estado civil")}${inp("job","Profissão")}</div>
<div class="f">${inp("addr","Endereço")}</div><div class="f c2">${inp("emerg","Contato de emergência","text",'placeholder="Nome e telefone"')}${inp("how","Como conheceu seu trabalho","text",'placeholder="Indicação, Instagram..."')}</div></div>
<div class="card"><h2>Ficha de acolhimento</h2><div class="f"><div><label>O que traz o cliente</label><textarea name="brings"></textarea></div><div><label>Histórico de saúde (informado pelo cliente)</label><textarea name="health"></textarea></div><div><label>O que busca com os atendimentos</label><textarea name="seeks"></textarea></div><label class="ck"><input type="checkbox" name="lgpd"> Cliente deu consentimento (LGPD)</label></div></div>
<button class="btn p">Salvar cliente</button> <a class="btn" href="#clientes">Cancelar</a></form>`;
V.registrar=()=>{const a=S.appts.find(x=>x.id===cur);if(!a)return V.agenda();
return `<h1>Registrar atendimento</h1><p class="sub">${esc(cl(a.cid).name)} · ${dt(a.date)} às ${a.time}</p><form class="card" data-f="reg"><div class="f"><div><label>Técnicas usadas</label>${S.techs.map(t=>`<label class="ck"><input type="checkbox" name="tech" value="${esc(t)}">${esc(t)}</label>`).join("")}</div></div>
<div class="f c2">${inp("before","Como chegou (0 a 10)","number",'min="0" max="10" value="5"')}${inp("after","Como saiu (0 a 10)","number",'min="0" max="10" value="5"')}</div>
<div class="f"><div><label>Relato e observações</label><textarea name="notes"></textarea></div><div><label>Tarefa para casa</label><textarea name="task"></textarea></div></div>
<div class="f c2">${inp("value","Valor (R$)","number",`step="0.01" value="${a.value||0}"`)}<div><label class="ck" style="margin-top:28px"><input type="checkbox" name="paid"> Já foi pago</label></div></div><button class="btn p">Salvar atendimento</button> <a class="btn" href="#agenda">Cancelar</a></form>`};
V.aniversariantes=()=>{const m=String(new Date().getMonth()+1).padStart(2,"0"),l=S.clients.filter(c=>c.birth&&c.birth.slice(5,7)===m).sort((a,b)=>a.birth.slice(8)-b.birth.slice(8));
return `<h1>Aniversariantes</h1><p class="sub">${MES[+m-1]}</p><div class="card">${l.map(c=>`<div class="row"><span><b>${c.birth.slice(8)}/${m}</b> ${esc(c.name)}</span><a class="btn" target="_blank" rel="noopener" href="${wa(c.phone,"Feliz aniversário, "+c.name.split(" ")[0]+"! Muita luz e saúde.")}">Mandar parabéns</a></div>`).join("")||'<p class="mu">Ninguém faz aniversário neste mês.</p>'}</div>`};
V.financeiro=()=>{const m=iso(new Date()).slice(0,7),en=done().filter(a=>a.paid&&a.date.startsWith(m)).reduce((s,a)=>s+a.value,0),sa=S.exps.filter(x=>x.paid&&x.date.startsWith(m)).reduce((s,x)=>s+x.value,0),pend=done().filter(a=>!a.paid);
return `<h1>Financeiro</h1><p class="sub">Resumo de ${MES[new Date().getMonth()]}</p><div class="g4"><div class="card st"><small>Entrou</small><b>${brl(en)}</b></div><div class="card st"><small>Saiu</small><b>${brl(sa)}</b></div><div class="card st"><small>Sobrou</small><b>${brl(en-sa)}</b></div></div>
<div class="g2"><div class="card"><h2>A receber</h2>${pend.map(a=>`<div class="row"><span>${esc(cl(a.cid).name)} <span class="mu">${dt(a.date)}</span><br><b>${brl(a.value)}</b></span><span><a class="btn" target="_blank" rel="noopener" href="${wa(cl(a.cid).phone,"Olá! Passando para lembrar do atendimento de "+dt(a.date)+", valor "+brl(a.value)+(S.profile.pix?". Minha chave Pix: "+S.profile.pix:"")+". Obrigada!")}">Cobrar</a> <button class="btn p" data-act="pay" data-id="${a.id}">Recebido</button></span></div>`).join("")||'<p class="mu">Nada pendente.</p>'}</div>
<div class="card"><h2>Despesas e contas</h2><form data-f="exp" class="f c3">${inp("desc","Descrição","text","required")}${inp("value","Valor","number",'step="0.01" required')}${inp("date","Vencimento","date","required")}<button class="btn p">+ despesa</button></form>${S.exps.map(x=>`<div class="row"><span>${esc(x.desc)} <span class="mu">${dt(x.date)}</span><br><b>${brl(x.value)}</b></span><span>${x.paid?'<span class="tag">pago</span>':`<button class="btn" data-act="payx" data-id="${x.id}">Marcar pago</button>`} <button class="lk" data-act="delx" data-id="${x.id}">Excluir</button></span></div>`).join("")}</div></div>`};
V.recibos=()=>{const p=done().filter(a=>a.paid);
return `<h1>Recibos</h1><p class="sub">Numerados, gerados a partir dos atendimentos pagos.</p>${p.map(a=>`<div class="card"><b>Recibo nº ${String(a.id).padStart(4,"0")}</b><p>Recebi de <b>${esc(cl(a.cid).name)}</b> a quantia de <b>${brl(a.value)}</b> referente a atendimento realizado em ${dt(a.date)}.</p><p class="mu" style="margin:0">${esc(S.profile.name)}${S.profile.title?" · "+esc(S.profile.title):""}<br><small>Este recibo comprova o pagamento e não é emitido como despesa de saúde dedutível.</small></p></div>`).join("")||'<div class="card mu">Nenhum recibo ainda.</div>'}`};
V.tecnicas=()=>`<h1>Minhas técnicas</h1><p class="sub">Aparecem ao registrar cada atendimento.</p><div class="card"><form data-f="tec" class="f c2">${inp("t","Nova técnica","text","required")}<button class="btn p" style="align-self:end">Adicionar</button></form>${S.techs.map((t,i)=>`<div class="row"><span>${esc(t)}</span><button class="lk" data-act="delt" data-id="${i}">Remover</button></div>`).join("")}</div>`;
V.perfil=()=>{const p=S.profile;return `<h1>Meu perfil</h1><p class="sub">Usado na saudação, nos recibos e na cobrança.</p><form class="card" data-f="perf"><div class="f c2">${inp("name","Seu nome","text",`value="${esc(p.name)}"`)}${inp("title","Título (ex.: Facilitadora de Processos Holísticos)","text",`value="${esc(p.title)}"`)}${inp("pix","Chave Pix","text",`value="${esc(p.pix)}"`)}</div><button class="btn p">Salvar</button></form>`};
V.assinatura=()=>`<h1>Minha assinatura</h1><div class="card"><p>Uso pessoal, sem cobrança.</p><p class="mu">Seus dados ficam guardados somente neste navegador. Limpar os dados do navegador apaga tudo.</p></div>`;
function render(){let h=location.hash.slice(1)||"painel";if(!V[h])h="painel";const on={registrar:"agenda",novocliente:"clientes"}[h]||h;
$("#nav").innerHTML=`<div class="lg"><b>✦ Luz &amp; Equilíbrio</b><small>Seu espaço de cuidado</small></div>`+NAV.map(n=>`<a href="#${n[0]}" class="${n[0]===on?"on":""}">${n[1]}</a>`).join("")+`<div class="who">${esc(S.profile.name)}</div>`;
$("#main").innerHTML=V[h]();scrollTo(0,0)}
const tg=o=>{$("#nav").classList.toggle("open",o);$("#ov").classList.toggle("open",o);$("#ham").setAttribute("aria-expanded",o)};
$("#ham").addEventListener("click",()=>tg(!$("#nav").classList.contains("open")));
$("#ov").addEventListener("click",()=>tg(false));
$("#nav").addEventListener("click",e=>{if(e.target.closest("a"))tg(false)});
addEventListener("keydown",e=>{if(e.key==="Escape")tg(false)});
addEventListener("hashchange",()=>{tg(false);render()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const id=+b.dataset.id,a=S.appts.find(x=>x.id===id),x=S.exps.find(y=>y.id===id);
switch(b.dataset.act){case"reg":cur=id;location.hash="registrar";return;case"falt":a.status="faltou";break;case"dela":S.appts=S.appts.filter(y=>y.id!==id);break;case"pay":a.paid=true;break;case"payx":x.paid=true;break;case"delx":S.exps=S.exps.filter(y=>y.id!==id);break;case"delt":S.techs.splice(id,1);break;case"delc":S.clients=S.clients.filter(c=>c.id!==id);S.appts=S.appts.filter(y=>y.cid!==id)}
save();render()});
document.addEventListener("input",e=>{if(e.target.id==="q"){q=e.target.value;$("#cl").innerHTML=list(S.clients.filter(c=>c.name.toLowerCase().includes(q.toLowerCase())))}});
document.addEventListener("submit",e=>{e.preventDefault();const f=e.target,k=f.dataset.f,fd=new FormData(f),o=Object.fromEntries(fd);let go=null;
if(k==="cli"){S.clients.push({id:uid(),...o,lgpd:!!o.lgpd});go="clientes"}
if(k==="appt"){const[y,m,d]=o.date.split("-").map(Number);for(let i=0;i<Math.max(1,+o.weeks||1);i++)S.appts.push({id:uid(),cid:+o.cid,date:iso(new Date(y,m-1,d+7*i)),time:o.time,mode:o.mode,value:+o.value||0,status:"agendado",paid:false});go="agenda"}
if(k==="reg"){Object.assign(S.appts.find(a=>a.id===cur),{status:"realizado",techs:fd.getAll("tech"),before:+o.before,after:+o.after,notes:o.notes,task:o.task,value:+o.value||0,paid:!!o.paid});go="painel"}
if(k==="exp"){S.exps.push({id:uid(),desc:o.desc,value:+o.value,date:o.date,paid:false})}
if(k==="tec"&&!S.techs.includes(o.t))S.techs.push(o.t);
if(k==="perf"){S.profile={...S.profile,...o};go="painel"}
save();if(go&&location.hash!=="#"+go)location.hash=go;else render()});
render();