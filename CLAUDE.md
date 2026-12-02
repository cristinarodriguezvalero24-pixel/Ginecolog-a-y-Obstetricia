# CLAUDE.md

Contexto para trabajar en este repositorio con Claude Code. Responde en español al usuario.

## Qué es

Una aplicación estática de autoevaluación de Obstetricia y Ginecología, exportada desde un artifact de Claude. Tiene 25 temas y 590 preguntas. No tiene compilación ni dependencias: `index.html` contiene todo el HTML, el CSS y el JS, y carga `preguntas.json` con `fetch`.

- Servir en local: `python3 -m http.server 8000`.
- Despliegue previsto: GitHub Pages desde la raíz.

## Reglas del contenido

- **No inventar ni reescribir preguntas** sin que el usuario lo pida. El banco sale exclusivamente de sus apuntes (PDF en Google Drive; los IDs están en `datos/temario.json`).
- La fuente de verdad es `preguntas.json`. `datos/preguntas.csv` y `datos/temario.json` son derivados de consulta. Si cambias `preguntas.json`, regenera los derivados o avisa de que quedan desfasados.
- Los IDs de pregunta (`t{tema}-{n}`) están guardados en el progreso del usuario (`fallos`, `resume`). No los renumeres.

## Arquitectura de `index.html`

Todo el script está en un único bloque `{ … }` al final del `<body>`.

- **Utilidades:** `esc` (escapar HTML, úsalo siempre al interpolar texto), `norm` (minúsculas y sin tildes), `words`, `shuffle`.
- **Corrección de respuesta corta:**
  - `keyHit` y `gradeShort`: deben aparecer todos los grupos de `k`, y basta una alternativa de cada grupo.
  - Las claves alfanuméricas de 3 caracteres o menos se comparan por token completo (se aceptan los plurales `-s` y `-es`); las más largas, por subcadena.
- **Estado `S`** (ver el README):
  - `persist()` escribe en `localStorage` (`oyg-autoeval-v1`) y, si existe, en la base de datos de Claude con un retardo para agrupar escrituras.
  - `initDb()` usa `window.claude?.use('db')`. Fuera de Claude devuelve `undefined` y la app se queda en `localStorage`.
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
- **Eventos:** un único `click` delegado con `data-act`, `data-tema`, `data-bloque` y `data-opt`, y un `keydown` global para las teclas 1–4 y A–D.
- **Corrección con Claude** (`aiOffer` y `aiGrade`): usan `window.claude.use('sample')`. Fuera de Claude no se muestran. Si se quiere esta función en la web independiente, hará falta un backend propio con una API de LLM; no expongas una clave de API en el cliente.

## Tareas pendientes al independizarla de Claude

Son opcionales y hay que confirmarlas con el usuario:

1. **Reescribir los mensajes del indicador de guardado** (`setSave(...)` en `initDb`), que mencionan Claude. Fuera de Claude debería decir, por ejemplo, «Progreso guardado en este navegador».
2. **Decidir qué hacer con `initDb`, `aiOffer` y `aiGrade`:** eliminarlos o sustituirlos por un backend propio (sincronización entre dispositivos o corrección por IA).
3. **Valorar añadir botones de exportar e importar el progreso** en la propia app. Ahora mismo eso está en `progreso/importar.html`.

## Pruebas

Ejecútalas tras cualquier cambio:

```bash
node tests/validar_preguntas.mjs
python3 tests/test_navegacion_y_test_por_tema.py
python3 tests/test_simulacro.py
python3 tests/test_simulacro_tiempo.py
```

Las pruebas de Python requieren `pip install playwright && playwright install chromium`, o `CHROME_PATH` apuntando a un Chrome instalado. Levantan su propio servidor en los puertos 8765–8767.
