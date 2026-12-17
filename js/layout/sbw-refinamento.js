(() => {
 const header = document.querySelector('[data-review-header]');
 if (!header) return;
 const menu=header.querySelector('[data-menu]'), nav=header.querySelector('nav'), search=header.querySelector('[data-search]'), dialog=document.querySelector('#sbwReviewSearch'), input=dialog.querySelector('input'), results=dialog.querySelector('ul');
 const setMenu=(open)=>{nav.classList.toggle('is-open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')};
 const update=()=>header.classList.toggle('is-compact',window.scrollY>36);
 addEventListener('scroll',update,{passive:true});update();
 menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
 document.addEventListener('click',e=>{if(!header.contains(e.target))setMenu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}});
 const normalize=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLocaleLowerCase('pt-BR');
 const root=header.querySelector('.sbw-review-brand').href;
 const entries=[...nav.querySelectorAll('a')].map(a=>[a.textContent.trim(),a.href]); 
 for(const [name,route] of [['Street Fighter 6','atletas/street-fighter-6.html'],['Fatal Fury','atletas/fatal-fury.html'],['EliTz','atletas/street-fighter-6.html'],['D’Lucca','creators/creator-dlucca.html'],['TigerFurious','creators/creator-tiger-furious.html'],['Kary Akane','creators/creator-kari-akane.html']])entries.push([name,new URL(route,root).href]);
 const redraw=()=>{const q=normalize(input.value.trim());const found=entries.filter(([name])=>normalize(name).includes(q));results.replaceChildren(...found.map(([name,href])=>{const li=document.createElement('li'),a=document.createElement('a');a.textContent=name;a.href=href;li.append(a);return li}));dialog.querySelector('[role=status]').hidden=found.length!==0;};
 search.addEventListener('click',()=>{setMenu(false);input.value='';redraw();dialog.showModal();input.focus()});
 input.addEventListener('input',redraw);
})();
document.addEventListener('click',async event=>{
 const btn=event.target.closest('[data-review-copy]');
 if(!btn)return;
 const feedback=document.querySelector('[data-review-copy-status]');
 try{await navigator.clipboard.writeText(btn.dataset.reviewCopy);feedback.textContent='E-mail copiado.';}
 catch{const address=feedback.previousElementSibling,r=document.createRange();r.selectNodeContents(address);window.getSelection().removeAllRanges();window.getSelection().addRange(r);feedback.textContent='E-mail selecionado para copiar.';}
});
