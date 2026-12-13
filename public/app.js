/* app.js – Bokstavsordningen.
   Alfabetet och alfabetisk ordning, svenska åk 1–3 (Lgr22 SV.1-3.1.7).
   Orden ligger i en låda; barnet trycker på det ord som kommer först i
   bokstavsordning, och ordet flyttar upp på hyllan. Nästa ord pulserar efter
   två fel. Ingen talsyntes – bara förinspelade mp3 via __rost, och all text
   skrivs också ut. */
(function () {
'use strict';
const D = window.BO;
const $ = (s) => document.querySelector(s);
const KOL = new Intl.Collator('sv', { sensitivity: 'base' });

const S = {
  niva: 1, i: 0, stjarnor: [0, 0, 0], forsok: 0,
  ljud: true, klar: false, kvar: [], placerade: [], ratt: '', antal: 3, fel: 0
};

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  /* The official Kotten from skolappar.org (kotten/<mood>.svg) – never a home-drawn one. */
  const mood = { glad: 'hej', hej: 'hej', tanker: 'granskar', tänker: 'granskar', nyfiken: 'granskar', granskar: 'granskar', lyssnar: 'vantar', vantar: 'vantar', hejar: 'godkand', godkand: 'godkand', ratt: 'godkand', firar: 'jublar', jublar: 'jublar', fel: 'forsok', forsok: 'forsok', sover: 'sover', gillar: 'gillar' }[uttryck] || 'hej';
  return '<img class="kotten-img" src="kotten/' + mood + '.svg" alt="" draggable="false">';
}

/* ---------- ljud (WebAudio, skapas vid första tryck) ---------- */
let AC = null;
function pip(frek, dur, typ) {
  if (!S.ljud) return;
  try {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = typ || 'sine';
    o.frequency.value = frek;
    g.gain.value = 0.05;
    o.connect(g); g.connect(AC.destination);
    const n = AC.currentTime;
    o.start(n);
    g.gain.exponentialRampToValueAtTime(0.0008, n + dur);
    o.stop(n + dur + 0.02);
  } catch (e) {}
}

/* ---------- uppgifter ---------- */
function nivaRundor(n) { return D.rundor.filter(function (r) { return r.niva === n; }); }
function runda() { return nivaRundor(S.niva)[S.i]; }
function minst(lista) { return lista.slice().sort(KOL.compare)[0]; }

function blanda(lista) {
  const a = lista.slice();
  for (let k = a.length - 1; k > 0; k -= 1) {
    const j = Math.floor(Math.random() * (k + 1));
    const t = a[k]; a[k] = a[j]; a[j] = t;
  }
  return a;
}

function prickar() {
  const rad = nivaRundor(S.niva);
  $('#prickar').innerHTML = rad.map(function (_, k) {
    return '<i class="' + (k < S.i ? 'fylld' : '') + '"></i>';
  }).join('');
}

function ordKort(ord, klass) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'ordkort ' + (klass || '');
  b.dataset.ord = ord;
  b.innerHTML = '<span class="forsta">' + ord.charAt(0) + '</span>' + ord.slice(1);
  b.setAttribute('aria-label', 'Ordet ' + ord);
  return b;
}

function rita() {
  const n = S.antal;
  const hylla = $('#hylla');
  hylla.innerHTML = '';
  for (let k = 0; k < n; k += 1) {
    const slot = document.createElement('div');
    slot.className = 'plats' + (S.placerade[k] ? ' fylld' : '');
    if (S.placerade[k]) {
      const b = ordKort(S.placerade[k], 'satt');
      b.disabled = true;
      slot.appendChild(b);
    } else {
      slot.innerHTML = '<span class="tomt" aria-hidden="true"></span>';
    }
    hylla.appendChild(slot);
  }
  const lada = $('#lada');
  lada.innerHTML = '';
  S.kvar.forEach(function (ord) {
    const b = ordKort(ord, '');
    b.addEventListener('click', function () { valj(ord, b); });
    if (ord === S.ratt && S.forsok >= 2) b.classList.add('puls');
    lada.appendChild(b);
  });
  $('#lada').setAttribute('aria-label', 'Orden i lådan, ' + S.kvar.length + ' kvar');
}

function visa() {
  const r = runda();
  S.antal = r.ord.length;
  S.kvar = blanda(r.ord);
  S.placerade = [];
  S.forsok = 0;
  S.fel = 0;
  S.klar = false;
  S.ratt = minst(S.kvar);
  $('#kotten').innerHTML = kotten('nyfiken');
  $('#svarstext').textContent = '';
  $('#svarstext').className = 'tom';
  $('#nastarad').hidden = true;
  $('#nivaKnapp').textContent = String(S.niva);
  $('#uppdragstext').textContent = 'Nivå ' + S.niva + ' · Tryck på ordet som kommer först.';
  rita();
  prickar();
}

function valj(ord, knapp) {
  if (S.klar) return;
  tala(ord);
  if (ord === S.ratt) {
    S.placerade.push(ord);
    S.kvar = S.kvar.filter(function (o) { return o !== ord; });
    S.ratt = S.kvar.length ? minst(S.kvar) : '';
    S.forsok = 0;
    rita();
    pip(660, 0.1, 'sine');
    setTimeout(function () { pip(880, 0.14, 'sine'); }, 90);
    if (!S.kvar.length) {
      rundaKlar();
    } else {
      $('#svarstext').className = '';
      $('#svarstext').textContent = D.fraser.ratt;
    }
  } else {
    S.forsok += 1;
    S.fel += 1;
    knapp.classList.add('skaka');
    setTimeout(function () { knapp.classList.remove('skaka'); }, 420);
    pip(220, 0.18, 'triangle');
    $('#kotten').innerHTML = kotten('tanker');
    $('#svarstext').className = '';
    if (S.forsok === 1) {
      $('#svarstext').textContent = D.fraser.fel1;
      tala(D.fraser.fel1);
      skicka('hint', 1);
    } else {
      /* level 2: every word starts with the same letter, so the hint points at the second one */
      const fel2 = S.niva === 2 ? D.fraser.fel2andra : D.fraser.fel2;
      $('#svarstext').textContent = fel2;
      tala(fel2);
      skicka('hint', 2);
      const ratt = $('#lada').querySelector('button[data-ord="' + S.ratt + '"]');
      if (ratt) ratt.classList.add('puls');
    }
  }
}

function rundaKlar() {
  const r = runda();
  S.klar = true;
  const forsta = S.fel === 0;
  if (forsta) S.stjarnor[S.niva - 1] += 1;
  $('#stjarnText').textContent = String(S.stjarnor.reduce(function (a, b) { return a + b; }, 0));
  $('#kotten').innerHTML = kotten(forsta ? 'firar' : 'glad');
  $('#svarstext').className = '';
  $('#svarstext').textContent = (forsta ? '★ ' : '') + r.forklaring;
  $('#nastarad').hidden = false;
  tala(r.forklaring);
  if (forsta) skicka('hint', 0);
}

function nasta() {
  if (!S.klar) return;
  if (S.i < nivaRundor(S.niva).length - 1) {
    S.i += 1;
    visa();
  } else {
    nivaKlar();
  }
}

function nivaKlar() {
  const summa = S.stjarnor.reduce(function (a, b) { return a + b; }, 0);
  if (S.niva < 3) {
    visaRuta(D.fraser['n' + S.niva + 'klar'], S.stjarnor[S.niva - 1] + ' av 5', function () {
      startaNiv(S.niva + 1);
    });
    tala(D.fraser['n' + S.niva + 'klar']);
  } else {
    S.klar = true;
    visaRuta(D.fraser.alla, '★ ' + summa + ' av 15', function () {
      S.stjarnor = [0, 0, 0];
      S.klar = false;
      startaNiv(1);
    });
    tala(D.fraser.alla);
    skicka('round_done', Math.round((summa / 15) * 100));
  }
}

function visaRuta(text, siffra, fn) {
  const slut = text === D.fraser.alla;
  $('#rutaText').textContent = text;
  $('#rutaSiffra').textContent = siffra;
  $('#rutaKotte').innerHTML = kotten(slut ? 'firar' : 'hejar');
  $('#ruta').hidden = false;
  $('#rutaKnapp').onclick = function () {
    $('#ruta').hidden = true;
    fn();
  };
  $('#rutaKnapp').setAttribute('aria-label', slut ? D.fraser.igen : 'Fortsätt');
  $('#rutaKnapp').textContent = '▶';
}

function startaNiv(n) {
  S.niva = n;
  S.i = 0;
  S.klar = false;
  $('#ruta').hidden = true;
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  $('#stjarnText').textContent = String(S.stjarnor.reduce(function (a, b) { return a + b; }, 0));
  skicka('level', n);
  visa();
  tala(D.fraser['n' + n]);
}

/* ---------- start ---------- */
function init() {
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', function () {
    skicka('round_start');
    startaNiv(1);
  });
  $('#nasta').addEventListener('click', nasta);
  $('#lasIgen').addEventListener('click', function () {
    const r = runda();
    if (!r) return;
    /* replay the level's instruction – not "Inte den", which sounded like a mistake */
    if (S.kvar.length) tala(D.fraser['n' + S.niva]);
    else tala(r.forklaring);
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiv(S.niva === 3 ? 1 : S.niva + 1);
  });
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    $('#ljud').textContent = S.ljud ? '🔊' : '🔇';
    $('#ljud').setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    $('#ljud').setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) {
      skicka('sound_off');
      if (window.__rostStopp) window.__rostStopp();
    }
  });
  window.__bo = { S: S, startaNiv: startaNiv, visa: visa, valj: valj, nasta: nasta, runda: runda, minst: minst };
}
init();
})();
