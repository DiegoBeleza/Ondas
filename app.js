{
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  // convite para instalar, só fora do modo app e até a pessoa dispensar
  const cx=document.getElementById('instala'),app=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  let visto=false;try{visto=!!localStorage.getItem('instala')}catch{}
  const mostra=(t,rot,f)=>{if(app||visto)return;cx.innerHTML='<span></span>';cx.firstChild.textContent=t;const bt=(r,g)=>{const b=document.createElement('button');b.textContent=r;b.onclick=g;cx.append(b)};
    const fecha=()=>{cx.hidden=true;visto=true;try{localStorage.setItem('instala','1')}catch{}};if(f)bt(rot,()=>{f();fecha()});bt(f?'Agora não':'Entendi',fecha);cx.hidden=false};
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();mostra('Instalar o Ondas no celular?','Instalar',()=>e.prompt())});
  if(/iPhone|iPad/.test(navigator.userAgent))mostra('Para instalar: toque em Compartilhar e depois em Adicionar à Tela de Início.');
}
