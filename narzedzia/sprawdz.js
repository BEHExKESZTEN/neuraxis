// Sprawdza bank pytań: node narzedzia/sprawdz.js   (stan i liczby)
//                      node narzedzia/sprawdz.js struktury   (dozwolone pary region,struktura)
//                      node narzedzia/sprawdz.js pmid   (PMID-y już użyte)
const fs = require('fs'), vm = require('vm'), path = require('path'), root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="(data-[^"]+)"/g)].map(m => m[1]);
let code = files.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
code += '\n;out.QS=QS;out.NOWE=NOWE;out.ATLAS=ATLAS;out.SRCOF=SRCOF;out.ZR=ZR;out.CASES=CASES;out.EXAM=EXAM;out.TESTS=TESTS;out.LOKS=LOKS;out.TOPY=TOPY;out.ROZ=ROZ;out.CHO=CHO;';
const out = {}; vm.runInNewContext(code, { console, window: {}, out });
const { QS, NOWE, ATLAS, SRCOF, ZR } = out, mode = process.argv[2], err = [];
if (mode === 'struktury') { for (const r in ATLAS) console.log(r + ': ' + ATLAS[r].p.map(p => p[0] + '=' + p[1]).join('; ')); process.exit(); }
if (mode === 'pmid') { console.log(NOWE.map(q => q.pmid).join(' ')); console.log(Object.values(ZR.S).flat().filter(x => /^https?:/.test(x)).join(' ')); process.exit(); }
const used = {}; QS.forEach(q => { if (!/^dn/.test(q.id)) (used[q.d] = used[q.d] || new Set()).add(q.s); });
const norm = s => s.toLowerCase().replace(/[^a-ząćęłńóśźż0-9]+/g, ' ').trim(), ids = new Set(), txt = {};
QS.forEach(q => { const e = m => err.push(q.id + ': ' + m);
  if (ids.has(q.id)) e('powtórzone id'); ids.add(q.id);
  if (q.a.length !== 4 || new Set(q.a.map(norm)).size !== 4 || q.a.some(x => !x)) e('muszą być 4 różne odpowiedzi');
  if (!SRCOF[q.id] || !SRCOF[q.id].length) e('brak źródła');
  const n = norm(q.q); if (txt[n]) e('to samo pytanie co ' + txt[n]); txt[n] = q.id; });
let longest = 0;
NOWE.forEach(q => { const e = m => err.push(q.id + ': ' + m), len = q.a.map(x => x.length), rest = Math.max(...len.slice(1));
  if (!/^dn\d+$/.test(q.id)) e('id musi mieć postać dn i numer');
  if (!used[q.d]) e('nieznany dział ' + q.d); else if (!used[q.d].has(q.s)) e('nieznana podkategoria ' + q.s);
  if (![1, 2, 3].includes(q.l)) e('poziom 1–3');
  if (!q.x || q.x.length < 30) e('za krótkie wyjaśnienie');
  if (!/^\d{5,9}$/.test(q.pmid || '')) e('brak PMID');
  if (!Array.isArray(q.src) || !q.src.every(s => s[0] && /^https:\/\/(doi\.org\/10\.|pubmed\.ncbi)/.test(s[1]))) e('źródło musi mieć tytuł i link DOI lub PubMed');
  const A = ATLAS[q.loc[0]]; if (!A) e('nieznany region ' + q.loc[0]); else if (q.loc[1] && !A.p.some(p => p[0] === q.loc[1])) e('nieznana struktura ' + q.loc[1]);
  if (len[0] > rest * 1.3 && len[0] > 14) e('poprawna odpowiedź wyraźnie najdłuższa'); if (len[0] > rest) longest++; });
out.CASES.forEach(c => { const n = [c.f.length, Object.keys(c.ex).length, Object.keys(c.te).length]; if (n[0] < 4 || n[1] < 2 || n[2] < 1 || !c.tx.length || !c.out || !c.src.length) err.push('pacjent ' + c.id + ': za mało danych (wywiad, badanie, wyniki) ' + n.join('/')); });
out.CASES.forEach(c => { const e = m => err.push('pacjent ' + c.id + ': ' + m), ek = out.EXAM.map(x => x[0]), tk = out.TESTS.map(x => x[0]);
  ek.forEach(k => { if (!c.ex[k] && !c.we[k]) e('brak wyniku badania ' + k); }); tk.forEach(k => { if (!c.te[k] && !c.wt[k] && !c.wz[k]) e('brak wyniku ' + k); });
  [c.ex, c.te, c.we, c.wt, c.wz].forEach((o, i) => Object.entries(o).forEach(([k, v]) => { if (!(i % 2 ? i === 3 ? ek.concat(tk) : tk : ek.concat(tk)).includes(k)) e('nieznane badanie ' + k); if (/nie podan|nie podali|nie opisali/i.test(v)) e(k + ': pusty wynik'); }));
  if (c.w) (c.w.ok || '').split(' ').concat(Object.keys(c.w.z || {}), Object.keys(c.w.t || {})).filter(Boolean).forEach(k => { if (!tk.includes(k)) e('nieznane badanie w polu w: ' + k); });
  c.need.forEach(k => { if (!c.te[k]) e('kluczowe badanie bez wyniku z artykułu: ' + k); }); c.kx.forEach(k => { if (!c.ex[k]) e('kluczowy element badania bez wyniku: ' + k); });
  if (!out.LOKS.includes(c.lok)) e('nieznana lokalizacja ' + c.lok); if (!c.tx.some(t => t[1]) || !c.tx.some(t => !t[1])) e('leczenie musi mieć dobre i złe wybory');
  const R = c.r || out.ROZ[c.id]; if (!R) e('brak odpowiedzi w wywiadzie (pole r)'); else Object.entries(R).forEach(([k, v]) => { if (!out.TOPY.some(x => x[0] === k)) e('nieznany temat wywiadu ' + k); if (typeof v === 'number' && !c.f[v]) e('temat ' + k + ' wskazuje brakującą odpowiedź ' + v); });
  if (c.fu) c.fu.forEach(s => { if (!s.w || !s.s || !s.need?.length) e('kontrola: brak czasu, stanu lub need'); s.need.forEach(k => { if (!s.te[k]) e('kontrola: brak wyniku ' + k); }); [...Object.keys(s.te), ...Object.keys(s.t || {})].forEach(k => { if (!tk.includes(k)) e('kontrola: nieznane badanie ' + k); }); });
  if (c.m3) { const A = ATLAS[c.m3[0]]; if (!A || (c.m3[1] && !A.p.some(p => p[0] === c.m3[1]))) e('nieznana struktura ' + c.m3); } });
const by = {}; QS.forEach(q => by[q.d] = (by[q.d] || 0) + 1);
console.log('Pytań razem: ' + QS.length + ', dodawanych na bieżąco: ' + NOWE.length + ', najwyższe id: dn' + Math.max(0, ...NOWE.map(q => +q.id.slice(2))));
console.log('Działy: ' + Object.entries(by).sort((a, b) => a[1] - b[1]).map(x => x.join(' ')).join(', '));
console.log('Pacjentów: ' + out.CASES.length + ' (' + Object.entries(out.CASES.reduce((a, c) => (a[c.d] = (a[c.d] || 0) + 1, a), {})).map(x => x.join(' ')).join(', ') + ')');
console.log('Podkategorie: ' + Object.entries(used).map(([d, s]) => d + ' [' + [...s].join('; ') + ']').join(' '));
console.log('Poprawna najdłuższa w nowych: ' + Math.round(100 * longest / Math.max(1, NOWE.length)) + '%');
console.log(err.length ? 'BŁĘDY (' + err.length + '):\n' + err.join('\n') : 'OK, bez błędów'); process.exit(err.length ? 1 : 0);
