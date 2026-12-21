const $=s=>document.querySelector(s);
const log=$("#log"),status=$("#status"),orb=$("#orb");
let lastReply="Olá! Sistema pronto.";
function add(text,who){const d=document.createElement("div");d.className="msg "+who;d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight}
function say(text){lastReply=text;if(!("speechSynthesis" in window)){status.textContent="Áudio não suportado neste navegador.";return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="pt-BR";u.rate=1; speechSynthesis.speak(u)}
function answer(raw){const q=raw.toLowerCase().trim();let a;
if(/^(oi|olá|ola|bom dia|boa tarde|boa noite)\b/.test(q)) a="Olá! Estou online no seu navegador. Como posso ajudar?";
else if(q.includes("hora")) a="Agora são "+new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})+".";
else if(q.includes("data")||q.includes("dia de hoje")) a="Hoje é "+new Date().toLocaleDateString("pt-BR",{weekday:"long",year:"numeric",month:"long",day:"numeric"})+".";
else if(q.includes("quem é você")||q.includes("quem e voce")) a="Sou a interface experimental do seu Jarvis para Android. Ainda não estou conectado a um serviço de inteligência artificial.";
else if(q.includes("ajuda")||q.includes("comandos")) a="Por enquanto posso dizer a hora, a data, cumprimentar e falar minhas respostas. A IA online será configurada numa próxima etapa.";
else a="Recebi sua mensagem: "+raw+". Nesta versão inicial ainda falta conectar uma IA online. Posso executar apenas comandos básicos locais.";
add(a,"bot");status.textContent="Resposta pronta.";say(a)}
$("#chat").addEventListener("submit",e=>{e.preventDefault();const v=$("#entry").value.trim();if(!v)return;add(v,"user");$("#entry").value="";answer(v)});
$("#speak").onclick=()=>say(lastReply);
$("#stop").onclick=()=>{if("speechSynthesis"in window)speechSynthesis.cancel();status.textContent="Áudio interrompido."};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
$("#mic").onclick=()=>{if(!SR){status.textContent="Reconhecimento de voz não disponível neste navegador. Tente o Chrome atualizado.";return}
const r=new SR();r.lang="pt-BR";r.interimResults=false;r.maxAlternatives=1;r.onstart=()=>{orb.classList.add("listening");status.textContent="Estou ouvindo…"};r.onend=()=>orb.classList.remove("listening");r.onerror=e=>{status.textContent="Não foi possível usar o microfone: "+e.error};r.onresult=e=>{const t=e.results[0][0].transcript;add(t,"user");answer(t)};r.start()};
if("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
