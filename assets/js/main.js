/* NT Pneus — home: conteúdo, formulário de orçamento e motion (GSAP + ScrollTrigger). */
{
const WHATSAPP = '5535992394996';
// Produção: URL que recebe o pedido (planilha, CRM ou e-mail). Vazio = só abre o WhatsApp.
const LEAD_ENDPOINT = '';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const products = [
  {code:'NT-R01', cat:'Rodas', img:'prod-gisa-prata', brand:'Gisa Wheels', name:'Raiada prata', spec:'Roda de liga leve · vários aros', desc:'Raios finos com acabamento prata brilhante. Clássica, fica bem no carro de rua e no de projeto.', tag:'Destaque'},
  {code:'NT-R02', cat:'Rodas', img:'prod-raw-preta', brand:'Raw Wheels', name:'Preta com borda diamantada', spec:'Estilo drag · tala larga', desc:'Fundo preto com a borda diamantada e tala larga, para quem quer um visual agressivo.', tag:'Lançamento'},
  {code:'NT-R03', cat:'Rodas', img:'prod-bmw-suporte', brand:'Réplica premium', name:'Preta diamantada estilo M', spec:'Para sedãs e SUVs premium', desc:'Raios duplos pretos com a face diamantada, no estilo das rodas M.'},
  {code:'NT-S01', cat:'Suspensão', img:'prod-coilover', brand:'Suspensão NT', name:'Kit coilover de rosca', spec:'Regulagem de altura · molas vermelhas', desc:'Suspensão de rosca com regulagem de altura, para deixar o carro na altura do projeto.', tag:'Projeto'},
  {code:'NT-R04', cat:'Rodas', img:'prod-raw-prata', brand:'Raw Wheels', name:'Prata 10 raios', spec:'Acabamento escovado', desc:'Dez raios com acabamento prata escovado. Visual limpo e esportivo.'},
  {code:'NT-R05', cat:'Rodas', img:'prod-gisa-preta', brand:'Gisa Wheels', name:'Preta com tala polida', spec:'Para projetos baixos', desc:'Roda preta com a tala polida em destaque, pensada para carro rebaixado.'},
  {code:'NT-R06', cat:'Rodas', img:'prod-bmw-tapete', brand:'Réplica premium', name:'Diamantada Y-spoke', spec:'Aro grande · visual esportivo', desc:'Raios em Y com a face diamantada, para aros grandes.'},
  {code:'NT-S02', cat:'Suspensão', img:'prod-suspensao', brand:'Suspensão esportiva', name:'Amortecedor + mola esportiva', spec:'Rebaixa sem perder dirigibilidade', desc:'Conjunto que baixa o carro mantendo a estabilidade no dia a dia.'}
];
const byCode = c => products.find(p => p.code === c);
const projects = [
  {img:'proj-m3', car:'BMW M3', tag:'Premium'},
  {img:'proj-voyage', car:'Voyage', tag:'Clássico'},
  {img:'proj-saveiro', car:'Saveiro Cross', tag:'Rebaixada'},
  {img:'proj-320', car:'BMW 320i', tag:'Premium'},
  {img:'proj-gol', car:'Gol quadrado', tag:'Clássico'},
  {img:'detalhe-azul', car:'Detalhe de roda', tag:'Acabamento'}
];

$('#cards').innerHTML = products.map(p => `
  <article class="card">
    <div class="card__media"><img src="assets/img/${esc(p.img)}.webp" alt="${esc(p.brand + ' — ' + p.name)}" loading="lazy">${p.tag ? `<span class="card__tag">${esc(p.tag)}</span>` : ''}</div>
    <div class="card__body">
      <div class="card__top"><span class="card__brand">${esc(p.brand)}</span><span class="card__code">Cód. ${esc(p.code)}</span></div>
      <h3 class="card__name">${esc(p.name)}</h3>
      <p class="card__spec">${esc(p.spec)}</p>
      <p class="card__desc">${esc(p.desc)}</p>
      <a class="btn" href="#orcamento" data-code="${esc(p.code)}">Cotar este item</a>
    </div>
  </article>`).join('');

$('#track').innerHTML = projects.map(p => `
  <figure class="pj"><img src="assets/img/${esc(p.img)}.webp" alt="${esc(p.car)} na NT Pneus" loading="lazy"><figcaption><small>${esc(p.tag)}</small>${esc(p.car)}</figcaption></figure>`).join('');

/* setas do carrossel */
$$('[data-scroll]').forEach(b => b.addEventListener('click', () => {
  const c = $('#cards'), card = $('.card', c);
  c.scrollBy({left: (+b.dataset.scroll) * (card ? card.offsetWidth + 24 : 300), behavior: 'smooth'});
}));
$('#cards').addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); $('#cards').scrollBy({left: e.key === 'ArrowRight' ? 320 : -320, behavior: 'smooth'}); }
});

/* atalhos que preenchem o orçamento */
const form = $('#form');
document.addEventListener('click', e => {
  const pick = e.target.closest('[data-pick]');
  if (pick) { const box = $$('input[name=interesse]', form).find(i => i.value === pick.dataset.pick); if (box) box.checked = true; }
  const prod = e.target.closest('[data-code]');
  if (prod) { const it = byCode(prod.dataset.code), sel = $(it.cat === 'Rodas' ? '#f-roda' : '#f-susp'); sel.value = it.code; pickProduct(sel, true); }
});

/* modelos da vitrine dentro de Rodas e de Suspensão */
const opt = p => `<option value="${esc(p.code)}">${esc(p.code + ' · ' + p.brand + ' — ' + p.name)}</option>`;
$('#f-roda').insertAdjacentHTML('beforeend', products.filter(p => p.cat === 'Rodas').map(opt).join('') + '<option value="Outro modelo">Outro modelo (conto abaixo ou mando foto)</option>');
$('#f-susp option').insertAdjacentHTML('afterend', products.filter(p => p.cat === 'Suspensão').map(opt).join(''));
const pickProduct = (sel, flash) => {
  const p = byCode(sel.value), box = $(`.pick[data-sel="${sel.id}"]`);
  box.hidden = !p;
  if (p) {
    $('.pick__img', box).style.backgroundImage = `url(assets/img/${p.img}.webp)`;
    $('small', box).textContent = p.code + ' · ' + p.brand;
    $('b', box).textContent = p.name;
    const chip = $$('input[name=interesse]', form).find(i => i.value === p.cat);
    if (chip && !chip.checked) chip.checked = true;
    if (flash) { box.classList.remove('is-new'); void box.offsetWidth; box.classList.add('is-new'); }
  }
  if (typeof renderOrder === 'function') { renderOrder(); formProg(); }
};
['#f-roda', '#f-susp'].forEach(id => $(id).addEventListener('change', e => pickProduct(e.target, true)));
$$('.pick__x', form).forEach(b => b.addEventListener('click', () => { const sel = $('#' + b.closest('.pick').dataset.sel); sel.value = ''; pickProduct(sel); sel.focus(); }));

/* montar o pedido: cada item marcado abre as opções e entra no resumo */
const fv = n => (form.elements[n] && form.elements[n].value || '').trim();
const orderLines = () => {
  const on = v => $$('input[name=interesse]', form).some(i => i.value === v && i.checked);
  const lines = [];
  const model = v => { const p = byCode(v); return p ? p.code + ' · ' + p.brand + ' ' + p.name : (v || 'quero uma indicação').toLowerCase(); };
  if (on('Rodas')) lines.push('Roda — modelo: ' + model(fv('roda_modelo')) + ' · ' + fv('rodas_qtd').toLowerCase() + ' · ' + (fv('rodas_aro') === 'Ainda não sei' ? 'aro a confirmar' : fv('rodas_aro').toLowerCase()));
  if (on('Pneus')) lines.push('Pneu — marca: ' + fv('pneu_marca').replace(' (conto abaixo)', '').replace(/^(Quero|Outra)/, m => m.toLowerCase()) + ' · ' + fv('pneus_qtd') + ' · ' + (fv('pneus_medida') ? 'medida ' + fv('pneus_medida') : 'medida a confirmar'));
  if (on('Suspensão')) lines.push('Suspensão — ' + model(fv('susp_tipo')) + ' · para ' + fv('susp_obj').toLowerCase());
  if (on('Alinhamento e balanceamento')) lines.push(fv('alin_tipo'));
  return lines;
};
const summaryLines = () => {
  const l = orderLines(), m = fv('mensagem');
  if (m) l.push('Desejo — ' + (m.length > 60 ? m.slice(0, 57) + '…' : m));
  if (foto.files.length) l.push('Foto anexada');
  return l;
};
let lastLines = [];
const renderOrder = () => {
  $$('.opt-panel', form).forEach(pn => {
    const on = $$('input[name=interesse]', form).some(i => i.value === pn.dataset.for && i.checked);
    if (on && pn.hidden) { pn.hidden = false; pn.classList.remove('is-in'); void pn.offsetWidth; pn.classList.add('is-in'); }
    else if (!on) pn.hidden = true;
  });
  const lines = summaryLines(), list = $('#order-list');
  list.innerHTML = lines.length ? lines.map(l => `<li${lastLines.includes(l) ? '' : ' class="is-new"'}>${esc(l)}</li>`).join('') : '<li class="order__empty">Monte o pedido, conte o que deseja ou mande uma foto.</li>';
  const n = $('#order-n'); if (+n.textContent !== lines.length) { n.textContent = lines.length; n.classList.remove('is-bump'); void n.offsetWidth; n.classList.add('is-bump'); }
  lastLines = lines;
};
form.addEventListener('change', renderOrder); form.addEventListener('input', e => { if (e.target.name === 'pneus_medida' || e.target.name === 'mensagem') renderOrder(); });


const foto = $('#f-foto'), drop = $('.drop');
const setFoto = () => {
  const f = foto.files[0], prev = $('.drop__prev');
  if (f && (!/^image\//.test(f.type) || f.size > 15e6)) { foto.value = ''; $('#ferr').textContent = 'Envie uma imagem (JPG ou PNG) de até 15 MB.'; return setFoto(); }
  drop.classList.toggle('has-file', !!f);
  $('#ffoto-x').hidden = !f;
  if (prev.dataset.url) URL.revokeObjectURL(prev.dataset.url);
  prev.hidden = !f; prev.style.backgroundImage = ''; delete prev.dataset.url;
  if (f) { prev.dataset.url = URL.createObjectURL(f); prev.style.backgroundImage = `url(${prev.dataset.url})`; $('.drop__txt b').textContent = f.name.length > 28 ? f.name.slice(0, 25) + '…' : f.name; $('.drop__txt span').textContent = 'Toque para trocar a foto'; }
  else { $('.drop__txt b').textContent = 'Toque para enviar uma foto'; $('.drop__txt span').textContent = 'Do carro, da roda ou da medida do pneu'; }
};
foto.addEventListener('change', () => { setFoto(); renderOrder(); formProg(); });
$('#ffoto-x').addEventListener('click', () => { foto.value = ''; setFoto(); renderOrder(); formProg(); foto.focus(); });
['dragenter','dragover'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add('is-over'); }));
['dragleave','drop'].forEach(t => drop.addEventListener(t, () => drop.classList.remove('is-over')));
drop.addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer.files.length) { foto.files = e.dataTransfer.files; setFoto(); renderOrder(); formProg(); } });

/* máscara simples de telefone */
$('#f-tel').addEventListener('input', e => {
  const d = e.target.value.replace(/\D/g, '').slice(0, 11);
  e.target.value = d.length > 10 ? `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}` : d.length > 6 ? `(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}` : d.length > 2 ? `(${d.slice(0,2)}) ${d.slice(2)}` : d;
});

form.addEventListener('submit', async e => {
  e.preventDefault();
  const err = $('#ferr'); err.textContent = '';
  const data = Object.fromEntries(new FormData(form));
  const file = foto.files[0]; delete data.foto;
  data.interesse = $$('input[name=interesse]:checked', form).map(i => i.value);
  const bad = [];
  ['nome','whatsapp','carro'].forEach(k => { const el = form.elements[k], ok = k === 'whatsapp' ? el.value.replace(/\D/g,'').length >= 10 : el.value.trim().length > 1; el.setAttribute('aria-invalid', String(!ok)); if (!ok) bad.push(el); });
  if (!data.interesse.length && !(data.mensagem || '').trim() && !file) { err.textContent = 'Monte seu pedido, conte o que você deseja ou envie uma foto.'; $('#f-msg').focus(); return; }
  if (bad.length) { err.textContent = 'Confira nome, WhatsApp com DDD e o carro.'; bad[0].focus(); return; }

  const params = new URLSearchParams(location.search);
  const lead = {...data, origem: params.get('utm_source') || document.referrer || 'direto', campanha: params.get('utm_campaign') || '', pagina: location.pathname, data: new Date().toLocaleString('pt-BR')};
  if (LEAD_ENDPOINT) { try { await fetch(LEAD_ENDPOINT, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(lead)}); } catch (_) { /* o WhatsApp abaixo ainda leva o pedido */ } }
  window.dataLayer = window.dataLayer || []; window.dataLayer.push({event:'orcamento_enviado', interesse: data.interesse.join(', ')});

  const lines = orderLines();
  const msg = `Olá, NT Pneus! Vim pelo site e quero um orçamento.\n\n*Nome:* ${data.nome}\n*Carro:* ${data.carro}${lines.length ? `\n\n*Meu pedido:*\n${lines.map(l => '• ' + l).join('\n')}` : ''}${(data.mensagem || '').trim() ? `\n\n*O que eu desejo:* ${data.mensagem.trim()}` : ''}${(data.obs || '').trim() ? `\n\n*Observação:* ${data.obs.trim()}` : ''}${file ? '\n\n📷 Tenho uma foto do que eu quero, vou enviar aqui na conversa.' : ''}`;
  $('#fwa').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  photoStep(file);
  $('.form__body').hidden = true; const ok = $('#fok'); ok.hidden = false; ok.focus();
});

/* foto depois do envio: no celular compartilha direto, no computador copia para colar na conversa */
let sentFile = null;
const canShareFile = f => !!(f && navigator.canShare && navigator.canShare({files:[f]}));
const photoStep = f => {
  sentFile = f || null;
  const box = $('#fphoto'); box.hidden = !f;
  if (!f) return;
  $('.fphoto__img').style.backgroundImage = `url(${URL.createObjectURL(f)})`;
  const share = canShareFile(f);
  $('#fshare').hidden = !share;
  $('#fphoto-note').textContent = share
    ? '1) Toque em Continuar no WhatsApp e envie a mensagem. 2) Volte aqui, toque em Enviar a foto e escolha a conversa da NT Pneus.'
    : 'Ao tocar em Continuar no WhatsApp, a foto é copiada. Na conversa, cole com Ctrl+V (ou anexe pelo clipe).';
};
const toPng = f => new Promise((res, rej) => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0); c.toBlob(b => b ? res(b) : rej(), 'image/png'); }; im.onerror = rej; im.src = URL.createObjectURL(f); });
$('#fwa').addEventListener('click', () => {
  if (!sentFile || canShareFile(sentFile) || !navigator.clipboard || !window.ClipboardItem) return;
  navigator.clipboard.write([new ClipboardItem({'image/png': toPng(sentFile)})])
    .then(() => { $('#fphoto-note').textContent = 'Foto copiada! Na conversa da NT Pneus, cole com Ctrl+V.'; })
    .catch(() => { $('#fphoto-note').textContent = 'Na conversa, anexe a foto pelo clipe.'; });
});
$('#fshare').addEventListener('click', () => { if (sentFile) navigator.share({files:[sentFile], title:'Foto para orçamento — NT Pneus'}).catch(() => {}); });
$('#fnew').addEventListener('click', () => { form.reset(); setFoto(); pickProduct($('#f-roda')); pickProduct($('#f-susp')); renderOrder(); $('#fok').hidden = true; $('.form__body').hidden = false; $('#f-nome').focus(); });
/* todo link de WhatsApp leva uma mensagem pronta, conforme o lugar do clique */
$$('a[href^="https://wa.me/"]').forEach(a => {
  if (a.id === 'fwa' || a.href.includes('text=')) return;
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá, NT Pneus! ' + (a.dataset.wa || 'Vim pelo site e gostaria de atendimento.'))}`;
  a.target = '_blank'; a.rel = 'noopener';
});

/* atendimento lateral: abre o painel e manda a mensagem pronta para o WhatsApp */
{
  const tab = $('#att-open'), att = $('#att'), af = $('#att-form');
  let lastFocus = null;
  /* no celular o botão só aparece junto com a barra de baixo, para não cobrir textos da página */
  const phone = matchMedia('(max-width:600px)');
  const showTab = () => tab.classList.toggle('is-on', scrollY > innerHeight * (phone.matches ? .6 : .5) || att.classList.contains('is-open'));
  addEventListener('scroll', showTab, {passive:true}); setTimeout(showTab, 1500);
  setTimeout(() => { if (!phone.matches) tab.classList.add('is-on'); }, 6000);
  setTimeout(() => { tab.classList.add('is-hint'); setTimeout(() => tab.classList.remove('is-hint'), 5000); }, 9000);
  const open = () => { lastFocus = document.activeElement; att.hidden = false; document.body.classList.add('att-lock'); requestAnimationFrame(() => requestAnimationFrame(() => att.classList.add('is-open'))); tab.setAttribute('aria-expanded', 'true'); setTimeout(() => af.elements.nome.focus(), 350); };
  const close = () => { att.classList.remove('is-open'); document.body.classList.remove('att-lock'); tab.setAttribute('aria-expanded', 'false'); setTimeout(() => { att.hidden = true; }, 450); if (lastFocus) lastFocus.focus(); };
  tab.addEventListener('click', open);
  att.addEventListener('click', e => { if (e.target.closest('[data-att-close]')) close(); });
  addEventListener('keydown', e => {
    if (att.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { const f = [...att.querySelectorAll('button, input, select, textarea')].filter(el => !el.disabled && el.offsetParent); const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  af.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(af)), err = $('.att__err', af);
    const bad = ['nome', 'msg'].filter(k => (d[k] || '').trim().length < 2);
    ['nome', 'msg'].forEach(k => af.elements[k].setAttribute('aria-invalid', String(bad.includes(k))));
    if (bad.length) { err.textContent = 'Preencha seu nome e a mensagem.'; af.elements[bad[0]].focus(); return; }
    err.textContent = '';
    const text = `Olá, NT Pneus! Vim pelo site.\n\n*Nome:* ${d.nome.trim()}\n*Unidade:* ${d.unidade}\n*Assunto:* ${d.assunto}\n\n${d.msg.trim()}`;
    (window.dataLayer = window.dataLayer || []).push({event:'atendimento_lateral', assunto:d.assunto, unidade:d.unidade});
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    af.reset(); close();
  });
}

/* contato: estrelas individuais e destaque do dia de hoje */
$$('.unit__rate .stars').forEach(st => { st.innerHTML = [...st.textContent].map((c, i) => `<i style="--i:${i}">${c}</i>`).join(''); });
{ const d = new Date().getDay(); const row = $$('.hours [data-days]').find(r => r.dataset.days.split(',').includes(String(d))); if (row) { row.classList.add('is-today'); $('dt', row).insertAdjacentHTML('beforeend', '<span class="today">Hoje</span>'); } }
/* progresso do formulário: 4 itens (interesse, nome, WhatsApp, carro) */
const formProg = () => {
  const okK = k => { const el = form.elements[k]; return k === 'whatsapp' ? el.value.replace(/\D/g,'').length >= 10 : el.value.trim().length > 1; };
  const checks = [$$('input[name=interesse]:checked', form).length > 0 || fv('mensagem').length > 2 || !!foto.files.length, ...['nome','whatsapp','carro'].map(k => { const ok = okK(k); form.elements[k].closest('.field').classList.toggle('is-ok', ok); return ok; })];
  const n = checks.filter(Boolean).length;
  form.style.setProperty('--fp', n / 4);
  $('.form__prog-txt b', form).textContent = n;
  form.classList.toggle('is-ready', n === 4);
};
form.addEventListener('input', formProg); form.addEventListener('change', formProg);
$('#fnew').addEventListener('click', formProg);
$$('a[href*="wa.me"]').forEach(a => a.addEventListener('click', () => { (window.dataLayer = window.dataLayer || []).push({event:'clique_whatsapp'}); }));

/* cabeçalho e barra do celular */
const hdr = $('#hdr'), mbar = $('.mbar');
const onScroll = () => { const y = scrollY; hdr.classList.toggle('is-solid', y > 40); mbar.classList.toggle('is-on', y > innerHeight * .6); };
addEventListener('scroll', onScroll, {passive:true}); onScroll();

/* lembrete do botão principal: um pulso, uma vez */
setTimeout(() => $$('[data-pulse]').forEach(b => b.classList.add('is-pulse')), 8000);

/* números */
const fmt = (v, dec) => dec ? v.toFixed(dec).replace('.', ',') : String(Math.round(v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

if (!hasGsap || reduce) {
  /* sem animação: passos da roda alternam com o scroll de forma simples */
  const steps = $$('.spin__steps li');
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { steps.forEach(s => s.classList.remove('is-on')); en.target.classList.add('is-on'); } }), {rootMargin:'-45% 0px -45% 0px'});
  steps.forEach(s => io.observe(s));
} else {
  const {gsap, ScrollTrigger} = window;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ease:'power3.out'});
  /* celular: a barra de endereço que aparece e some não recalcula as animações (evita pulos) */
  ScrollTrigger.config({ignoreMobileResize:true});
  const wide = matchMedia('(min-width: 861px)').matches;
  const touch = matchMedia('(hover: none), (pointer: coarse)').matches;

  /* abertura: moldura se desenha, manchete entra inclinada */
  const tl = gsap.timeline({delay:.15});
  const clipFrom = wide ? 'polygon(100% 0, 100% 0, 100% 100%, 80% 100%)' : 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)';
  const clipTo = wide ? 'polygon(27% 0, 100% 0, 100% 100%, 7% 100%)' : 'polygon(0% 0%, 100% 0%, 100% 95%, 0% 100%)';
  tl.fromTo('.hero__img', {clipPath:clipFrom}, {clipPath:clipTo, duration:1.2, ease:'expo.inOut', clearProps:'clipPath'}, 0)
    .from('.hero__img img', {scale:wide ? 1.35 : 1.15, duration:wide ? 1.8 : 1.3, ease:'power2.out'}, 0)
    .from('.hero__slash i', {scaleY:0, duration:.7, stagger:.12, ease:'power3.inOut'}, .55)
    .from('.hero__title .ln > span', {yPercent:110, skewY:7, duration:.9, stagger:.12}, .25)
    .from('.hero [data-rise]', {y:28, autoAlpha:0, duration:.7, stagger:.08}, .6)
    .from('.speed--hero i', {scaleX:0, transformOrigin:'right', duration:.6, stagger:.08}, .9)
    .from('.hdr', {yPercent:-100, duration:.6}, .2);

  gsap.to('.hero__img img', {yPercent:wide ? 8 : 4, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
  gsap.to('.hero__marquee', {xPercent:-12, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});

  gsap.from('.svc__item', {y:40, autoAlpha:0, duration:.7, stagger:.08, scrollTrigger:{trigger:'.svc', start:'top 88%'}});

  const mm = gsap.matchMedia();

  /* roda que gira com a rolagem; no desktop a seção fica presa enquanto os 3 argumentos passam */
  const steps = $$('.spin__steps li');
  const setStep = p => { const i = Math.min(steps.length - 1, Math.floor(p * steps.length)); steps.forEach((s, k) => s.classList.toggle('is-on', k === i)); };
  mm.add('(min-width: 861px)', () => {
    gsap.timeline({scrollTrigger:{trigger:'.spin', start:'top top', end:'+=160%', pin:true, scrub:.6, onUpdate:s => setStep(s.progress)}})
      .fromTo('.spin__wheel img', {rotation:-200}, {rotation:340, ease:'none'}, 0)
      .fromTo('.spin__wheel', {xPercent:-30, scale:.8}, {xPercent:0, scale:1, ease:'power2.out', duration:.35}, 0);
  });
  mm.add('(max-width: 860px)', () => {
    gsap.fromTo('.spin__wheel img', {rotation:-120}, {rotation:240, ease:'none', scrollTrigger:{trigger:'.spin', start:'top bottom', end:'bottom top', scrub:.4, onUpdate:s => setStep(Math.min(.99, Math.max(0, (s.progress - .3) / .45)))}});
  });

  gsap.utils.toArray('.pj img').forEach(img => gsap.to(img, {scale:1, ease:'none', scrollTrigger:{trigger:'.proj', start:'top bottom', end:'bottom top', scrub:true}}));

  /* faixas de velocidade cruzando a tela */
  gsap.from('.speedline i', {scaleX:0, stagger:.1, ease:'none', scrollTrigger:{trigger:'.speedline', start:'top 95%', end:'top 45%', scrub:true}});

  /* vitrine: cards entram em alta velocidade da direita, fotos abrem como cortina, selos saltam */
  gsap.timeline({scrollTrigger:{trigger:'#cards', start:'top 85%'}})
    .from('.card', {xPercent:55, skewX:-10, autoAlpha:0, duration:.9, stagger:.07, ease:'expo.out'})
    .fromTo('.card__media', {clipPath:'inset(0 100% 0 0)'}, {clipPath:'inset(0 0% 0 0)', duration:.8, stagger:.07, ease:'power3.inOut', clearProps:'clipPath'}, .1)
    .from('.card__tag', {scale:0, rotation:-12, duration:.5, stagger:.07, ease:'back.out(2.2)'}, .6)
    .from('.card__body > *', {y:16, autoAlpha:0, duration:.5, stagger:.02}, .45);

  /* trilhos (vitrine e projetos): o item mais perto do centro ganha o destaque, o contador
     e a barra acompanham, e os itens inclinam com a velocidade */
  const clamp = gsap.utils.clamp;
  const centerOn = (els, mid, prev) => {
    let best = -1, bestD = Infinity;
    els.forEach((c, i) => { const r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bestD) { bestD = d; best = i; } });
    if (best !== prev) els.forEach((c, i) => c.classList.toggle('is-center', i === best));
    return best;
  };
  const makeRail = (els, meta, {imgs, skewMax}) => {
    const count = $('.rail-count b', meta), bar = $('.rail-bar i', meta);
    $('.rail-count small', meta).textContent = String(els.length).padStart(2, '0');
    const skew = gsap.quickTo(els, 'skewX', {duration:.45, ease:'power3'});
    let cur = -1, settle, flow = false;
    const update = (progress, v) => {
      const mid = innerWidth / 2;
      els.forEach((c, i) => {
        const r = c.getBoundingClientRect(), off = (r.left + r.width / 2 - mid) / innerWidth;
        if (imgs) imgs[i].style.setProperty('--px', clamp(-22, 22, off * -40).toFixed(1) + 'px');
        /* celular: o item do centro em tamanho cheio, os vizinhos menores e girados (efeito vitrine) */
        if (flow) gsap.set(c, {scale:1 - Math.min(.12, Math.abs(off) * .16), rotationY:clamp(-16, 16, off * -26), transformPerspective:900});
      });
      const prev = cur; cur = centerOn(els, mid, cur);
      if (cur !== prev) {
        count.textContent = String(cur + 1).padStart(2, '0');
        gsap.fromTo(count, {yPercent:60, autoAlpha:0}, {yPercent:0, autoAlpha:1, duration:.3, overwrite:true});
      }
      gsap.set(bar, {scaleX:clamp(0, 1, progress)});
      if (v !== undefined) { skew(clamp(-skewMax, skewMax, v)); clearTimeout(settle); settle = setTimeout(() => skew(0), 140); }
    };
    update.setFlow = on => { flow = on; if (!on) gsap.set(els, {clearProps:'scale,rotationY,transformPerspective'}); };
    return update;
  };

  const rail = $('#cards'), cardEls = $$('.card', rail);
  const cardsRail = makeRail(cardEls, $('#cards-meta'), {imgs:cardEls.map(c => $('.card__media img', c)), skewMax:touch ? 4 : 7});
  const pjEls = $$('.pj'), projRail = makeRail(pjEls, $('#track-meta'), {skewMax:touch ? 4 : 6});

  /* computador: a vitrine rola de lado por conta própria (setas, arrastar ou trackpad) */
  mm.add('(min-width: 861px)', () => {
    let lastX = rail.scrollLeft, ticking = false;
    const paint = () => {
      ticking = false;
      const max = rail.scrollWidth - rail.clientWidth;
      cardsRail(max > 0 ? rail.scrollLeft / max : 0, (rail.scrollLeft - lastX) * -.35);
      lastX = rail.scrollLeft;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
    rail.addEventListener('scroll', onScroll, {passive:true});
    paint();
    gsap.fromTo('.prod .ghost', {xPercent:5}, {xPercent:-35, ease:'none', scrollTrigger:{trigger:'.prod', start:'top bottom', end:'bottom top', scrub:true}});
    /* projetos: trilho horizontal preso */
    const track = $('#track');
    const dist = () => Math.max(0, track.scrollWidth - (innerWidth - track.getBoundingClientRect().left) + 48);
    gsap.to(track, {x:() => -dist(), ease:'none', scrollTrigger:{trigger:'.proj', start:'top top', end:() => '+=' + dist(), pin:true, scrub:.5, invalidateOnRefresh:true,
      onUpdate:self => { projRail(self.progress, self.getVelocity() / -500); gsap.set('.ghost--proj', {xPercent:-self.progress * 40}); }}});
    projRail(0);
    return () => rail.removeEventListener('scroll', onScroll);
  });

  /* celular: vitrine e projetos ficam presos e o trilho corre de lado com a rolagem para baixo */
  mm.add('(max-width: 860px)', () => {
    const pinRail = (section, track, ghost, update) => {
      section.classList.add('is-pinned');
      update.setFlow(true);
      /* o trilho vai do primeiro item centralizado até o último centralizado,
         e a rolagem se encaixa em cada item quando o dedo solta */
      const items = [...track.children], n = items.length;
      /* posição de layout (ignora escala e giro 3D dos itens) */
      const trackLeft = () => track.getBoundingClientRect().left - gsap.getProperty(track, 'x');
      const xFor = i => innerWidth / 2 - (trackLeft() + items[i].offsetLeft + items[i].offsetWidth / 2);
      const span = () => Math.max(1, xFor(0) - xFor(n - 1));
      const st = gsap.fromTo(track, {x:() => xFor(0)}, {x:() => xFor(n - 1), ease:'none', immediateRender:true, scrollTrigger:{
        trigger:section, start:'top top', end:() => '+=' + span() * 1.15, pin:true, scrub:.5,
        snap:{snapTo:1 / (n - 1), inertia:false, duration:{min:.2, max:.5}, delay:.08, ease:'power1.inOut'},
        anticipatePin:1, invalidateOnRefresh:true, refreshPriority:1,
        onUpdate:self => {
          update(self.progress, self.getVelocity() / -450);
          gsap.set(ghost, {xPercent:-self.progress * 45});
        }}});
      update(0);
      return () => { section.classList.remove('is-pinned'); update.setFlow(false); st.scrollTrigger && st.scrollTrigger.kill(); gsap.set(track, {clearProps:'x'}); };
    };
    const offCards = pinRail($('.prod'), rail, $('.prod .ghost'), cardsRail);
    const offProj = pinRail($('.proj'), $('#track'), $('.ghost--proj'), projRail);
    return () => { offCards(); offProj(); };
  });

  /* vitrine: arrastar com o mouse no computador */
  mm.add('(hover: hover) and (pointer: fine)', () => {
    let down = false, moved = false, sx = 0, sl = 0;
    const start = e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; };
    const move = e => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 6) { moved = true; rail.classList.add('is-drag'); }
      if (moved) rail.scrollLeft = sl - dx;
    };
    const end = () => {
      if (!down) return; down = false;
      if (moved) {
        rail.classList.remove('is-drag');
        const w = cardEls[0].offsetWidth + 24, target = Math.round(rail.scrollLeft / w) * w;
        rail.scrollTo({left: target, behavior: 'smooth'});
        setTimeout(() => { moved = false; }, 60);
      }
    };
    const block = e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    const noGhost = e => e.preventDefault();
    rail.addEventListener('dragstart', noGhost);
    rail.addEventListener('pointerdown', start);
    addEventListener('pointermove', move);
    addEventListener('pointerup', end);
    rail.addEventListener('click', block, true);
    return () => { rail.removeEventListener('dragstart', noGhost); rail.removeEventListener('pointerdown', start); removeEventListener('pointermove', move); removeEventListener('pointerup', end); rail.removeEventListener('click', block, true); };
  });
  /* cada bloco de texto entra quando chega */
  gsap.utils.toArray('.proj__head, .how, .loja__copy, .quote__copy, .faq').forEach(sec => {
    gsap.fromTo([...sec.children].filter(el => !el.classList.contains('h2')), {y:30, autoAlpha:0}, {y:0, autoAlpha:1, duration:.7, stagger:.06, overwrite:true, scrollTrigger:{trigger:sec, start:'top 82%'}});
  });

  /* linha de progresso dos 5 passos */
  const howTrack = $('.how__track'), howLis = $$('.how__steps li'), howWheel = $('.how__wheel');
  howTrack.classList.add('is-anim');
  const vertHow = matchMedia('(max-width: 1100px)');
  const markSteps = () => {
    const w = howWheel.getBoundingClientRect(), cx = w.left + w.width / 2, cy = w.top + w.height / 2;
    let cur = -1;
    howLis.forEach((li, i) => {
      const r = li.getBoundingClientRect();
      const on = vertHow.matches ? cy >= r.top - 2 : cx >= r.left - 2;
      li.classList.toggle('is-on', on);
      if (on) cur = i;
    });
    howLis.forEach((li, i) => li.classList.toggle('is-cur', i === cur));
  };
  gsap.fromTo(howTrack, {'--p':0}, {'--p':1, ease:'none', onUpdate:markSteps, onComplete:markSteps, scrollTrigger:{trigger:howTrack, start:() => vertHow.matches ? 'top 70%' : 'top 80%', end:() => vertHow.matches ? 'bottom 55%' : 'bottom 60%', scrub:.6, invalidateOnRefresh:true}});
  gsap.from(howLis, {y:40, autoAlpha:0, stagger:.12, duration:.7, scrollTrigger:{trigger:howTrack, start:'top 85%'}});

  /* a loja: moldura se desenha e números contam */
  gsap.fromTo('.loja .frame', {clipPath:'polygon(0 0, 0 0, 0 0, 0 0)'}, {clipPath:'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration:1.3, ease:'power2.inOut', scrollTrigger:{trigger:'.loja__pic', start:'top 75%'}});
  gsap.from('.loja__pic img', {scale:1.15, duration:1.6, ease:'power2.out', scrollTrigger:{trigger:'.loja__pic', start:'top 80%'}});
  $$('[data-count]').forEach(el => {
    const to = +el.dataset.count, from = +(el.dataset.from || 0), dec = +(el.dataset.dec || 0), o = {v:from};
    gsap.to(o, {v:to, duration:1.8, ease:'power2.out', scrollTrigger:{trigger:el, start:'top 90%'}, onUpdate:() => { el.textContent = fmt(o.v, dec); }});
  });

  /* contato: unidades entram, a borda vermelha se desenha, horários aparecem linha a linha */
  gsap.from('.contact .eyebrow', {y:20, autoAlpha:0, duration:.6, scrollTrigger:{trigger:'.contact', start:'top 80%'}});
  const unitTl = gsap.timeline({scrollTrigger:{trigger:'.units', start:'top 82%'}});
  unitTl.from('.unit', {y:70, rotationX:-12, transformPerspective:900, transformOrigin:'50% 0%', autoAlpha:0, duration:.8, stagger:.15, ease:'power3.out', clearProps:'transform'})
    .fromTo('.unit', {'--draw':0}, {'--draw':1, duration:.7, stagger:.15, ease:'power2.inOut'}, .25)
    .fromTo('.unit__pic', {clipPath:'inset(0 0 100% 0)'}, {clipPath:'inset(0 0 0% 0)', duration:.9, stagger:.15, ease:'power3.inOut', clearProps:'clipPath'}, .2)
    .from('.unit__pic img', {scale:1.18, duration:1.4, stagger:.15, ease:'power2.out', clearProps:'transform'}, .2)
    .from('.unit__pin', {y:-40, autoAlpha:0, duration:.6, stagger:.15, ease:'bounce.out'}, .4)
    .from('.unit__addr, .unit__sub', {y:16, autoAlpha:0, duration:.5, stagger:.06}, .45)
    .from('.unit__rate .stars i', {scale:0, rotation:-90, duration:.4, stagger:.05, ease:'back.out(3)'}, .7)
    .from('.unit__btns .btn', {y:16, autoAlpha:0, duration:.45, stagger:.05}, .8);
  gsap.timeline({scrollTrigger:{trigger:'.tires', start:'top 85%'}})
    .from('.tires .eyebrow, .tires__t', {y:20, autoAlpha:0, duration:.6, stagger:.08})
    .from('.tire', {y:30, scale:.9, autoAlpha:0, duration:.55, stagger:{each:.07, grid:'auto', from:'start'}, ease:'back.out(1.6)', clearProps:'transform'}, .15)
    .from('.tires__note', {autoAlpha:0, duration:.5}, '-=.2');
  gsap.timeline({scrollTrigger:{trigger:'.hours', start:'top 85%'}})
    .fromTo('.hours div', {'--draw':0}, {'--draw':1, duration:.6, stagger:.08, ease:'power2.out'})
    .from('.hours dt, .hours dd', {x:-20, autoAlpha:0, duration:.45, stagger:.04}, .1)
    .from('.today', {scale:0, duration:.4, ease:'back.out(3)'}, '-=.2');

  gsap.timeline({scrollTrigger:{trigger:'.revs', start:'top 82%'}})
    .from('.revs__head > *', {y:24, autoAlpha:0, duration:.6, stagger:.08})
    .from('.rev', {y:50, rotation:(i) => i % 2 ? 2 : -2, autoAlpha:0, duration:.7, stagger:.12, ease:'power3.out', clearProps:'transform'}, .2)
    .from('.rev__stars', {clipPath:'inset(0 100% 0 0)', duration:.6, stagger:.12, ease:'power2.out'}, .5)
    .from('.revs__all', {autoAlpha:0, x:-20, duration:.5}, '-=.3');

  /* formulário: a moldura se desenha, os campos entram em sequência */
  gsap.timeline({scrollTrigger:{trigger:'.form', start:'top 80%'}})
    .from('.form', {y:60, autoAlpha:0, duration:.7, ease:'power3.out'})
    .fromTo('.form', {clipPath:'polygon(0 0, 0 0, 0 0, 0 0)'}, {clipPath:'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration:.9, ease:'power2.inOut', clearProps:'clipPath'}, 0)
    .from('.form__prog', {scaleX:0, transformOrigin:'0 50%', duration:.5}, .45)
    .from('.form .field', {x:-40, autoAlpha:0, duration:.5, stagger:.08, ease:'power2.out'}, .5)
    .from('.chips--form label', {scale:.6, autoAlpha:0, duration:.4, stagger:.05, ease:'back.out(2)'}, .6)
    .from('.form button[type=submit]', {y:20, autoAlpha:0, duration:.5}, '-=.2');
  gsap.from('.quote__side .ig', {y:40, autoAlpha:0, duration:.8, ease:'power3.out', scrollTrigger:{trigger:'.quote__side .ig', start:'top 92%'}});
  gsap.from('.review', {y:30, autoAlpha:0, duration:.7, scrollTrigger:{trigger:'.review', start:'top 90%'}});

  /* barra vermelha de progresso da leitura */
  const bar = document.createElement('div');
  bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  gsap.to(bar, {scaleX:1, ease:'none', scrollTrigger:{start:0, end:'max', scrub:.3}});

  /* títulos: cada palavra sobe inclinada, como a manchete da capa */
  $$('.h2').forEach(h => {
    h.innerHTML = h.textContent.trim().split(/\s+/).map(w => `<span class="w"><span>${esc(w)}</span></span>`).join(' ');
    gsap.from(h.querySelectorAll('.w > span'), {yPercent:115, skewY:9, duration:.85, stagger:.045, ease:'power4.out', scrollTrigger:{trigger:h, start:'top 88%'}});
  });

  /* ícones dos serviços giram para o lugar, como uma roda */
  gsap.from('.svc__item svg', {rotation:-200, scale:.3, duration:1, stagger:.08, ease:'back.out(1.6)', scrollTrigger:{trigger:'.svc', start:'top 88%'}});

  /* cortina vermelha revela a foto */
  const wipeTl = box => {
    const w = document.createElement('i'); w.className = 'wipe'; w.setAttribute('aria-hidden', 'true'); box.appendChild(w);
    const img = box.querySelector('img');
    gsap.set(img, {autoAlpha:0});
    return gsap.timeline({paused:true})
      .to(w, {scaleX:1, duration:.5, ease:'power3.in'})
      .set(img, {autoAlpha:1})
      .set(w, {transformOrigin:'100% 50%'})
      .to(w, {scaleX:0, duration:.55, ease:'power3.out'});
  };
  const lojaWipe = wipeTl($('.loja__pic'));
  ScrollTrigger.create({trigger:'.loja__pic', start:'top 78%', once:true, onEnter:() => lojaWipe.play()});
  /* celular: os projetos rolam para o lado, então cada foto abre quando entra de fato na tela */
  mm.add('(max-width: 860px)', () => {
    const pjs = $$('.pj'), tls = new Map(pjs.map(pj => [pj, wipeTl(pj)]));
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { tls.get(en.target).play(); io.unobserve(en.target); }
    }), {threshold:.45});
    pjs.forEach(pj => io.observe(pj));
    return () => io.disconnect();
  });

  /* capa: o texto sobe mais rápido que a foto ao rolar (profundidade).
     No celular o texto da capa fica abaixo da foto, então ele não esmaece. */
  mm.add('(min-width: 861px)', () => {
    gsap.to('.hero__inner', {yPercent:-14, opacity:.25, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
    gsap.to('.hero__slash', {xPercent:-8, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
  });

  /* faixas que se movem sozinhas aceleram e inclinam com a velocidade da rolagem.
     Só as visíveis entram, e no toque o efeito é mais contido. */
  const marqs = $$('.marq').filter(m => m.offsetParent !== null);
  const anims = marqs.map(m => m.getAnimations ? m.getAnimations()[0] : null);
  const skews = marqs.map(m => gsap.quickTo([...m.children], 'skewX', {duration:.5, ease:'power3'}));
  const maxBoost = touch ? 2.5 : 6, maxSkew = touch ? 6 : 14;
  let boost = 0, tilted = false, rate = 1;
  ScrollTrigger.create({start:0, end:'max', onUpdate:self => {
    const v = self.getVelocity();
    boost = Math.max(boost, Math.min(maxBoost, Math.abs(v) / 350));
    skews.forEach(f => f(gsap.utils.clamp(-maxSkew, maxSkew, -v / 160)));
    tilted = true;
  }});
  gsap.ticker.add(() => {
    if (boost < .01 && rate === 1) return; /* parado: nada a fazer neste quadro */
    boost = boost < .01 ? 0 : boost * .93;
    rate = boost ? 1 + boost : 1;
    anims.forEach(a => { if (a) a.playbackRate = rate; });
    if (tilted && boost < .05) { skews.forEach(f => f(0)); tilted = false; }
  });

  /* só com mouse: foto da capa acompanha o cursor, cards inclinam em 3D, botões são atraídos */
  mm.add('(hover: hover) and (pointer: fine) and (min-width: 861px)', () => {
    const hero = $('.hero');
    const px = gsap.quickTo('.hero__img img', 'x', {duration:1, ease:'power3'});
    const py = gsap.quickTo('.hero__img img', 'y', {duration:1, ease:'power3'});
    const tx = gsap.quickTo('.hero__title', 'x', {duration:1.2, ease:'power3'});
    const sx = gsap.quickTo('.hero__slash', 'x', {duration:.9, ease:'power3'});
    const onHero = e => {
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      px(nx * -40); py(ny * -18); tx(nx * 14); sx(nx * 22);
    };
    hero.addEventListener('mousemove', onHero);

    const cleanups = [];
    $$('.card').forEach(card => {
      gsap.set(card, {transformPerspective:900});
      const rx = gsap.quickTo(card, 'rotationX', {duration:.5, ease:'power3'});
      const ry = gsap.quickTo(card, 'rotationY', {duration:.5, ease:'power3'});
      const cy = gsap.quickTo(card, 'y', {duration:.4, ease:'power3'});
      const move = e => { const r = card.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 14); rx(((e.clientY - r.top) / r.height - .5) * -12); cy(-8); };
      const leave = () => { rx(0); ry(0); cy(0); };
      card.addEventListener('mousemove', move); card.addEventListener('mouseleave', leave);
      cleanups.push(() => { card.removeEventListener('mousemove', move); card.removeEventListener('mouseleave', leave); });
    });

    $$('.btn--lg:not(.btn--full), .hdr__cta .btn').forEach(btn => {
      const bx = gsap.quickTo(btn, 'x', {duration:.5, ease:'power3'});
      const by = gsap.quickTo(btn, 'y', {duration:.5, ease:'power3'});
      const move = e => { const r = btn.getBoundingClientRect(); bx((e.clientX - r.left - r.width / 2) * .25); by((e.clientY - r.top - r.height / 2) * .35); };
      const leave = () => { bx(0); by(0); };
      btn.addEventListener('mousemove', move); btn.addEventListener('mouseleave', leave);
      cleanups.push(() => { btn.removeEventListener('mousemove', move); btn.removeEventListener('mouseleave', leave); });
    });

    return () => { hero.removeEventListener('mousemove', onHero); cleanups.forEach(f => f()); };
  });

  /* recalcula os pontos de fixação quando fontes e fotos terminam de carregar,
     para a seção da roda não ser fixada cedo demais por cima da capa */
  const refresh = () => ScrollTrigger.refresh();
  addEventListener('load', refresh);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  $$('img').forEach(img => { if (!img.complete) img.addEventListener('load', refresh, {once:true}); });
}
}
