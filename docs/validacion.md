# Validación del MVP con usuarios · Equipo 3

**Versión evaluada:** https://grupo-3-electivo-ia-src.vercel.app/ (rama `dev` publicada en Vercel, commit `b3bac18` para ambas sesiones). Entre una sesión y otra no se modificó el sistema. Las mejoras MUST se implementaron después de la segunda sesión, en el commit `95e4d22`.

**Flujo principal evaluado:** revisar el combustible de la flota (HU-01), reconocer la información no confiable (HU-03), revisar los antecedentes (HU-02), asignar la orden (HU-04) y confirmar el cierre (HU-05).

> Las grabaciones y los consentimientos firmados están **solo** en la subcarpeta del Equipo 3 en el Drive del curso, con acceso restringido a cuentas USACH. Aquí cada persona se identifica como «Participante N».

## 1. Diseño de la ronda

**Perfil buscado:** personas que coordinan en su trabajo el reabastecimiento o el despacho de una flota de vehículos o equipos por turnos, como controladores de flota, despachadores o jefes de turno. No pueden ser integrantes del equipo ni estudiantes del curso.

**Roles en cada sesión:** una persona facilita (lee el guion y no ayuda) y otra registra (hoja de registro y minutos de la grabación).

**Preparación de cada sesión** (antes de grabar):
1. En Supabase: correr `src/db/esquema.sql` para dejar los datos iguales para todos.
2. En Supabase → Authentication → Users → Add user: crear la cuenta nueva del participante (`participanteN@ejemplo.cl`, con una contraseña y Auto Confirm User). Esa cuenta ya tiene el rol de controlador en los datos de ejemplo.
3. Consentimiento informado firmado por el participante y por un representante del equipo, en dos ejemplares.
4. Abrir la página en una ventana de incógnito, ya con la sesión iniciada con la cuenta del participante y en el monitoreo.
5. Empezar a grabar (pantalla y voz).

**Guion de apertura** (se lee tal cual):
> «Gracias por ayudarnos. Estamos probando un sistema para coordinar el reabastecimiento de combustible de una flota; no lo estamos probando a usted, así que no hay respuestas incorrectas. Le voy a pedir tres tareas. Mientras las hace, por favor diga en voz alta lo que piensa y lo que busca. Durante las tareas no puedo responder preguntas ni ayudarle: haga lo que haría si estuviera solo en su turno. Si en algún momento quiere dejar una tarea, solo dígalo. Los datos son de ejemplo.»

**Tareas** (se leen una por una. Si después de 5 minutos el participante no termina, se pasa a la siguiente):

| Tarea | Lo que se le dice al participante | Se cumple cuando | Historias |
|---|---|---|---|
| T1 | «Está comenzando su turno. Revise la flota y dígame qué camión enviaría primero a cargar combustible, y por qué.» | Nombra un camión que requiere atención y da una razón basada en lo que ve en pantalla | HU-01, HU-03, HU-02 |
| T2 | «Decidió que el camión CAM-12 debe ir a cargar combustible. Deje coordinado que un camión de combustible lo atienda en el Sector B.» | Aparece «Orden ORD-00X registrada» para CAM-12 en el Sector B | HU-04 |
| T3 | «El operador del camión de combustible le avisa por radio que terminó de abastecer el CAM-19. Déjelo registrado.» | ORD-002 queda «cerrada» y CAM-19 aparece «Abastecido» | HU-05 |

**Al terminar** (preguntas sobre lo declarado, después de las tareas):
1. «¿Qué fue lo más difícil o confuso?»
2. «Comparado con como lo hace hoy (radio, papel, planilla), ¿qué le serviría y qué no?»

**Regla de registro:** se anota lo que el participante **hizo** (clics, dónde buscó, cuánto tardó, el minuto en la grabación), separado de lo que **dijo**. No se interpreta durante la sesión.

## 2. Sesiones realizadas

| Participante | Perfil (sin datos personales) | Fecha | Modalidad | Duración | Consentimiento | Grabación |
|---|---|---|---|---|---|---|
| Participante 1 | Persona cercana a un integrante, sin experiencia como controlador de flota; se le dio el contexto del rol antes de las tareas | 14-12-2026 | Presencial, pantalla grabada | 8 min 40 s | ✅ en Drive del curso | ✅ en Drive del curso |
| Participantes 2 y 3 | Dos personas sin experiencia como controlador de flota; hicieron las tareas **juntas**, en una sola pantalla | 15-12-2026 | Videollamada, pantalla compartida y grabada | 11 min | ✅ en Drive del curso | ✅ en Drive del curso |

**Análisis:** se revisaron las grabaciones cuadro a cuadro (pantalla). El audio no se transcribió, así que lo «dicho» no se informa y no se atribuyen intenciones: se registra solo lo que se ve. Las interpretaciones van separadas, en «Insights».

**Problemas de preparación de la sesión 2 (se declaran):** no se reinició la base de datos antes de empezar y se usó la cuenta `participante1`. Por eso ORD-002 (CAM-19) ya estaba cerrada y **la tarea T3 no se podía completar como estaba diseñada**. Además, al ser dos personas juntas, sus decisiones no son independientes.

**Resultado por tarea** (según lo que se ve en pantalla)

| Participante | T1 · revisar la flota y elegir | T2 · asignar CAM-12 al Sector B | T3 · cerrar CAM-19 |
|---|---|---|---|
| Participante 1 | Asignó orden a CAM-07 a 1:40; el criterio «da una razón» no es verificable sin audio | No completada: se creó la orden para CAM-07 y no para CAM-12 | Completada a 5:35, después de abrir ORD-003 y ORD-001 |
| Participantes 2 y 3 | Asignó orden a CAM-07 (ORD-006) a 5:50; el criterio «da una razón» no es verificable sin audio | Completada: ORD-007 para CAM-12, Sector B (6:35) | No completada: eligieron CAM-19 en el formulario de asignar y el servidor respondió «CAM-19 no tiene una alerta activa» (7:50). ORD-002 ya estaba cerrada por la falta de reinicio |

**Observaciones**

| Participante | Tarea | Minuto | Lo que hizo (observado) |
|---|---|---|---|
| P1 | T1 | 0:00 – 1:40 | Recorre «Requieren atención» sin abrir ningún camión ni los sin señal. |
| P1 | T1 → T2 | 1:40 – 2:45 | «Asignar orden» en CAM-07 desde el monitoreo; crea ORD-003. |
| P1 | T2 | 3:30 – 4:30 | En el formulario pasa el cursor sobre CAM-12 y deja elegido CAM-07, que ya tenía ORD-003. La lista no muestra qué camiones tienen orden. |
| P1 | T3 | 4:40 – 5:35 | Abre ORD-003 y ORD-001 antes de llegar a ORD-002; confirma el cierre. |
| P2 y P3 | T1 | 0:00 – 5:20 | Más de 5 minutos en el monitoreo; entran a «Órdenes» y vuelven (1:10 – 1:20). No abren ningún camión ni los sin señal. |
| P2 y P3 | T1 → T2 | 5:30 – 6:35 | Asignan CAM-07 (ORD-006) y luego CAM-12, Sector B (ORD-007), desde el botón del monitoreo. |
| P2 y P3 | T3 | 7:40 – 8:00 | Eligen CAM-19, Sector B y Camión de combustible 1 en el formulario de asignar y envían; el servidor responde que no tiene alerta activa. No abren ORD-002. |
| P2 y P3 | — | 8:35 – 8:50 | Asignan orden a CAM-09 (18 %, «Bajo»), que no estaba en las tareas (ORD-008). |
| P2 y P3 | — | 9:25 | En el resto de la flota seleccionan con el cursor el texto «14 %» de CAM-19, que figura «Abastecido». |

## 3. Reunión con quien decide

**No se realizó.** Un integrante del equipo dejó de participar en la recta final y no se alcanzó a agendar la reunión antes de la entrega. Queda pendiente, con la guía de la sección 1.

## 4. Hallazgos

Un hallazgo es un patrón: el mismo problema en **tres o más** participantes. Hubo **3 participantes en 2 sesiones**; como los participantes 2 y 3 trabajaron juntos, cada patrón se informa también por sesión.

| # | Descripción | Participantes | Sesiones | Severidad | Minutos |
|---|---|---|---|---|---|
| H1 | **Para registrar el término del abastecimiento (T3), ningún participante abrió directamente la orden en proceso.** P1 abrió otras dos órdenes antes; P2–P3 usaron el formulario de asignar. La página no tenía un acceso al cierre fuera del detalle de la orden | 3 de 3 | 2 de 2 | Entorpece (en la sesión 2 la tarea no se completó) | P1 4:40 – 5:35 · P2–P3 7:40 – 8:00 |
| H2 | **Ningún participante abrió los antecedentes de un camión ni los camiones sin señal antes de asignar.** En las dos sesiones la primera orden fue para CAM-07 (12 %); CAM-28 y CAM-21, que aparecen primeros, no se abrieron | 3 de 3 | 2 de 2 | Por confirmar con personas del rol | P1 0:00 – 1:40 · P2–P3 0:00 – 5:20 |

**Observaciones que no alcanzan a ser patrón**

| # | Observación | Participantes | Minuto |
|---|---|---|---|
| O1 | En el formulario quedó elegido un camión que ya tenía orden; la lista no lo indica | 1 de 3 (P1) | P1 3:30 – 4:30 |
| O2 | Se seleccionó el nivel «14 %» de un camión que figura «Abastecido»; la página mostraba el nivel anterior al abastecimiento junto al estado nuevo | 2 de 3 (P2–P3, una sesión) | P2–P3 9:25 |
| O3 | Se asignó orden a un camión fuera de «Requieren atención» (CAM-09, 18 %) | 2 de 3 (P2–P3, una sesión) | P2–P3 8:35 |

**Insights** (interpretación del equipo a partir de los hallazgos; se confirman con más sesiones):
- El botón «Asignar orden» del monitoreo se usó sin ayuda en las dos sesiones: la asignación se resuelve desde donde se ve el camión.
- El término del abastecimiento se buscó desde el camión o desde el formulario, no desde la orden: la acción de cerrar debe estar donde está el camión (H1).
- La prioridad se tomó por el menor nivel visible y no por la falta de dato; con participantes sin experiencia en el rol no se puede saber si un controlador haría lo mismo (H2).

**Limitación de la ronda:** se pidieron cinco participantes del perfil real y hubo tres sin experiencia en el rol, dos de ellos en una sesión conjunta. En la sesión 2 no se reiniciaron los datos y se reutilizó una cuenta. Los hallazgos deben confirmarse con controladores de flota.

## 5. Mejoras priorizadas (MoSCoW)

Tablero: [MoSCoW Avance 9 en GitHub Projects](https://github.com/users/Panabless/projects/1/views/1). La clasificación la hizo el equipo.

| Mejora | Origen | MoSCoW | Categoría | Justificación |
|---|---|---|---|---|
| Botón «Cerrar ORD-00X» en la fila del camión en el monitoreo y botón «Confirmar cierre» en el listado de órdenes en proceso | H1 | **MUST** | Corrección inmediata | Patrón en 3 de 3 participantes y 2 de 2 sesiones; en una sesión la tarea no se completó |
| Un camión abastecido muestra «Abastecido · nueva lectura pendiente» en vez de su nivel anterior | O2 | **MUST** | Corrección inmediata | No alcanza a ser patrón (una sesión), pero muestra un dato desactualizado como si fuera actual. Es el mismo criterio del análisis ético del Avance 5: no presentar un dato no confiable como válido |
| Marcar en la lista del formulario los camiones que ya tienen orden | O1 | SHOULD | Pendiente | Observado en 1 de 3 |
| Invitar a revisar los camiones sin señal antes de asignar | H2 | COULD | Limitación conocida | Puede deberse al perfil; se confirma con controladores reales |
| Cálculo de distancia y tiempo hasta detenerse | Alcance original | WON'T | Limitación conocida | Fuera del flujo principal del MVP |

## 6. Iteración

| Mejora MUST | Hallazgo | Commit | Prueba que lo detectó, ejecutada de nuevo | Resultado |
|---|---|---|---|---|
| Cierre visible desde el monitoreo y el listado | H1 | `95e4d22` | `pruebas.md` C5 flujo completo, ahora desde el botón «Cerrar ORD-002» del monitoreo (ejecutada por Simón Gallardo, 15-12-2026, versión publicada) | ✅ El botón aparece en la fila de CAM-19 y el cierre se confirma |
| Abastecido sin nivel anterior | O2 | `95e4d22` | `pruebas.md` C5 flujo completo: después del cierre, CAM-19 dice «Abastecido · nueva lectura pendiente» (misma ejecución) | ✅ Ya no muestra el 14 % |

## 7. Retroalimentación a los participantes

| Participante | Qué se le informó | Fecha y medio |
|---|---|---|
| Participante 1 | Resumen de lo observado y qué mejoras se priorizaron gracias a su sesión (documento «Retroalimentación de la sesión de prueba») | 14-12-2026, entregado por el equipo |
| Participantes 2 y 3 | Resumen de lo observado y los dos cambios ya hechos gracias a su sesión (documento «Retroalimentación de la sesión de prueba») | 15-12-2026, entregado por el equipo |

**Respuesta del Participante 1 a la retroalimentación:** señaló que el título «Dónde te costó» hacía parecer que el error era suyo, y propuso «Dónde no fuimos tan claros». Se corrigió el documento para que las dificultades se atribuyan al sistema y no a la persona. El mismo criterio se aplicará a los mensajes de error de la página.
