# Validación del MVP con usuarios · Equipo 3

**Versión evaluada:** https://grupo-3-electivo-ia-src.vercel.app/ (rama `main`, commit _(completar)_). Entre una sesión y otra no se modificó el sistema; solo se restauraron los datos de ejemplo con `src/db/esquema.sql`.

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
| Participante 1 | _(cargo genérico, por ejemplo «despachador de flota de reparto»)_ | | | | ✅ en Drive | ✅ en Drive |
| Participante 2 | | | | | | |

**Resultado por tarea**

| Participante | T1 | T2 | T3 |
|---|---|---|---|
| Participante 1 | _(completó / completó con dificultad / no completó · tiempo)_ | | |
| Participante 2 | | | |

**Observaciones** (una fila por cosa observada)

| Participante | Tarea | Minuto | Lo que hizo (observado) | Lo que dijo (declarado) |
|---|---|---|---|---|
| | | | | |

## 3. Reunión con quien decide

**Quién:** _(cargo genérico; persona que decide sobre la adopción o se ve afectada por ella)_ · **Fecha:** · **Modalidad:**

Se le mostró el sistema funcionando (T1 a T3 en vivo), no un informe, y se contrastó con los criterios de aceptación de `docs/pruebas.md`.

| Criterio | ¿Lo da por cumplido? | Comentario |
|---|---|---|
| C1 · Ver en una vista los camiones bajo 15 % | | |
| C2 · Sin señal con advertencia, nunca como normal | | |
| C3 · Antecedentes antes de decidir | | |
| C4 · Asignar sin papel ni planilla | | |
| C5 · Cierre que saca al camión de los pendientes | | |

**Solicitudes de cambio**

| Solicitud | Tipo (información nueva / preferencia / reversión de una decisión) | Respuesta del equipo: fundamento, costo y qué quedaría fuera |
|---|---|---|
| | | |

## 4. Hallazgos

Un hallazgo es un patrón: el mismo problema observado en **tres o más** participantes. Se informa como conteo, no como porcentaje.

| # | Descripción de la falla | Participantes afectados | Severidad (bloquea / entorpece / estético) | Minuto de la grabación |
|---|---|---|---|---|
| H1 | | _N de N_ | | P1 mm:ss · P2 mm:ss |

**Insights** (afirmaciones, no preguntas):
- _(por ejemplo: «Los controladores buscan primero el camión más crítico por número, no por estado».)_

**Limitación de la ronda:** _(completar con la cantidad real de sesiones y su efecto: con menos de tres participantes ninguna observación alcanza la definición de patrón, así que lo observado se informa como observación y no como hallazgo confirmado.)_

## 5. Mejoras priorizadas (MoSCoW)

Tablero: _(link a GitHub Projects)_. Cada mejora está vinculada al hallazgo u observación que la originó. Lo que es WON'T queda como limitación conocida, con su justificación. La clasificación la hizo el equipo.

| Mejora | Origen | MoSCoW | Categoría de la falla (corrección inmediata / pendiente / limitación conocida) | Justificación |
|---|---|---|---|---|
| | | | | |

## 6. Iteración

Solo se implementan las mejoras **MUST**.

| Mejora MUST | Hallazgo | Commit o pull request | Prueba que lo detectó, ejecutada de nuevo | Resultado |
|---|---|---|---|---|
| | | | | |

## 7. Retroalimentación a los participantes

| Participante | Qué se le informó | Fecha y medio |
|---|---|---|
| Participante 1 | | |
| Participante 2 | | |
