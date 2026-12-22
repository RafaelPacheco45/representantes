'use strict';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let animationContext;

function startExperience() {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  animationContext = gsap.matchMedia();
  animationContext.add('(prefers-reduced-motion: no-preference)', () => {
    const intro = gsap.timeline({defaults:{ease:'power3.out'}});
    intro.from('.az-header .brand, .az-header nav, .header-login',{y:-15,opacity:0,duration:.75,stagger:.08})
      .from('.hero-copy .micro-label',{opacity:0,y:15,duration:.6},.15)
      .from('.title-line',{y:20,duration:.8,stagger:.08},.15)
      .from('.hero-description, .hero-actions, .hero-assurance',{y:18,opacity:0,duration:.8,stagger:.1},.65)
      .from('.orbit-lines, .mascot-halo',{opacity:0,scale:.8,duration:1.6},.3)
      .from('.hero-mascot',{opacity:0,scale:.8,duration:1.4},.4)
      .from('.orbit-card',{opacity:0,y:35,duration:1,stagger:.18},.85);
    gsap.to('.hero-mascot img',{y:'-=12',rotation:1.3,duration:3.2,repeat:-1,yoyo:true,ease:'sine.inOut'});
    gsap.to('.card-top',{y:-9,rotation:-4,duration:3.4,repeat:-1,yoyo:true,ease:'sine.inOut',delay:1.6});
    gsap.to('.card-bottom',{y:9,rotation:-3,duration:4.1,repeat:-1,yoyo:true,ease:'sine.inOut',delay:1.8});
    gsap.to('.commission-orbit',{y:-8,rotation:3,duration:4.5,repeat:-1,yoyo:true,ease:'sine.inOut',delay:2});
    gsap.to('.pulse-dot',{opacity:.3,duration:1.3,stagger:.2,repeat:-1,yoyo:true,ease:'sine.inOut'});
    gsap.to('.signal-line',{strokeDashoffset:-128,duration:5,repeat:-1,ease:'none'});
    gsap.to('.visual-network>i',{scale:1.15,opacity:.2,duration:2.5,stagger:.3,repeat:-1,yoyo:true,ease:'sine.inOut'});
    gsap.to('.scroll-track i',{y:5,opacity:.3,duration:1.1,repeat:-1,yoyo:true});
    gsap.to('.marquee-track',{xPercent:-50,duration:24,repeat:-1,ease:'none'});
    gsap.to('.page-progress',{scaleX:1,ease:'none',scrollTrigger:{trigger:'#welcomeScreen',start:'top top',end:'bottom bottom',scrub:.3}});
    gsap.utils.toArray('.reveal').forEach((element,index) => {
      gsap.from(element,{y:35,opacity:0,duration:.9,ease:'power3.out',delay:element.matches('.journey-card,.earning-plan')?index%3*.08:0,scrollTrigger:{trigger:element,start:'top 94%',once:true}});
    });
    gsap.fromTo('.product-art img',{scale:1.12},{scale:1,ease:'none',scrollTrigger:{trigger:'.product-art',start:'top bottom',end:'bottom top',scrub:1}});
    const counter={number:0};gsap.to(counter,{number:25,duration:1.5,delay:1.3,ease:'power2.out',onUpdate:()=>document.querySelector('[data-count]').textContent=Math.round(counter.number)});
    const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cleanups=[];
    if(hover){
      const universe=document.querySelector('.hero-universe');
      const rx=gsap.quickTo(universe,'rotationX',{duration:1,ease:'power3.out'}), ry=gsap.quickTo(universe,'rotationY',{duration:1,ease:'power3.out'});
      const move=e=>{const r=universe.getBoundingClientRect();rx(-(e.clientY-r.top-r.height/2)/80);ry((e.clientX-r.left-r.width/2)/70);};
      const leave=()=>{rx(0);ry(0);};universe.addEventListener('pointermove',move);universe.addEventListener('pointerleave',leave);cleanups.push(()=>{universe.removeEventListener('pointermove',move);universe.removeEventListener('pointerleave',leave);});
      document.querySelectorAll('.magnetic').forEach(b=>{const move=e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.12,y:(e.clientY-r.top-r.height/2)*.18,duration:.5});};const leave=()=>gsap.to(b,{x:0,y:0,duration:.6,ease:'elastic.out(1,.45)'});b.addEventListener('pointermove',move);b.addEventListener('pointerleave',leave);cleanups.push(()=>{b.removeEventListener('pointermove',move);b.removeEventListener('pointerleave',leave);});});
    }
    return ()=>cleanups.forEach(fn=>fn());
  });
}

document.querySelectorAll('.journey-card,.earning-plan').forEach(card=>card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--mx',`${e.clientX-r.left}px`);card.style.setProperty('--my',`${e.clientY-r.top}px`);}));

function updateSimulator(){const n=Number(document.getElementById('simCount').value),v=Number(document.getElementById('simPlan').value);document.getElementById('simQuantity').textContent=n;document.getElementById('simCountLabel').textContent=n;const [whole,cents]=(v*n).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}).split(',');document.getElementById('simResult').innerHTML=`R$ ${whole}<span>,${cents}</span>`;}
document.getElementById('simCount').addEventListener('input',updateSimulator);
document.getElementById('simPlan').addEventListener('change',updateSimulator);

function openAcademy(){const frame=document.getElementById('publicAcademy');if(frame.getAttribute('src')==='about:blank')frame.src='academia_autozap_representantes.html?v=20261222-academia';document.getElementById('academyDialog').showModal();}
window.openAcademy=openAcademy;
const academyDialog=document.getElementById('academyDialog');
let academyPreviousOverflow='';
const openAcademyWithScrollLock=openAcademy;
window.openAcademy=function(){if(academyDialog.open)return;academyPreviousOverflow=document.body.style.overflow;openAcademyWithScrollLock();document.body.style.overflow='hidden';};
academyDialog.addEventListener('close',()=>{document.body.style.overflow=academyPreviousOverflow;});
window.addEventListener('message',event=>{const readerOrigin=location.protocol==='file:'?'null':location.origin;if(event.origin===readerOrigin&&event.source===document.getElementById('publicAcademy').contentWindow&&event.data?.type==='autozap:academy-close'&&academyDialog.open)academyDialog.close();});

['registerScreen','loginScreen','trainingScreen','dashboardScreen'].forEach(id=>{
 const el=document.getElementById(id),bar=document.createElement('div');bar.className='screen-tools';
 const back=document.createElement('button');back.textContent='← Voltar ao início';back.onclick=()=>goTo('welcomeScreen');bar.append(back);
 const label=document.createElement('span');label.textContent='REDE COMERCIAL AUTOZAP';bar.append(label);el.prepend(bar);
});

const sessionTools=document.createElement('div');sessionTools.className='session-tools';
const refresh=document.createElement('button');refresh.textContent='Atualizar dados';refresh.onclick=()=>renderDashboard();
const logout=document.createElement('button');logout.textContent='Sair da conta';logout.onclick=()=>{authToken=null;representative=null;pendingRegistration=null;localStorage.removeItem(AUTH_STORAGE_KEY);document.getElementById('loginPassword').value='';goTo('welcomeScreen');showToast('Você saiu da conta.');};
sessionTools.append(refresh,logout);document.getElementById('dashboardScreen').querySelector('.card').prepend(sessionTools);

const stateLabel=document.createElement('span');stateLabel.className='api-state';stateLabel.innerHTML='<i></i><span>Dados da plataforma</span>';sessionTools.prepend(stateLabel);
function updateNetworkLabel(){stateLabel.classList.toggle('offline',!navigator.onLine);stateLabel.querySelector('span').textContent=navigator.onLine?'Dados da plataforma':'Sem rede · reconecte para atualizar';}
addEventListener('online',updateNetworkLabel);addEventListener('offline',updateNetworkLabel);updateNetworkLabel();

// Improve form semantics while preserving the original handlers and payloads.
document.querySelectorAll('input[type=password]').forEach(input=>input.minLength=6);
document.querySelectorAll('label[for]').forEach(label=>{const input=document.getElementById(label.htmlFor);if(input&&input.type!=='file')input.setAttribute('aria-label',label.textContent.trim());});
document.getElementById('loginEmail').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();doLogin();}});
const contractBox=document.getElementById('contractText');contractBox.setAttribute('aria-live','polite');contractBox.tabIndex=0;
const retry=document.createElement('button');retry.className='btn-back';retry.textContent='Recarregar contrato oficial';retry.type='button';retry.onclick=()=>loadContract();contractBox.after(retry);
const registerBack=document.createElement('button');registerBack.className='btn-back';registerBack.textContent='Já tenho cadastro — entrar';registerBack.onclick=()=>goTo('loginScreen');document.getElementById('registerScreen').querySelector('.card').append(registerBack);
const correctSignature=document.createElement('button');correctSignature.className='btn-back';correctSignature.textContent='Corrigir assinatura';correctSignature.type='button';correctSignature.onclick=()=>{if(registrationSubmitting)return;pendingSignatureName='';isSigned=false;document.getElementById('signedBlock').classList.add('hidden');document.getElementById('signArea').classList.remove('hidden');document.getElementById('btnRegister').disabled=true;previewSignature(document.getElementById('signatureInput').value);document.getElementById('signatureInput').focus();};document.getElementById('signedBlock').append(correctSignature);
const loginRegister=document.createElement('button');loginRegister.className='btn-back';loginRegister.textContent='Ainda não tenho cadastro';loginRegister.onclick=()=>goTo('registerScreen');document.getElementById('loginScreen').querySelector('.card').append(loginRegister);

const operations=[['doLogin','#loginScreen .btn-primary','Entrando…'],['saveRepresentative','#btnRegister','Confirmando cadastro…'],['generateLeadLink','#tab-referral .btn-primary','Registrando indicação…'],['savePixData','#tab-pix .btn-primary','Salvando dados PIX…']];
operations.forEach(([name,selector,text])=>{const original=window[name];let busy=false;window[name]=async function(...args){if(busy)return;busy=true;const b=document.querySelector(selector),label=b?.innerHTML;try{if(b){b.disabled=true;b.setAttribute('aria-busy','true');b.textContent=text;}return await original.apply(this,args);}finally{busy=false;if(b){b.disabled=false;b.removeAttribute('aria-busy');b.innerHTML=label;}}};});

// Keep commission failures visibly distinct from a genuine zero balance.
const originalLoadCommissions=loadCommissions;
window.loadCommissions=async function(){['commTotal','commPending','commPaid'].forEach(id=>document.getElementById(id).textContent='—');return originalLoadCommissions();};

// Clipboard fallback for browsers that disallow local-file clipboard access.
window.copyToClipboard=async function(text,successMsg){if(!text)return;try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);}else{const el=document.createElement('textarea');el.value=text;el.style.cssText='position:fixed;opacity:0';document.body.append(el);el.select();const ok=document.execCommand('copy');el.remove();if(!ok)throw Error();}showToast(successMsg);}catch{const d=document.createElement('div');d.className='copy-fallback';const p=document.createElement('p');p.textContent='Selecione e copie o texto:';const area=document.createElement('textarea');area.value=text;area.readOnly=true;const close=document.createElement('button');close.className='btn-back';close.textContent='Fechar';close.onclick=()=>d.remove();d.append(p,area,close);document.body.append(d);area.select();}};

const qrActions=document.createElement('div');qrActions.className='lead-qr-actions';const qrDownload=document.createElement('button');qrDownload.className='btn-copy';qrDownload.textContent='Baixar QR Code';qrDownload.onclick=()=>{const canvas=document.querySelector('#qrBox canvas');if(!canvas)return;canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='indicacao-autozap.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);});};qrActions.append(qrDownload);document.getElementById('leadResult').append(qrActions);

window.addEventListener('autozap:screen',e=>{if(e.detail==='welcomeScreen'){requestAnimationFrame(()=>window.ScrollTrigger?.refresh());}else if(window.gsap&&!reducedMotion.matches){gsap.fromTo(`#${e.detail} .card`,{opacity:0,y:14},{opacity:1,y:0,duration:.5,ease:'power2.out',clearProps:'opacity,transform'});}});
startExperience();
