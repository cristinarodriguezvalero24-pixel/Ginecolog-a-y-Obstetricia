# CLAUDE.md

Contexto para trabajar en este repositorio con Claude Code. Responde en español al usuario.

## Qué es

Una aplicación estática de autoevaluación de Obstetricia y Ginecología (GINE·TEST), exportada desde un artifact de Claude y adaptada para funcionar sola en GitHub Pages, sin depender de Claude. Tiene 25 temas y 651 preguntas (61 de ellas enviadas por los profesores). No tiene compilación ni dependencias: `index.html` contiene todo el HTML, el CSS y el JS, y carga `preguntas.json` con `fetch`.

- Servir en local: `python3 -m http.server 8000`.
- Despliegue previsto: GitHub Pages desde la raíz.

## Reglas del contenido

- **No inventar ni reescribir preguntas** sin que el usuario lo pida. El banco sale exclusivamente de sus apuntes (PDF en Google Drive; los IDs están en `datos/temario.json`).
- La fuente de verdad es `preguntas.json`. `datos/preguntas.csv` y `datos/temario.json` son derivados de consulta. Si cambias `preguntas.json`, regenera los derivados o avisa de que quedan desfasados.
- Las preguntas con `prof: true` son de los profesores: se transcriben tal cual, con su respuesta oficial, `e` con su explicación si la dieron (si no, vacía) y `r: "Preguntas de los profesores"`; la app las marca con 🎓. Las de verdadero o falso llevan `vf: true` y `o: ["Verdadero","Falso"]`. Todas llevan `ap` (apartado de los apuntes, con el mismo formato que `r` de las demás, o `"Seminario de parto"`) y van colocadas en `preguntas.json` junto a las preguntas de su apartado; las del seminario de parto llevan `sem: true` (🩺). Si los profesores no dieron la respuesta, la propuesta por Claude lleva `deduc` con el aviso y la referencia a los apuntes. Antes de añadir más, descarta las repetidas comparando con las que ya tienen `prof: true`.
- Los IDs de pregunta (`t{tema}-{n}`) están guardados en el progreso del usuario (`fallos`, `resume`). No los renumeres.

## Arquitectura de `index.html`

Todo el script está en un único bloque `{ … }` al final del `<body>`.

- **Utilidades:** `esc` (escapar HTML, úsalo siempre al interpolar texto), `norm` (minúsculas y sin tildes), `words`, `shuffle`.
- **Corrección de respuesta corta:**
  - `keyHit` y `gradeShort`: deben aparecer todos los grupos de `k`, y basta una alternativa de cada grupo.
  - Las claves alfanuméricas de 3 caracteres o menos se comparan por token completo (se aceptan los plurales `-s` y `-es`); las más largas, por subcadena.
- **Estado `S`** (ver el README):
  - `persist()` escribe en `localStorage` (`oyg-autoeval-v1`) y actualiza el indicador de guardado. `initSave()` comprueba al arrancar que `localStorage` funciona.
  - `exportProgress()` e `importProgress(file)` descargan o cargan el estado como JSON (`{clave_localStorage, estado}`), el mismo formato que `progreso/importar.html`.
- **Vistas** (enrutado por hash):

  | Función | Hash |
  |---|---|
  | `home()` | `#` (portada) |
  | `setup(n)` | `#tema-n` |
  | `simSetup()` | `#simulacro` |
  | `renderQ()` | pregunta actual |
  | `results()` | resultado de un tema o de un repaso de fallos |
  | `simResults()` y `renderSim()` | resultado de un simulacro |

- **Objeto `quiz`:**
  - `tema` puede ser un número, `'fallos'` o `'sim'`.
  - Otros campos: `ids`, `i`, `ans`, `orders` (orden barajado de las opciones de test).
  - Modo examen: `exam`, `draft` (respuestas sin corregir) y `deadline`.
  - Tras corregir: `last`.
  - `saveResume()` guarda el test en curso en `S.resume`.
- **Eventos:** un único `click` delegado con `data-act` (incluido `export`; la importación usa el `change` de `#ioFile`), `data-tema`, `data-bloque` y `data-opt`, y un `keydown` global para las teclas 1–4 y A–D.
- **Corrección con IA:** se eliminó (dependía de `window.claude.use('sample')`). Si se quiere recuperar, hará falta un backend propio con una API de LLM; no expongas una clave de API en el cliente.

## Otras páginas del repositorio

- `tema-2/index.html`: página suelta anterior del Tema 2, con 20 preguntas propias. Se conserva tal cual.
- `versiones-anteriores/gine-test-v1.html`: primera portada GINE-TEST, recuperada del commit `1a8c837`.

## Pruebas

Ejecútalas tras cualquier cambio:

```bash
node tests/validar_preguntas.mjs
python3 tests/test_navegacion_y_test_por_tema.py
python3 tests/test_simulacro.py
python3 tests/test_simulacro_tiempo.py
```

Las pruebas de Python requieren `pip install playwright && python3 -m playwright install chromium`, o `CHROME_PATH` apuntando a un Chrome instalado. Levantan su propio servidor en los puertos 8765–8767.
