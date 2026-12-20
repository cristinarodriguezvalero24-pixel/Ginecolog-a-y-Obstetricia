# GINE·TEST · Autoevaluación de Obstetricia y Ginecología

**Web:** https://cristinarodriguezvalero24-pixel.github.io/Ginecolog-a-y-Obstetricia/


Aplicación web de autoevaluación con **25 temas** y **651 preguntas**: 590 elaboradas a partir de los apuntes «APUNTES 1ª y 2ª VUELTA» y 61 enviadas por los profesores (marcadas con 🎓). Procede de la aplicación publicada como artifact en Claude (versión `1796216508-dafa`, 2 de diciembre de 2026). Las 590 preguntas originales de `preguntas.json` no se han modificado; `index.html` se ha adaptado para funcionar como web independiente (ver «Cambios respecto a la versión de Claude»).

- 396 preguntas de test (4 opciones, una correcta)
- 61 preguntas de los profesores: 58 de test y 3 de verdadero o falso (temas 3, 8, 14, 16, 21 y 22). Proceden de `TEST_GINE.pdf` (40), del cuestionario del seminario de parto (6 nuevas; las otras 14 ya estaban) y de capturas del Campus Virtual `TEST_GINE.docx` (15 nuevas; las otras 22 ya estaban). Las del cuestionario incluyen la explicación de los profesores. Las 15 de las capturas no traían clave: su respuesta la propuso Claude y la app lo avisa al corregir. Las 32 del seminario de parto llevan además 🩺. Cada una indica el apartado de los apuntes al que corresponde y va colocada junto a las preguntas de ese apartado.
- 119 de respuesta corta (máximo 20 palabras)
- 75 de desarrollo (máximo 350 palabras)

Funciona como **sitio estático**: solo es HTML, CSS y JavaScript, sin dependencias ni paso de compilación.

## Cómo ejecutarla

La aplicación carga `preguntas.json` con `fetch`, así que **hay que servirla por HTTP**. Abrir `index.html` con doble clic (`file://`) no funciona.

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

Cualquier servidor estático sirve, por ejemplo `npx serve .`.

### Publicarla en GitHub Pages (gratis)

1. Lleva los cambios a la rama `main` (por ejemplo, fusionando la pull request de la rama de trabajo).
2. En GitHub, ve a **Settings → Pages**.
3. En *Build and deployment*, elige **Source: Deploy from a branch**, rama **`main`** y carpeta **`/ (root)`**, y pulsa *Save*.
4. A los uno o dos minutos la web estará en https://cristinarodriguezvalero24-pixel.github.io/Ginecolog-a-y-Obstetricia/

El archivo `.nojekyll` evita que GitHub procese el sitio con Jekyll. No hace falta Claude Pro ni ninguna cuenta para usarla.

## Estructura

```
index.html                      Aplicación completa (HTML + CSS + JS en un solo archivo)
preguntas.json                  Banco de preguntas que carga la aplicación
datos/temario.json              Bloques y temas, con su PDF de origen y nº de preguntas por tipo
datos/preguntas.csv             Las 651 preguntas en una tabla (columna «origen»: apuntes o profesores) (para revisar o editar en Excel)
progreso/progreso-exportado.json  Progreso exportado desde Claude (ver más abajo)
progreso/importar.html          Página auxiliar para exportar o importar el progreso del navegador
tests/                          Pruebas automáticas (ver más abajo)
CLAUDE.md                       Contexto técnico para trabajar con Claude Code
tema-2/index.html               Página suelta anterior del Tema 2 (20 preguntas propias), conservada
versiones-anteriores/           Primera portada GINE-TEST, recuperada del historial de git
GINE-TEST-Tema-2.zip            Paquete original de la página del Tema 2
```

`datos/` es solo de consulta: la aplicación lee únicamente `preguntas.json`. Si editas preguntas, hazlo en `preguntas.json`.

## Funcionalidades

- **Página principal**:
  - temas agrupados en 4 bloques, con filtro por bloque y buscador;
  - estadísticas globales;
  - mejor nota e intentos de cada tema;
  - aviso para retomar un test sin terminar.
- **Test por tema**:
  - elección de los tipos de pregunta, de si se barajan preguntas y opciones, y de hacer el tema entero o 10 preguntas;
  - opción de hacer solo las falladas;
  - historial de intentos.
- **Corrección**:
  - **Test:** se corrige al pulsar una opción. Se puede responder con las teclas 1–4 o A–D.
  - **Respuesta corta:** se corrige por términos clave y el alumno puede rectificarla.
  - **Desarrollo:** se compara con una respuesta modelo y el alumno marca los puntos clave que ha cubierto.
  - Todas muestran una explicación y la fuente en los apuntes (tema y apartado).
- **Puntuación final**:
  - porcentaje y nota sobre 10, con desglose por tipo;
  - revisión de las preguntas falladas;
  - opciones para repetir barajado o repetir solo las falladas.
- **Simulacro de examen**:
  - temas a elegir y número de preguntas de cada tipo;
  - corrección al entregar o inmediata;
  - límite de tiempo opcional (30, 60, 90 o 120 min), con entrega automática;
  - navegación libre entre preguntas;
  - resultado por tema;
  - historial de simulacros.
- **Tu progreso**: botones de *Exportar progreso* e *Importar progreso* en la portada, para pasarlo a otro navegador o dispositivo.
- **Diseño**: tema claro y oscuro automático, adaptado a móvil. Usa las fuentes Atkinson Hyperlegible y Manrope de Google Fonts, que necesitan conexión; sin ella se usan las del sistema.

## Formato de `preguntas.json`

```jsonc
{
  "version": 1,
  "temas": [
    {
      "n": 1,                                  // número de tema (1–25)
      "titulo": "Gametogénesis, fecundación…",
      "archivo": "TEMA 1 ….pdf",               // PDF de origen
      "bloque": "Embarazo normal",             // categoría
      "preguntas": [
        // Test: o = 4 opciones, a = índice de la correcta (0–3), e = explicación, r = fuente
        { "id": "t1-1", "t": "mc", "q": "…", "o": ["…","…","…","…"], "a": 1, "e": "…", "r": "Tema 1 · apartado" },
        // Respuesta corta: a = respuesta modelo, k = grupos de palabras clave
        // (deben aparecer todos los grupos; basta una alternativa de cada grupo)
        { "id": "t1-20", "t": "sa", "q": "…", "a": "…", "k": [["hcg","gonadotropina"],["trofoblasto"]], "e": "…", "r": "…" },
        // Desarrollo: m = respuesta modelo, p = puntos clave para la autocorrección
        { "id": "t1-25", "t": "es", "q": "…", "m": "…", "p": ["…","…"], "r": "…" },
        // Pregunta de los profesores: prof = true (se muestra con 🎓), ap = apartado de los apuntes (o "Seminario de parto"),
        // sem = true si es del seminario de parto (🩺), deduc = aviso si la respuesta la propuso Claude y no los profesores,
        // e = su explicación si la dieron (si no, vacía), r = "Preguntas de los profesores".
        // Si es de verdadero o falso: vf = true y o = ["Verdadero","Falso"] (no se barajan).
        // Los casos clínicos llevan cada apartado en una línea (\n); el encabezado hasta el primer punto sale en negrita.
        { "id": "t21-40", "t": "mc", "q": "[Verdadero o falso] …", "o": ["Verdadero","Falso"], "a": 1, "e": "", "r": "Preguntas de los profesores", "prof": true, "vf": true }
      ]
    }
  ]
}
```

Los cuatro bloques son:

| Bloque | Temas |
|---|---|
| Embarazo normal | 1–6 |
| Parto y puerperio | 7–16 |
| Patología médica en la gestación | 17–20 |
| Patología propia de la gestación | 21–25 |

Las opciones de test se barajan al mostrarse, así que el índice `a` del archivo no es la letra que ve el alumno.

## Progreso y estadísticas

- El progreso se guarda automáticamente en el navegador (`localStorage`, clave `oyg-autoeval-v1`). Se conserva entre sesiones en el mismo navegador y en la misma web. El indicador superior muestra «Progreso guardado en este navegador».
- Si borras los datos del navegador o usas el modo privado, el progreso se pierde: expórtalo de vez en cuando.
- Para **copiar el progreso** entre navegadores o dispositivos, usa **Exportar progreso** en la portada en el origen e **Importar progreso** en el destino. `progreso/importar.html` hace lo mismo y acepta los mismos archivos.
- `progreso/progreso-exportado.json` es el progreso exportado desde Claude; estaba vacío en el momento de la exportación.

El estado tiene esta forma:

```jsonc
{
  "v": 1,
  "temas":  { "25": { "intentos": 2, "mejor": 100, "ultima": 0, "hist": [{ "f": 1764700000000, "p": 100, "n": 24 }] } },
  "fallos": { "t25-3": 1 },          // preguntas pendientes de repasar
  "resp": 48,                        // respuestas totales
  "resume": null,                    // test o simulacro sin terminar (si lo hay)
  "sims": [{ "f": 1764700000000, "p": 55, "n": 11, "nt": 5 }],  // historial de simulacros
  "simCfg": null,                    // última configuración de simulacro
  "ts": 1764700000000                // última modificación
}
```

## Cambios respecto a la versión de Claude

Las preguntas, respuestas, explicaciones y el diseño no se han tocado. En `index.html`:

- Se ha quitado el guardado en la base de datos de la cuenta de Claude (`window.claude.use('db')`); el progreso se guarda solo en el navegador y el indicador ya no menciona Claude.
- Se ha quitado el botón opcional «Pedir a Claude que marque los puntos y comente tu respuesta» de las preguntas de desarrollo, que dependía de Claude. La autocorrección por puntos clave funciona igual.
- Se han añadido los botones de exportar e importar el progreso en la portada.

## Pruebas

```bash
node tests/validar_preguntas.mjs           # valida el banco y la corrección automática (sin dependencias)

pip install playwright && python3 -m playwright install chromium
python3 tests/test_navegacion_y_test_por_tema.py   # navegación, test completo, nota, repetir, persistencia
python3 tests/test_simulacro.py                    # simulacro: configuración, entrega, nota, por temas
python3 tests/test_simulacro_tiempo.py             # simulacro: entrega automática al agotarse el tiempo
```

Para usar un Chrome ya instalado en lugar del de Playwright, define `CHROME_PATH=/ruta/a/chrome`.

## Contenido

Las preguntas se basan exclusivamente en los 25 PDF de la carpeta de Google Drive «APUNTES 1ª y 2ª VUELTA», salvo las 61 marcadas con 🎓, transcritas tal cual de las preguntas que enviaron los profesores (con su respuesta oficial y, cuando la dieron, su explicación; en 15 de ellas no hubo clave y la respuesta propuesta por Claude va avisada). La mayor parte del material es de Obstetricia. Donde los apuntes se contradecían, se usó la versión más coherente; por ejemplo, para los porcentajes de presentación de nalgas se tomaron los del tema 9.
