// Comprueba el banco de preguntas y la corrección automática de respuesta corta.
// Uso: node tests/validar_preguntas.mjs
import fs from 'node:fs';
const root = new URL('..', import.meta.url);
const h = fs.readFileSync(new URL('index.html', root), 'utf8');
const pick = (a, b) => h.slice(h.indexOf(a), h.indexOf(b));
const g = new Function((pick('const norm=', 'const shuffle=') + pick('function keyHit', '/* ---------- estado')).replace(/\bconst /g, 'var ') + ';return {gradeShort,words}')();
const d = JSON.parse(fs.readFileSync(new URL('preguntas.json', root), 'utf8'));
let n = 0, errores = 0;
for (const t of d.temas) for (const q of t.preguntas) {
  n++;
  if (q.t === 'mc' && (q.o.length !== (q.vf ? 2 : 4) || !(q.a >= 0 && q.a < q.o.length))) { errores++; console.log('Test mal formado', q.id); }
  if (q.vf && (q.o[0] !== 'Verdadero' || q.o[1] !== 'Falso')) { errores++; console.log('Verdadero/falso mal formado', q.id); }
  if (q.prof && q.r !== 'Preguntas de los profesores') { errores++; console.log('Pregunta de profesores sin origen', q.id); }
  if (q.prof && !q.ap) { errores++; console.log('Pregunta de profesores sin apartado', q.id); }
  if ((q.sem || q.deduc) && !q.prof) { errores++; console.log('sem/deduc solo en preguntas de profesores', q.id); }
  if (q.t === 'sa') {
    if (!g.gradeShort(q.a, q.k)) { errores++; console.log('Respuesta modelo no aceptada', q.id); }
    if (g.gradeShort('no lo se', q.k)) { errores++; console.log('Acepta una respuesta vacía', q.id); }
    if (g.words(q.a) > 20) { errores++; console.log('Respuesta corta > 20 palabras', q.id); }
  }
  if (q.t === 'es' && g.words(q.m) > 350) { errores++; console.log('Desarrollo > 350 palabras', q.id); }
}
console.log(`${d.temas.length} temas, ${n} preguntas, ${errores} errores`);
process.exit(errores ? 1 : 0);
