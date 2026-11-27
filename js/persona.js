/* Mapa da Persona — anadomkt.com.br
   Tudo roda no navegador. O rascunho fica só neste aparelho (localStorage).
   Os dados de contato só são enviados quando a pessoa pede o PDF (LEAD_URL). */
(function () {
  'use strict';
  var d = document, w = window;
  w.dataLayer = w.dataLayer || [];

  // URL do Web App do Google Apps Script que grava a planilha de leads.
  // Veja o arquivo apps-script-leads.gs. Vazio = o PDF é liberado sem enviar o lead.
  var LEAD_URL = 'https://script.google.com/macros/s/AKfycbzSywBYtmzQVDdlQbDlD60PTRLiuvvDZ4y4QhrBsJ_AlYYXvJQiLSP9ra-7LDTkoWAV/exec';
  var KEY = 'anadomkt_persona_v1';
  var WA = '5562994141488';

  function $(i) { return d.getElementById(i); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function track(n, p) { var o = { event: n }; for (var k in p) o[k] = p[k]; w.dataLayer.push(o); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } return null; }
  function lc(s) { s = String(s || '').trim(); return s ? s.charAt(0).toLowerCase() + s.slice(1) : ''; }
  function cap(s) { s = String(s || '').trim(); return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }
  function arr(x) { return Array.isArray(x) ? x : (x ? [x] : []); }
  function first(s) { s = String(s || '').trim().replace(/\s+/g, ' '); var m = s.split(/[.\n;!?]/)[0].trim(); return m.length > 120 ? m.slice(0, 117) + '...' : m; }
  function join(a) { a = a.filter(Boolean); if (a.length < 2) return a.join(''); return a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1]; }

  /* ---------- definição dos passos ---------- */
  var B = function (c, e) { return function (t) { return t === 'b2b' ? e : c; }; };

  var STEPS = [
    {
      id: 'quem', t: 'Quem é a persona', h: 'Comece pelo básico. Pense em UM cliente típico, não em todos de uma vez.', f: [
        { k: 'produto', ty: 'text', l: 'O que você vende?', ph: 'Ex.: harmonização facial, consultoria contábil, plano de academia', req: 1 },
        { k: 'tipo', ty: 'seg', l: 'Você vende para', o: [['b2c', 'Pessoas (B2C)'], ['b2b', 'Empresas (B2B)']] },
        { k: 'nome', ty: 'text', l: 'Dê um nome para a persona', ph: 'Ex.: Marina', sm: 'Um nome fictício ajuda o time a lembrar de quem estamos falando.' },
        { k: 'idade', ty: 'sel', l: B('Faixa de idade', 'Faixa de idade do decisor'), o: ['18 a 24 anos', '25 a 34 anos', '35 a 44 anos', '45 a 54 anos', '55 anos ou mais'] },
        { k: 'cidade', ty: 'text', l: 'Cidade ou região', ph: 'Ex.: Goiânia e região metropolitana' },
        { k: 'ocupacao', ty: 'text', l: B('Profissão', 'Cargo de quem decide a compra'), ph: B('Ex.: advogada, professor, autônomo', 'Ex.: sócio-diretor, gerente comercial') },
        { k: 'renda', ty: 'sel', l: 'Faixa de renda mensal', b2c: 1, o: ['Até R$ 3 mil', 'R$ 3 a 6 mil', 'R$ 6 a 12 mil', 'R$ 12 a 25 mil', 'Acima de R$ 25 mil'] },
        { k: 'porte', ty: 'sel', l: 'Tamanho da empresa', b2b: 1, o: ['MEI ou autônomo', 'Pequena (até 49 pessoas)', 'Média (50 a 249)', 'Grande (250 ou mais)'] },
        { k: 'papel', ty: 'sel', l: 'Papel na decisão de compra', adv: 1, o: ['Decide sozinho(a)', 'Decide com outra pessoa', 'Influencia, mas não decide', 'Aprova o orçamento'] },
        { k: 'fonte', ty: 'chips', l: 'De onde vêm essas informações?', adv: 1, o: ['Clientes atuais', 'Entrevistas', 'Dados do CRM', 'Pesquisa de mercado', 'Intuição do time'] }
      ]
    },
    {
      id: 'obj', t: 'Objetivos e rotina', h: 'O que essa pessoa quer conquistar e como é o dia a dia dela.', f: [
        { k: 'objetivos', ty: 'chips', l: 'O que ela quer conquistar?', ob: ['Ter mais tempo', 'Economizar dinheiro', 'Resolver um problema urgente', 'Se sentir bem consigo mesma', 'Dar segurança à família', 'Ser reconhecida', 'Aprender e evoluir'], oe: ['Vender mais', 'Reduzir custos', 'Ganhar eficiência', 'Reduzir riscos', 'Escalar a operação', 'Melhorar a imagem da marca'] },
        { k: 'objetivo_livre', ty: 'area', l: 'Em uma frase: qual o grande objetivo dela hoje?', ph: 'Ex.: lotar a agenda sem depender de indicação' },
        { k: 'rotina', ty: 'area', l: 'Como é um dia comum?', ph: 'Ex.: acorda cedo, atende clientes até as 18h, resolve o resto pelo celular à noite' },
        { k: 'sucesso', ty: 'text', l: 'Como ela mede sucesso?', adv: 1, ph: 'Ex.: faturamento do mês, CAC, taxa de retorno' }
      ]
    },
    {
      id: 'dor', t: 'Dores e objeções', h: 'O que trava a decisão. É aqui que nascem os melhores anúncios.', f: [
        { k: 'dores', ty: 'chips', l: 'Quais dores ela sente?', ob: ['Falta de tempo', 'Preço alto', 'Desconfiança de golpes', 'Medo de ser enganada', 'Falta de direção', 'Medo de errar', 'Atendimento ruim'], oe: ['Equipe sobrecarregada', 'Orçamento curto', 'Falta de visibilidade do retorno', 'Processos manuais', 'Dependência de poucos clientes', 'Resultados difíceis de acompanhar', 'Fornecedor que some'] },
        { k: 'dor_livre', ty: 'area', l: 'Qual dor tira o sono dela?', ph: 'Ex.: pagar por anúncio e não saber se deu resultado' },
        { k: 'objecoes', ty: 'chips', l: 'O que ela diz antes de fechar?', o: ['Está caro', 'Preciso pensar', 'Vou pesquisar outras opções', 'Ainda não confio', 'Não é o momento', 'Preciso falar com outra pessoa', 'Já tenho fornecedor'] },
        { k: 'tentou', ty: 'text', l: 'O que ela já tentou antes?', ph: 'Ex.: contratou um freelancer e não teve retorno' }
      ]
    },
    {
      id: 'compra', t: 'Como ela compra', h: 'O que faz a pessoa dizer sim, e quem opina nessa decisão.', f: [
        { k: 'gatilhos', ty: 'chips', l: 'O que a convence a comprar?', o: ['Depoimentos de clientes', 'Garantia', 'Condição especial', 'Urgência ou escassez', 'Indicação de alguém', 'Autoridade do especialista', 'Teste ou demonstração grátis', 'Atendimento rápido'] },
        { k: 'influencia', ty: 'chips', l: 'Quem influencia a decisão?', o: ['Família ou cônjuge', 'Amigos', 'Sócio ou diretoria', 'O time', 'Influenciadores', 'Avaliações no Google', 'Ninguém, decide sozinha'] },
        { k: 'prazo', ty: 'sel', l: 'Quanto tempo leva para decidir?', o: ['Por impulso, no mesmo dia', 'Alguns dias', 'Algumas semanas', 'Meses'] },
        { k: 'ticket', ty: 'text', l: 'Ticket médio da compra', adv: 1, ph: 'Ex.: R$ 450 por mês' }
      ]
    },
    {
      id: 'canal', t: 'Onde está e como fala', h: 'Onde encontrar a persona e quais palavras ela usa. Use as dela, não as suas.', f: [
        { k: 'canais', ty: 'chips', l: 'Onde ela passa o tempo?', o: ['Instagram', 'WhatsApp', 'Google', 'Facebook', 'YouTube', 'TikTok', 'LinkedIn', 'E-mail', 'Indicação', 'Eventos e feiras', 'Marketplaces'] },
        { k: 'palavras', ty: 'area', l: 'Que palavras ela usa para falar do problema?', ph: 'Ex.: perder meu tempo, ficar no prejuízo, não sei por onde começar', sm: 'Separe por vírgula. Viram sugestões de busca e de texto de anúncio.' },
        { k: 'conteudo', ty: 'chips', l: 'Que tipo de conteúdo ela consome?', o: ['Vídeos curtos', 'Podcasts', 'Artigos e blogs', 'Newsletters', 'Lives', 'Grupos de WhatsApp', 'Comparadores de preço'] }
      ]
    },
    {
      id: 'abordar', t: 'Como abordar', h: 'O que dizer, o que oferecer e em que tom.', f: [
        { k: 'promessa', ty: 'text', l: 'Em uma frase, o que você promete a ela?', ph: 'Ex.: agenda cheia em 60 dias, sem depender de indicação' },
        { k: 'prova', ty: 'text', l: 'O que prova que você cumpre?', ph: 'Ex.: 120 clínicas atendidas, nota 4,9 no Google' },
        { k: 'isca', ty: 'sel', l: 'Qual a melhor porta de entrada?', o: ['Diagnóstico gratuito', 'Orçamento rápido', 'Material ou aula gratuita', 'Teste ou demonstração', 'Condição especial de estreia', 'Consulta ou avaliação'] },
        { k: 'cta', ty: 'sel', l: 'Qual ação você quer dela?', o: ['Chamar no WhatsApp', 'Agendar um horário', 'Pedir orçamento', 'Comprar agora', 'Baixar um material'] },
        { k: 'tom', ty: 'chips', l: 'Qual o tom de voz?', o: ['Direto', 'Acolhedor', 'Técnico', 'Descontraído', 'Premium', 'Urgente'] },
        { k: 'kpi', ty: 'text', l: 'Indicador para medir a abordagem', adv: 1, ph: 'Ex.: custo por lead, taxa de resposta no WhatsApp' }
      ]
    }
  ];
  var RESULT = STEPS.length;

  var ISCA = {
    'Diagnóstico gratuito': 'Peça seu diagnóstico gratuito.', 'Orçamento rápido': 'Peça um orçamento rápido.',
    'Material ou aula gratuita': 'Baixe o material gratuito.', 'Teste ou demonstração': 'Peça uma demonstração.',
    'Condição especial de estreia': 'Aproveite a condição especial.', 'Consulta ou avaliação': 'Agende sua avaliação.'
  };
  var OBJ = {
    'Está caro': 'Mostre o custo por resultado, não o preço. Compare com o custo de continuar com o problema e ofereça parcelamento ou um plano de entrada.',
    'Preciso pensar': 'Dê um prazo claro, reforce a garantia e combine um retorno em 48 horas, com um resumo de uma página para ela revisar.',
    'Vou pesquisar outras opções': 'Antecipe a comparação: mostre seu diferencial em três pontos e deixe um caso real que responda "por que você?".',
    'Ainda não confio': 'Traga depoimentos, números reais, garantia e quem está por trás da marca. Reduza o risco com um primeiro passo pequeno.',
    'Não é o momento': 'Mostre o custo de esperar e ofereça uma entrada leve, como diagnóstico ou teste, para a conversa não esfriar.',
    'Preciso falar com outra pessoa': 'Entregue um material curto, fácil de encaminhar, e ofereça participar de uma conversa com quem decide.',
    'Já tenho fornecedor': 'Posicione-se como complemento. Proponha um teste pequeno e comparável, sem exigir troca imediata.'
  };

  /* ---------- estado ---------- */
  var S = { mode: 's', step: 0, v: { tipo: 'b2c' } };
  (function load() {
    var raw = store(KEY);
    if (!raw) return;
    try {
      var o = JSON.parse(raw);
      if (o && o.v) { S.mode = o.mode === 'a' ? 'a' : 's'; S.v = o.v; S.step = Math.min(Math.max(+o.step || 0, 0), RESULT); if (!S.v.tipo) S.v.tipo = 'b2c'; }
    } catch (e) { }
  })();
  function save() { store(KEY, JSON.stringify({ mode: S.mode, step: S.step, v: S.v })); }
  function V(k) { return S.v[k]; }
  function tipo() { return S.v.tipo === 'b2b' ? 'b2b' : 'b2c'; }

  /* ---------- formulário do passo ---------- */
  function lbl(f) { return typeof f.l === 'function' ? f.l(tipo()) : f.l; }
  function ph(f) { return typeof f.ph === 'function' ? f.ph(tipo()) : (f.ph || ''); }
  function opts(f) { return f.ob ? (tipo() === 'b2b' ? f.oe : f.ob) : f.o; }
  function visible(f) {
    if (f.adv && S.mode !== 'a') return false;
    if (f.b2c && tipo() !== 'b2c') return false;
    if (f.b2b && tipo() !== 'b2b') return false;
    return true;
  }

  function fieldHtml(f) {
    var id = 'f_' + f.k, h = '', v = V(f.k);
    if (f.ty === 'text') {
      h = '<div class="tf-fld"><label for="' + id + '">' + esc(lbl(f)) + (f.req ? ' <span class="pr-req">obrigatório</span>' : '') + '</label><div class="tf-in"><input class="t" id="' + id + '" data-k="' + f.k + '" type="text" value="' + esc(v || '') + '" placeholder="' + esc(ph(f)) + '" autocomplete="off" maxlength="140"></div>' + (f.sm ? '<small>' + esc(f.sm) + '</small>' : '') + '</div>';
    } else if (f.ty === 'area') {
      h = '<div class="tf-fld"><label for="' + id + '">' + esc(lbl(f)) + '</label><textarea class="pr-ta" id="' + id + '" data-k="' + f.k + '" rows="3" placeholder="' + esc(ph(f)) + '" maxlength="400">' + esc(v || '') + '</textarea>' + (f.sm ? '<small>' + esc(f.sm) + '</small>' : '') + '</div>';
    } else if (f.ty === 'sel') {
      h = '<div class="tf-fld"><label for="' + id + '">' + esc(lbl(f)) + '</label><select id="' + id + '" data-k="' + f.k + '"><option value="">Selecione</option>' + f.o.map(function (o) { return '<option' + (v === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></div>';
    } else if (f.ty === 'seg') {
      h = '<div class="tf-fld"><span class="pr-lb">' + esc(lbl(f)) + '</span><div class="pr-seg" role="radiogroup" aria-label="' + esc(lbl(f)) + '">' + f.o.map(function (o) { var on = (v || f.o[0][0]) === o[0]; return '<button type="button" role="radio" aria-checked="' + on + '" class="' + (on ? 'on' : '') + '" data-seg="' + f.k + '" data-val="' + o[0] + '">' + esc(o[1]) + '</button>'; }).join('') + '</div></div>';
    } else if (f.ty === 'chips') {
      var base = opts(f), sel = arr(v), extra = sel.filter(function (x) { return base.indexOf(x) < 0; }), all = base.concat(extra);
      h = '<div class="tf-fld"><span class="pr-lb">' + esc(lbl(f)) + '</span><div class="tf-chips" data-chips="' + f.k + '">' + all.map(function (o) { var on = sel.indexOf(o) > -1; return '<button type="button" class="tf-chip pr-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-chip="' + f.k + '" data-val="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div><div class="pr-add"><input type="text" data-add="' + f.k + '" placeholder="Outro (digite e aperte Enter)" maxlength="60" aria-label="Adicionar outra opção"><button type="button" class="pr-plus" data-addbtn="' + f.k + '" aria-label="Adicionar">+</button></div></div>';
    }
    return h;
  }

  function renderProgress() {
    var h = '';
    STEPS.forEach(function (s, i) {
      var cls = i === S.step ? 'cur' : (i < S.step || S.step === RESULT ? 'done' : '');
      h += '<li class="' + cls + '"><button type="button" data-go="' + i + '" aria-label="Passo ' + (i + 1) + ': ' + esc(s.t) + '"' + (i === S.step ? ' aria-current="step"' : '') + '><i>' + (i + 1) + '</i><span>' + esc(s.t) + '</span></button></li>';
    });
    h += '<li class="' + (S.step === RESULT ? 'cur' : '') + '"><button type="button" data-go="' + RESULT + '" aria-label="Resultado"' + (S.step === RESULT ? ' aria-current="step"' : '') + '><i>&#10003;</i><span>Resultado</span></button></li>';
    var pg = $('pr-prog'); pg.innerHTML = h;
    var cur = pg.querySelector('.cur'); if (cur && pg.scrollWidth > pg.clientWidth) pg.scrollLeft = Math.max(0, cur.offsetLeft - 16);
  }

  function renderForm() {
    var box = $('pr-form');
    if (S.step === RESULT) { renderResult(); return; }
    var st = STEPS[S.step];
    var h = '<div class="pr-top"><div><span class="pr-eye">Passo ' + (S.step + 1) + ' de ' + STEPS.length + '</span><h2>' + esc(st.t) + '</h2><p class="hint">' + esc(st.h) + '</p></div>' +
      '<div class="pr-mode" role="group" aria-label="Nível de detalhe"><button type="button" data-mode="s" class="' + (S.mode === 's' ? 'on' : '') + '" aria-pressed="' + (S.mode === 's') + '">Simples</button><button type="button" data-mode="a" class="' + (S.mode === 'a' ? 'on' : '') + '" aria-pressed="' + (S.mode === 'a') + '">Avançado</button></div></div>';
    h += '<div class="tf-f">' + st.f.filter(visible).map(fieldHtml).join('') + '</div>';
    h += '<p class="pr-err" id="pr-err" role="alert" hidden></p>';
    h += '<div class="pr-nav">' + (S.step > 0 ? '<button type="button" class="pr-b g" data-nav="-1">Voltar</button>' : '<span></span>') +
      '<button type="button" class="pr-b p" data-nav="1">' + (S.step === STEPS.length - 1 ? 'Ver meu mapa' : 'Continuar') + '</button></div>';
    box.innerHTML = h;
  }

  function setStep(n, noScroll) {
    S.step = Math.max(0, Math.min(RESULT, n));
    save(); renderProgress(); renderForm(); renderMap();
    track('persona_step', { passo: S.step + 1 });
    if (!noScroll) { var t = $('pr-card'); if (t && t.getBoundingClientRect().top < 0) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  /* ---------- mapa ao vivo ---------- */
  function lists(k) { return arr(V(k)); }
  function chipsHtml(a) { return a.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join(''); }
  function palavras() { return String(V('palavras') || '').split(/[,;\n]/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 8); }

  function summary() {
    var nome = (V('nome') || '').trim() || 'Sua persona';
    var meta = [V('idade') ? lc(V('idade')) : '', V('ocupacao'), V('cidade') ? 'em ' + V('cidade') : ''].filter(Boolean);
    var s = nome + (meta.length ? ', ' + meta.join(', ') : '') + '.';
    var obj = lists('objetivos')[0] || first(V('objetivo_livre'));
    var dor = lists('dores')[0] || first(V('dor_livre'));
    var q = '';
    if (obj) q += 'Quer ' + lc(obj);
    if (dor) q += (q ? ', mas ' : 'Hoje ') + 'esbarra em ' + lc(dor);
    return { nome: nome, meta: meta.join(' · '), quote: q ? s + ' ' + q + '.' : s };
  }

  var CORE = ['produto', 'nome', 'idade', 'cidade', 'ocupacao', 'objetivos', 'dores', 'objecoes', 'gatilhos', 'canais', 'palavras', 'promessa', 'isca', 'cta'];
  function pct() {
    var n = 0; CORE.forEach(function (k) { var v = V(k); if (Array.isArray(v) ? v.length : String(v || '').trim()) n++; });
    if (!n && V('objetivo_livre')) n++; return Math.round(n / CORE.length * 100);
  }

  function block(title, inner) { return inner ? '<div class="pm-b"><h4>' + title + '</h4>' + inner + '</div>' : ''; }

  function renderMap() {
    var s = summary(), p = pct(), ini = (V('nome') || 'P').trim().charAt(0).toUpperCase() || 'P';
    var h = '<div class="pm-head"><div class="pm-av" aria-hidden="true">' + esc(ini) + '</div><div><div class="lbl">Mapa da persona' + (V('produto') ? ' · ' + esc(V('produto')) : '') + '</div><div class="pm-name">' + esc(s.nome) + '</div></div></div>';
    h += '<p class="pm-q">' + esc(s.quote) + '</p>';
    h += '<div class="pm-prog" aria-label="Mapa ' + p + '% preenchido"><i style="width:' + p + '%"></i></div><div class="pm-pct">' + p + '% preenchido</div>';
    var obj = lists('objetivos').concat(V('objetivo_livre') ? [first(V('objetivo_livre'))] : []);
    var dor = lists('dores').concat(V('dor_livre') ? [first(V('dor_livre'))] : []);
    h += block('Quer conquistar', obj.length ? '<div class="pm-c">' + chipsHtml(obj) + '</div>' : '');
    h += block('Dores', dor.length ? '<div class="pm-c r">' + chipsHtml(dor) + '</div>' : '');
    h += block('Objeções', lists('objecoes').length ? '<div class="pm-c y">' + chipsHtml(lists('objecoes')) + '</div>' : '');
    h += block('O que convence', lists('gatilhos').length ? '<div class="pm-c g">' + chipsHtml(lists('gatilhos')) + '</div>' : '');
    h += block('Onde encontrar', lists('canais').length ? '<div class="pm-c">' + chipsHtml(lists('canais')) + '</div>' : '');
    h += block('Palavras dela', palavras().length ? '<div class="pm-c q">' + chipsHtml(palavras().map(function (x) { return '“' + x + '”'; })) + '</div>' : '');
    var ab = [];
    if (V('promessa')) ab.push('<li><b>Promessa:</b> ' + esc(V('promessa')) + '</li>');
    if (V('prova')) ab.push('<li><b>Prova:</b> ' + esc(V('prova')) + '</li>');
    if (V('isca')) ab.push('<li><b>Porta de entrada:</b> ' + esc(V('isca')) + '</li>');
    if (V('cta')) ab.push('<li><b>Ação:</b> ' + esc(V('cta')) + '</li>');
    if (lists('tom').length) ab.push('<li><b>Tom:</b> ' + esc(lists('tom').join(', ')) + '</li>');
    h += block('Como abordar', ab.length ? '<ul class="pm-l">' + ab.join('') + '</ul>' : '');
    if (p === 0 || !(obj.length || dor.length || lists('objecoes').length || lists('gatilhos').length || lists('canais').length || palavras().length || ab.length))
      h += '<p class="pm-empty">Conforme você responde, o mapa vai se montando aqui.</p>';
    $('pr-map').innerHTML = h;
  }

  /* ---------- sugestões de mídia (regras, sem IA) ---------- */
  function sugestoes() {
    var prod = (V('produto') || 'seu produto').trim(), cid = (V('cidade') || '').trim();
    var dor = lists('dores')[0] || first(V('dor_livre')) || '', dorTxt = lc(dor);
    var prom = (V('promessa') || '').trim(), prova = (V('prova') || '').trim(), isca = V('isca') || '';
    var pal = palavras(), canais = lists('canais'), cont = lists('conteudo');
    var b2b = tipo() === 'b2b';
    var out = {};

    // Meta
    var m = [];
    var idade = V('idade') || '';
    idade = /ou mais/.test(idade) ? idade.split(' ')[0] + '+' : idade.replace(' anos', '');
    m.push('Localização: ' + (cid || 'a região que você atende') + '.' + (idade ? ' Idade: ' + idade + ' anos.' : ''));
    if (b2b) m.push('Segmentação por cargo' + (V('ocupacao') ? ' (' + V('ocupacao') + ')' : '') + ' e por setor. Teste também público semelhante a partir da sua lista de clientes.');
    else m.push('Comece aberto e deixe o algoritmo achar o público, com interesses ligados a "' + prod + '" como sinal. Teste um público semelhante a clientes atuais.');
    var fmt = cont.indexOf('Vídeos curtos') > -1 || canais.indexOf('TikTok') > -1 || canais.indexOf('Instagram') > -1 ? 'Reels e vídeos curtos de até 30 segundos' : (cont.indexOf('Artigos e blogs') > -1 ? 'imagem com texto curto levando a um artigo' : 'imagem ou carrossel com uma mensagem por vez');
    m.push('Formato inicial: ' + fmt + '.');
    if (dor) m.push('Abra o criativo falando da dor ("' + dorTxt + '") antes de apresentar a solução.');
    if (canais.indexOf('WhatsApp') > -1 || V('cta') === 'Chamar no WhatsApp') m.push('Objetivo da campanha: conversas no WhatsApp.');
    out.meta = m;

    // Google
    var g = [prod + (cid ? ' em ' + cid : ''), prod + ' preço', 'melhor ' + prod, 'quanto custa ' + prod];
    pal.slice(0, 3).forEach(function (x) { g.push(x.toLowerCase()); });
    out.google = g.filter(function (x, i, a) { return x && a.indexOf(x) === i; }).slice(0, 8);

    // Títulos
    var t = [];
    if (prom) t.push(cap(prom));
    var acao = ISCA[isca] || 'Fale com a gente.';
    if (dor) t.push('Chega de ' + dorTxt + '. ' + acao);
    if (prova) t.push(cap(prod) + ': ' + lc(prova));
    if (cid) t.push(cap(prod) + ' em ' + cid + '. ' + acao);
    out.titulos = t.slice(0, 4);

    // Objeções
    out.obj = lists('objecoes').map(function (o) { return { o: o, r: OBJ[o] || '' }; });
    return out;
  }

  function renderResult() {
    var box = $('pr-form'), sg = sugestoes(), ok = (V('produto') || '').trim();
    var li = function (a) { return '<ul class="pr-ul">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    var h = '<div class="pr-top"><div><span class="pr-eye">Resultado</span><h2>Do mapa à mídia</h2><p class="hint">Ideias práticas geradas a partir das suas respostas. Use como ponto de partida e teste.</p></div></div>';
    if (!ok) h += '<div class="tf-box warn" style="color:#3b4150;background:#FFF6E5;border-color:#F0C66A">Volte ao passo 1 e diga o que você vende. Sem isso, as sugestões ficam genéricas.</div>';
    h += '<div class="pr-sg"><h3>Meta Ads</h3>' + li(sg.meta) + '</div>';
    h += '<div class="pr-sg"><h3>Termos de busca no Google</h3><div class="tf-chips">' + sg.google.map(function (x) { return '<span class="tf-chip pr-ro">' + esc(x) + '</span>'; }).join('') + '</div></div>';
    if (sg.titulos.length) h += '<div class="pr-sg"><h3>Ideias de título de anúncio</h3>' + li(sg.titulos) + '</div>';
    if (sg.obj.length) h += '<div class="pr-sg"><h3>Como responder às objeções</h3><div class="pr-ob">' + sg.obj.map(function (x) { return '<div><b>“' + esc(x.o) + '”</b><p>' + esc(x.r) + '</p></div>'; }).join('') + '</div></div>';
    h += '<div class="pr-pdf"><div><strong>Leve o mapa com você</strong><p>PDF de uma a duas páginas com a persona e todas as sugestões acima, pronto para o time ou para o cliente.</p></div><button type="button" class="pr-b p" id="pr-dl">Baixar PDF do mapa</button></div>';
    h += '<div class="pr-nav"><button type="button" class="pr-b g" data-nav="-1">Voltar e editar</button><button type="button" class="pr-b g" id="pr-reset">Recomeçar</button></div>';
    box.innerHTML = h;
  }

  /* ---------- eventos do formulário ---------- */
  function setVal(k, v) { S.v[k] = v; save(); }
  function addChip(k, val) {
    val = String(val || '').trim(); if (!val) return;
    var a = arr(V(k)).slice(); if (a.indexOf(val) < 0) a.push(val); setVal(k, a);
    renderForm(); renderMap();
  }

  $('pr-form').addEventListener('input', function (e) {
    var er = $('pr-err'); if (er) er.hidden = true;
    var t = e.target, k = t.getAttribute && t.getAttribute('data-k');
    if (!k) return; setVal(k, t.value); renderMap();
  });
  $('pr-form').addEventListener('change', function (e) {
    var t = e.target, k = t.getAttribute && t.getAttribute('data-k');
    if (k && t.tagName === 'SELECT') { setVal(k, t.value); renderMap(); }
  });
  $('pr-form').addEventListener('keydown', function (e) {
    var t = e.target;
    if (t.getAttribute && t.getAttribute('data-add') && e.key === 'Enter') { e.preventDefault(); addChip(t.getAttribute('data-add'), t.value); var n = $('pr-form').querySelector('[data-add="' + t.getAttribute('data-add') + '"]'); if (n) n.focus(); }
  });
  $('pr-form').addEventListener('click', function (e) {
    var el = e.target.closest('button'); if (!el) return;
    if (el.hasAttribute('data-addbtn')) { var inp = $('pr-form').querySelector('[data-add="' + el.getAttribute('data-addbtn') + '"]'); if (inp) addChip(el.getAttribute('data-addbtn'), inp.value); return; }
    if (el.hasAttribute('data-chip')) {
      var k = el.getAttribute('data-chip'), val = el.getAttribute('data-val'), a = arr(V(k)).slice(), i = a.indexOf(val);
      if (i > -1) a.splice(i, 1); else a.push(val);
      setVal(k, a); var on = i < 0; el.classList.toggle('on', on); el.setAttribute('aria-pressed', on); renderMap(); return;
    }
    if (el.hasAttribute('data-seg')) {
      setVal(el.getAttribute('data-seg'), el.getAttribute('data-val'));
      if (el.getAttribute('data-seg') === 'tipo') { S.v.objetivos = []; S.v.dores = []; save(); }
      renderForm(); renderMap(); return;
    }
    if (el.hasAttribute('data-mode')) { S.mode = el.getAttribute('data-mode'); save(); renderForm(); return; }
    if (el.hasAttribute('data-nav')) {
      var dir = +el.getAttribute('data-nav');
      Array.prototype.forEach.call($('pr-form').querySelectorAll('[data-add]'), function (i) { if (i.value.trim()) { var a = arr(V(i.getAttribute('data-add'))).slice(); a.push(i.value.trim()); S.v[i.getAttribute('data-add')] = a; } });
      save();
      if (dir > 0 && S.step === 0 && !(V('produto') || '').trim()) {
        var er = $('pr-err'); er.textContent = 'Conte o que você vende para continuar.'; er.hidden = false; var f = $('f_produto'); if (f) f.focus(); return;
      }
      setStep(S.step + dir); return;
    }
    if (el.id === 'pr-reset') { if (w.confirm('Apagar as respostas e começar uma nova persona?')) { S = { mode: S.mode, step: 0, v: { tipo: 'b2c' } }; store(KEY, null); setStep(0); } return; }
    if (el.id === 'pr-dl') { openLead(); return; }
  });
  $('pr-prog').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-go]'); if (!b) return;
    var n = +b.getAttribute('data-go');
    if (n > 0 && !(V('produto') || '').trim()) { setStep(0); var er = $('pr-err'); if (er) { er.textContent = 'Conte o que você vende para avançar.'; er.hidden = false; } return; }
    setStep(n);
  });

  /* ---------- lead + PDF ---------- */
  var dlg = $('pr-dlg'), form = $('pr-lead');
  function openLead() {
    $('pr-lead-ok').hidden = true; form.hidden = false; $('pr-lead-err').hidden = true;
    var sub = form.querySelector('[type=submit]'); sub.disabled = false; sub.textContent = 'Liberar meu PDF';
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    var n = $('l-nome'); if (n) n.focus();
    track('persona_pdf_abrir');
  }
  function closeLead() { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); }
  form.addEventListener('input', function () { $('pr-lead-err').hidden = true; });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) closeLead(); });

  function utm() {
    var o = {}, q = w.location.search.replace(/^\?/, '').split('&');
    q.forEach(function (p) { var kv = p.split('='); if (/^utm_/.test(kv[0])) { try { o[kv[0]] = decodeURIComponent(kv[1] || ''); } catch (e) { } } });
    return o;
  }
  function loadPdfLib() {
    return new Promise(function (res, rej) {
      if (w.jspdf && w.jspdf.jsPDF) return res();
      var s = d.createElement('script'); s.src = '/lib/jspdf.umd.min.js'; s.onload = function () { res(); }; s.onerror = function () { rej(new Error('lib')); }; d.head.appendChild(s);
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var err = $('pr-lead-err'), sub = form.querySelector('[type=submit]');
    var nome = $('l-nome').value.trim(), zap = $('l-zap').value.replace(/\D/g, ''), mail = $('l-mail').value.trim(), emp = $('l-emp').value.trim();
    var msg = '';
    if (nome.length < 2) msg = 'Digite seu nome.';
    else if (zap.length < 10 || zap.length > 13) msg = 'Digite o WhatsApp com DDD. Ex.: 62 99999-0000.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) msg = 'Digite um e-mail válido.';
    else if (!$('l-ok').checked) msg = 'Marque a autorização para receber o PDF.';
    if (msg) { err.textContent = msg; err.hidden = false; return; }
    err.hidden = true;
    if ($('l-site').value) { return; } // honeypot
    sub.disabled = true; sub.textContent = 'Gerando o PDF...';

    var payload = {
      data: new Date().toISOString(), nome: nome, whatsapp: zap, email: mail, empresa: emp,
      produto: V('produto') || '', tipo: tipo() === 'b2b' ? 'B2B' : 'B2C', persona: (V('nome') || '').trim(),
      resumo: summary().quote, pagina: w.location.pathname, origem: utm()
    };
    var send = Promise.resolve();
    if (LEAD_URL) {
      send = Promise.race([
        fetch(LEAD_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) }).catch(function () { }),
        new Promise(function (r) { setTimeout(r, 3000); })
      ]);
    }
    track('persona_lead', { tipo: payload.tipo });
    Promise.all([send, loadPdfLib()]).then(function () {
      makePdf(nome);
      track('persona_pdf_baixado');
      form.hidden = true; var ok = $('pr-lead-ok'); ok.hidden = false;
      var a = $('pr-lead-wa');
      a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Olá Ana, sou ' + nome + '. Montei o mapa da minha persona (' + (V('produto') || 'meu negócio') + ') na sua ferramenta e gostaria de conversar.');
    }).catch(function () {
      sub.disabled = false; sub.textContent = 'Liberar meu PDF';
      err.textContent = 'Não consegui gerar o PDF agora. Tente de novo em instantes.'; err.hidden = false;
    });
  });

  /* ---------- PDF ---------- */
  function pdfClean(s) {
    return String(s == null ? '' : s)
      .replace(/[“”„]/g, '"').replace(/[‘’]/g, "'").replace(/[–—]/g, '-').replace(/…/g, '...').replace(/[•·]/g, '-')
      .replace(/[^\u0009\u000A -~ -ÿ]/g, '');
  }
  function makePdf(contato) {
    var J = w.jspdf.jsPDF, doc = new J({ unit: 'mm', format: 'a4' }), W = 210, H = 297, M = 14, CW = 88, GAP = 6;
    var P = [130, 66, 250], INK = [14, 17, 22], MUT = [90, 98, 112], BG = [246, 245, 241];
    var s = summary(), sg = sugestoes();
    var colX = [M, M + CW + GAP], colY = [0, 0], page = 1;

    function footer() {
      doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(MUT[0], MUT[1], MUT[2]);
      doc.text(pdfClean('Mapa da persona criado em anadomkt.com.br/ferramentas/mapa-da-persona  |  Ana D\'avilla'), M, H - 8);
      doc.text(String(page), W - M, H - 8, { align: 'right' });
    }
    function header() {
      doc.setFillColor(P[0], P[1], P[2]); doc.rect(0, 0, W, 46, 'F');
      doc.setFillColor(255, 255, 255); doc.circle(W - M - 11, 23, 11, 'F');
      doc.setTextColor(P[0], P[1], P[2]); doc.setFont('helvetica', 'bold'); doc.setFontSize(22);
      doc.text(pdfClean((V('nome') || 'P').trim().charAt(0).toUpperCase() || 'P'), W - M - 11, 30.5, { align: 'center' });
      doc.setTextColor(235, 225, 255); doc.setFontSize(9); doc.setFont('helvetica', 'bold');
      doc.text(pdfClean('MAPA DA PERSONA' + (V('produto') ? '  |  ' + V('produto').toUpperCase() : '')), M, 15, { maxWidth: W - 2 * M - 30 });
      doc.setTextColor(255, 255, 255); doc.setFontSize(24);
      doc.text(pdfClean(s.nome), M, 27, { maxWidth: W - 2 * M - 30 });
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10.5); doc.setTextColor(240, 232, 255);
      doc.text(pdfClean(s.meta || (tipo() === 'b2b' ? 'Cliente B2B' : 'Cliente B2C')), M, 36, { maxWidth: W - 2 * M - 30 });
    }
    function newPage(first) {
      if (!first) { doc.addPage(); page++; }
      if (first) header(); else { doc.setFillColor(P[0], P[1], P[2]); doc.rect(0, 0, W, 10, 'F'); }
      footer();
      colY = [first ? 0 : 18, first ? 0 : 18];
    }
    newPage(true);

    // frase-resumo
    doc.setFont('helvetica', 'italic'); doc.setFontSize(11.5); doc.setTextColor(INK[0], INK[1], INK[2]);
    var ql = doc.splitTextToSize(pdfClean('"' + s.quote + '"'), W - 2 * M - 8), qh = ql.length * 5.6 + 9;
    doc.setFillColor(BG[0], BG[1], BG[2]); doc.roundedRect(M, 53, W - 2 * M, qh, 3, 3, 'F');
    doc.setFillColor(P[0], P[1], P[2]); doc.rect(M, 53, 1.6, qh, 'F');
    doc.text(ql, M + 6, 60.5);
    colY = [53 + qh + 7, 53 + qh + 7];

    function lines(items, bullet) {
      var out = [];
      items.forEach(function (t) {
        var txt = pdfClean(t); if (!txt.trim()) return;
        doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5);
        var wrapped = doc.splitTextToSize(txt, CW - 12 - (bullet ? 3 : 0));
        wrapped.forEach(function (ln, i) { out.push({ t: ln, b: bullet && i === 0, ind: bullet }); });
      });
      return out;
    }
    function block(title, items, bullet, color) {
      var L = lines(items, bullet !== false); if (!L.length) return;
      var h = 10 + L.length * 4.7 + 3, c = colY[0] <= colY[1] ? 0 : 1;
      if (colY[c] + h > H - 16) { c = 1 - c; if (colY[c] + h > H - 16) { newPage(false); c = 0; } }
      var x = colX[c], y = colY[c];
      doc.setFillColor(BG[0], BG[1], BG[2]); doc.roundedRect(x, y, CW, h, 3, 3, 'F');
      var col = color || P; doc.setFillColor(col[0], col[1], col[2]); doc.roundedRect(x, y, 1.8, h, 0.9, 0.9, 'F');
      doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5); doc.setTextColor(col[0], col[1], col[2]);
      doc.text(pdfClean(title.toUpperCase()), x + 6, y + 6.2);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(INK[0], INK[1], INK[2]);
      var yy = y + 12;
      L.forEach(function (l) { if (l.b) { doc.setTextColor(col[0], col[1], col[2]); doc.text('-', x + 6, yy); doc.setTextColor(INK[0], INK[1], INK[2]); } doc.text(l.t, x + 6 + (l.ind ? 3 : 0), yy); yy += 4.7; });
      colY[c] = y + h + 4;
    }
    function section(title) {
      var y = Math.max(colY[0], colY[1]) + 3;
      if (y + 62 > H - 16) { newPage(false); y = colY[0] - 3; }
      doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.setTextColor(INK[0], INK[1], INK[2]); doc.text(pdfClean(title), M, y + 5);
      doc.setDrawColor(P[0], P[1], P[2]); doc.setLineWidth(0.6); doc.line(M, y + 8, M + 16, y + 8);
      colY = [y + 13, y + 13];
    }

    var perfil = [];
    if (V('produto')) perfil.push('Compra: ' + V('produto'));
    perfil.push(tipo() === 'b2b' ? 'Vende para empresas (B2B)' : 'Vende para pessoas (B2C)');
    if (V('renda')) perfil.push('Renda: ' + V('renda'));
    if (V('porte')) perfil.push('Empresa: ' + V('porte'));
    if (V('papel')) perfil.push('Decisão: ' + V('papel'));
    if (V('fonte') && arr(V('fonte')).length) perfil.push('Base: ' + arr(V('fonte')).join(', '));
    block('Perfil', perfil);
    block('Quer conquistar', lists('objetivos').concat(V('objetivo_livre') ? [V('objetivo_livre')] : []));
    block('Rotina', V('rotina') ? [V('rotina')].concat(V('sucesso') ? ['Mede sucesso por: ' + V('sucesso')] : []) : (V('sucesso') ? ['Mede sucesso por: ' + V('sucesso')] : []), false);
    block('Dores', lists('dores').concat(V('dor_livre') ? [V('dor_livre')] : []).concat(V('tentou') ? ['Já tentou: ' + V('tentou')] : []), true, [200, 50, 60]);
    block('Objeções', lists('objecoes'), true, [200, 130, 20]);
    block('O que convence', lists('gatilhos'), true, [40, 160, 110]);
    block('Decisão', lists('influencia').concat(V('prazo') ? ['Decide em: ' + V('prazo')] : []).concat(V('ticket') ? ['Ticket médio: ' + V('ticket')] : []));
    block('Onde encontrar', lists('canais').concat(lists('conteudo').length ? ['Consome: ' + lists('conteudo').join(', ')] : []));
    block('Palavras dela', palavras().map(function (x) { return '"' + x + '"'; }));
    var ab = [];
    if (V('promessa')) ab.push('Promessa: ' + V('promessa'));
    if (V('prova')) ab.push('Prova: ' + V('prova'));
    if (V('isca')) ab.push('Porta de entrada: ' + V('isca'));
    if (V('cta')) ab.push('Ação desejada: ' + V('cta'));
    if (lists('tom').length) ab.push('Tom: ' + lists('tom').join(', '));
    if (V('kpi')) ab.push('Medir por: ' + V('kpi'));
    block('Como abordar', ab);

    section('Do mapa à mídia');
    block('Meta Ads', sg.meta);
    block('Termos de busca (Google)', sg.google);
    if (sg.titulos.length) block('Ideias de título', sg.titulos);
    if (sg.obj.length) { section('Como responder às objeções'); sg.obj.forEach(function (x) { block('"' + x.o + '"', [x.r], false); }); }

    var nm = pdfClean(((V('nome') || 'persona') + '').toLowerCase().replace(/[^a-z0-9]+/g, '-')).replace(/^-+|-+$/g, '') || 'persona';
    doc.save('mapa-da-persona-' + nm + '.pdf');
  }

  /* ---------- início ---------- */
  renderProgress(); renderForm(); renderMap();
})();
