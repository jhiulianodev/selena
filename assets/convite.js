(() => {
  'use strict';
  const C = window.CONVITE_CONFIG || {};
  const $ = (s) => document.querySelector(s);
  const abertura = $('#abertura'), cinema = $('#cinema'), convite = $('#convite');
  const video = $('#video'), prog = $('#progresso'), carregando = $('#carregando');
  const btnSom = $('#btnSom'), btnPular = $('#btnPular');

  /* ---------- Brilhos dourados (canvas) ---------- */
  const cv = $('#brilhos'), ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), parts = [], burst = [];
  function resize() {
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, W * H / 14000));
    parts = Array.from({ length: n }, () => novo(true));
  }
  function novo(qualquer) {
    return { x: Math.random() * W, y: qualquer ? Math.random() * H : H + 10, r: .6 + Math.random() * 1.8,
      v: .15 + Math.random() * .45, f: Math.random() * 6.28, s: Math.random() < .2 };
  }
  function estrela(x, y, r, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 3);
    g.addColorStop(0, 'rgba(255,246,214,.9)'); g.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 3, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#fff8e1'; ctx.beginPath();
    ctx.moveTo(0, -r * 3.2); ctx.quadraticCurveTo(0, 0, r * 3.2, 0); ctx.quadraticCurveTo(0, 0, 0, r * 3.2);
    ctx.quadraticCurveTo(0, 0, -r * 3.2, 0); ctx.quadraticCurveTo(0, 0, 0, -r * 3.2); ctx.fill(); ctx.restore();
  }
  let t0 = performance.now();
  function anima(t) {
    const dt = Math.min(50, t - t0); t0 = t;
    ctx.clearRect(0, 0, W, H);
    const visivel = !cinema.hidden ? .35 : 1;
    for (const p of parts) {
      p.y -= p.v * dt * .06; p.f += dt * .002; p.x += Math.sin(p.f) * .25;
      if (p.y < -10) Object.assign(p, novo(false));
      const a = (.35 + .65 * Math.abs(Math.sin(p.f * 1.7))) * visivel;
      if (p.s) estrela(p.x, p.y, p.r, a * .9);
      else { ctx.globalAlpha = a * .8; ctx.fillStyle = '#f7d27a'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
    }
    for (let i = burst.length - 1; i >= 0; i--) {
      const b = burst[i]; b.vy += .12; b.x += b.vx; b.y += b.vy; b.vida -= dt;
      b.rot += b.vr;
      if (b.vida <= 0 || b.y > H + 20) { burst.splice(i, 1); continue; }
      ctx.save(); ctx.globalAlpha = Math.min(1, b.vida / 600); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
      if (b.tipo === 0) estrela(0, 0, b.r, 1);
      else { ctx.fillStyle = b.cor; ctx.fillRect(-b.r * 2, -b.r, b.r * 4, b.r * 2); }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(anima);
  }
  function explosao(x, y, n = 120) {
    const cores = ['#f7cd60', '#fff1c4', '#d9a441', '#f4b6cb', '#ffffff', '#e9a0bd'];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, v = 3 + Math.random() * 9;
      burst.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, r: 1.5 + Math.random() * 2.5, vida: 1600 + Math.random() * 1400,
        tipo: Math.random() < .35 ? 0 : 1, cor: cores[i % cores.length], rot: Math.random() * 6, vr: (Math.random() - .5) * .3 });
    }
  }
  addEventListener('resize', resize); resize(); requestAnimationFrame(anima);

  /* ---------- Abrir o envelope ---------- */
  let aberto = false;
  function abrir() {
    if (aberto) return; aberto = true;
    const r = $('#btnAbrir').getBoundingClientRect();
    explosao(r.left + r.width / 2, r.top + r.height / 2, 90);
    if (navigator.vibrate) navigator.vibrate(30);
    abertura.classList.add('saindo');
    cinema.hidden = false;
    video.muted = false;
    const p = video.play();
    if (p && p.catch) p.catch(() => { video.muted = true; btnSom.textContent = '🔇'; video.play().catch(() => mostrarConvite()); });
    setTimeout(() => { abertura.hidden = true; }, 1200);
    setTimeout(() => { btnPular.classList.add('mostra'); btnSom.classList.add('mostra'); }, 2500);
  }
  abertura.addEventListener('click', abrir);
  abertura.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') abrir(); });

  video.addEventListener('playing', () => carregando.classList.add('some'));
  video.addEventListener('waiting', () => carregando.classList.remove('some'));
  video.addEventListener('timeupdate', () => { if (video.duration) prog.style.width = (video.currentTime / video.duration * 100) + '%'; });
  video.addEventListener('ended', () => mostrarConvite());
  const fontes = video.querySelectorAll('source');
  fontes[fontes.length - 1].addEventListener('error', () => { if (aberto) mostrarConvite(); });
  btnSom.addEventListener('click', (e) => { e.stopPropagation(); video.muted = !video.muted; btnSom.textContent = video.muted ? '🔇' : '🔊'; });
  btnPular.addEventListener('click', (e) => { e.stopPropagation(); mostrarConvite(); });

  let conviteVisto = false;
  function mostrarConvite() {
    if (!video.paused) video.pause();
    cinema.style.transition = 'opacity .9s'; cinema.style.opacity = '0';
    setTimeout(() => {
      cinema.hidden = true; cinema.style.opacity = '';
      abertura.hidden = true;
      convite.hidden = false;
      document.body.classList.remove('travado');
      scrollTo(0, 0);
      if (!conviteVisto) { conviteVisto = true; iniciarConvite(); }
      setTimeout(() => explosao(innerWidth / 2, innerHeight * .4, 140), 400);
    }, 800);
  }
  $('#btnRever').addEventListener('click', () => {
    document.body.classList.add('travado'); scrollTo(0, 0);
    cinema.hidden = false; cinema.style.opacity = '';
    video.currentTime = 0; video.muted = false; btnSom.textContent = '🔊';
    video.play().catch(() => {});
  });

  /* ---------- Convite ---------- */
  function iniciarConvite() {
    // pétalas
    const box = $('.petalas');
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('i'); p.className = 'petala';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (9 + Math.random() * 9) + 's';
      p.style.animationDelay = (-Math.random() * 18) + 's';
      p.style.setProperty('--x', (Math.random() * 160 - 80) + 'px');
      p.style.setProperty('--r', (300 + Math.random() * 500) + 'deg');
      p.style.transform = `scale(${.6 + Math.random() * .7})`;
      box.appendChild(p);
    }
    // revelar ao rolar
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
    document.querySelectorAll('.revela').forEach((el) => io.observe(el));
    contagem(); setInterval(contagem, 1000);
    jaConfirmou();
  }

  function contagem() {
    const alvo = new Date(C.dataFesta || '2027-02-13T19:00:00-03:00').getTime();
    let d = Math.max(0, alvo - Date.now()) / 1000;
    const dias = Math.floor(d / 86400); d -= dias * 86400;
    const h = Math.floor(d / 3600); d -= h * 3600;
    const m = Math.floor(d / 60); const s = Math.floor(d - m * 60);
    const z = (n) => String(n).padStart(2, '0');
    $('#cDias').textContent = dias; $('#cHoras').textContent = z(h); $('#cMin').textContent = z(m); $('#cSeg').textContent = z(s);
  }

  /* ---------- Agenda (.ics) ---------- */
  function salvarAgenda() {
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Convite Selena//PT-BR', 'BEGIN:VEVENT',
      'UID:selena15-20270213@convite', 'DTSTAMP:20261220T000000Z',
      'DTSTART:20270213T220000Z', 'DTEND:20270214T040000Z',
      'SUMMARY:15 anos da Selena ✨', 'LOCATION:RR Eventos - Rua Bélgica\\, 139 - Jardim dos Ipês',
      'DESCRIPTION:Baile de 15 anos da Selena Heyka Abe. Sábado às 19h.',
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Amanhã é o baile da Selena!', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    a.download = 'Selena-15-anos.ics'; document.body.appendChild(a); a.click(); a.remove();
  }
  $('#btnAgenda').addEventListener('click', salvarAgenda);
  $('#modalAgenda').addEventListener('click', salvarAgenda);

  /* ---------- Formulário de presença ---------- */
  const form = $('#formRsvp'), nome = $('#nome'), pessoas = $('#pessoas'), tel = $('#telefone');
  const campoPessoas = $('#campoPessoas'), textoPessoas = $('#textoPessoas');
  const MAX = C.maxPessoas || 10;

  function atualizarTextoPessoas() {
    const n = parseInt(pessoas.value, 10) || 0;
    textoPessoas.textContent = n <= 1 ? 'Apenas você' : `Você + ${n - 1} acompanhante${n - 1 > 1 ? 's' : ''}`;
  }
  function ajusta(d) {
    let n = (parseInt(pessoas.value, 10) || 1) + d;
    n = Math.max(1, Math.min(MAX, n)); pessoas.value = n; atualizarTextoPessoas();
    campoPessoas.classList.remove('invalido');
  }
  $('#menos').addEventListener('click', () => ajusta(-1));
  $('#mais').addEventListener('click', () => ajusta(1));
  pessoas.addEventListener('input', () => { atualizarTextoPessoas(); campoPessoas.classList.remove('invalido'); });
  nome.addEventListener('input', () => nome.closest('.campo').classList.remove('invalido'));
  tel.addEventListener('input', () => {
    let d = tel.value.replace(/\D/g, '').slice(0, 11);
    if (d.length > 10) d = `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    else if (d.length > 6) d = `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    else if (d.length > 2) d = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    else if (d.length) d = `(${d}`;
    tel.value = d;
  });
  form.querySelectorAll('input[name=vai]').forEach((r) => r.addEventListener('change', () => {
    const vai = form.vai.value === 'sim';
    campoPessoas.style.display = vai ? '' : 'none';
    $('#btnEnviar .txt').textContent = vai ? 'Confirmar presença' : 'Enviar resposta';
  }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    $('#erroGeral').textContent = '';
    const vai = form.vai.value === 'sim';
    const n = parseInt(pessoas.value, 10);
    const nm = nome.value.trim().replace(/\s+/g, ' ');
    let ok = true;
    if (nm.length < 3 || !/[a-zA-ZÀ-ÿ]/.test(nm)) { nome.closest('.campo').classList.add('invalido'); ok = false; }
    if (vai && (!n || n < 1 || n > MAX)) { campoPessoas.classList.add('invalido'); ok = false; }
    if (!ok) { form.querySelector('.invalido input')?.focus(); return; }

    const dados = { nome: nm, vai, pessoas: vai ? n : 0, telefone: tel.value.trim() || null, recado: $('#recado').value.trim() || null };
    const btn = $('#btnEnviar'); btn.classList.add('enviando');
    try {
      await salvar(dados);
      try { localStorage.setItem('selena15_rsvp', JSON.stringify({ ...dados, em: Date.now() })); } catch (_) {}
      abrirModal(dados);
      form.reset(); pessoas.value = 1; atualizarTextoPessoas(); campoPessoas.style.display = '';
      $('#btnEnviar .txt').textContent = 'Confirmar presença';
    } catch (err) {
      console.error(err);
      $('#erroGeral').textContent = 'Não conseguimos enviar agora. Verifique sua internet e tente de novo, por favor.';
    } finally { btn.classList.remove('enviando'); }
  });

  async function salvar(d) {
    if (!C.supabaseUrl || !C.supabaseKey) {
      await new Promise((r) => setTimeout(r, 900)); // modo de teste
      console.info('[convite] Modo de teste — configure assets/config.js para salvar no Supabase.', d);
      return;
    }
    const resp = await fetch(`${C.supabaseUrl.replace(/\/$/, '')}/rest/v1/${C.tabela || 'confirmacoes'}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: C.supabaseKey, Authorization: `Bearer ${C.supabaseKey}`, Prefer: 'return=minimal' },
      body: JSON.stringify(d)
    });
    if (!resp.ok) throw new Error('Supabase ' + resp.status + ' ' + (await resp.text()));
  }

  const modal = $('#modal');
  function abrirModal(d) {
    const primeiro = d.nome.split(' ')[0];
    if (d.vai) {
      $('#modalTitulo').textContent = 'Presença confirmada!';
      $('#modalTexto').innerHTML = `Obrigada, <b>${esc(primeiro)}</b>! 💖<br>Sua presença ${d.pessoas > 1 ? `e a de mais <b>${d.pessoas - 1}</b> pessoa${d.pessoas - 1 > 1 ? 's' : ''} estão` : 'está'} confirmada${d.pessoas > 1 ? 's' : ''}.<br>Mal posso esperar para celebrar com você!`;
      $('#modalAgenda').hidden = false;
    } else {
      $('#modalTitulo').textContent = 'Obrigada pelo carinho!';
      $('#modalTexto').innerHTML = `Que pena, <b>${esc(primeiro)}</b>! Vou sentir sua falta.<br>Obrigada por avisar com tanto carinho. 💕`;
      $('#modalAgenda').hidden = true;
    }
    modal.hidden = false;
    if (d.vai) { explosao(innerWidth / 2, innerHeight * .35, 160); setTimeout(() => explosao(innerWidth * .2, innerHeight * .5, 70), 350); setTimeout(() => explosao(innerWidth * .8, innerHeight * .5, 70), 600); }
  }
  $('#modalFechar').addEventListener('click', () => { modal.hidden = true; });
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
  function esc(s) { return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  function jaConfirmou() {
    try {
      const r = JSON.parse(localStorage.getItem('selena15_rsvp') || 'null');
      if (r && r.vai) $('.rsvp-sub').innerHTML = `Você já confirmou presença para <b>${r.pessoas} pessoa${r.pessoas > 1 ? 's' : ''}</b>. 💖<br>Se precisar mudar algo, é só enviar de novo.`;
    } catch (_) {}
  }
  atualizarTextoPessoas();

  // Link direto para o convite (pula o envelope): ...#convite
  if (location.hash === '#convite') { abertura.hidden = true; aberto = true; mostrarConvite(); }
})();
