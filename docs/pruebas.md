# Plan de pruebas y registro de fallas · MVP flujo principal (Equipo 3)

**Versión evaluada:** https://grupo-3-electivo-ia-src.vercel.app/ (rama `main`). **Cuenta para ejecutar el plan:** `controlador.a@ejemplo.cl`; para las filas de permisos, `operador.a@ejemplo.cl`.

**Antes de ejecutar:** en Supabase, SQL Editor, correr `src/db/esquema.sql` para dejar los datos de ejemplo en su estado inicial. Al terminar el plan se vuelve a correr, antes de las sesiones con usuarios.

**Criterios de aceptación:** HU-01 tiene sus dos escenarios definidos en `docs/historias.md` (Avance 4). Para HU-02 a HU-05, el Avance 4 solo dejó la historia, así que el criterio de cada una se redactó en este avance a partir de su texto y se marca como *(criterio redactado en el Avance 9)*.

**Dos columnas de resultado, para no mezclar lo previsto con lo comprobado:**
- **Previsto (agente):** lo que el agente de IA comprobó antes de publicar, en un Supabase simulado y un Postgres local con el mismo `esquema.sql` (S), o solo leyendo el código (C). **No es una ejecución sobre la versión publicada.**
- **Versión publicada (equipo):** lo que un integrante ejecutó en la dirección pública. ✅ pasó · ❌ falló (con el número del Issue) · ⬜ no ejecutada.

## Plan de pruebas

| Elemento evaluado | Situación inicial y acción | Resultado esperado observable | Previsto (agente) | Versión publicada (equipo) |
|---|---|---|---|---|
| **C1 · HU-01 escenario principal:** ver en una sola vista los camiones bajo el umbral crítico de 15 % con código, último nivel y estado · *flujo completo* | Datos iniciales. Iniciar sesión como controlador. | Se abre «Estado de combustible de la flota». En «Requieren atención» aparecen CAM-07 (12 %), CAM-12 (13 %) y CAM-19 (14 %), cada uno con su código, su nivel y el estado «Crítico». El resumen dice «3 bajo 15 %». | ✅ S | ✅ |
| C1 · HU-01 · *camino de error* | Con la sesión abierta en el monitoreo, F12 → Network → **Offline** y apretar «Actualizar». | Aparece «No se pudo cargar la flota» con el motivo y un botón «Reintentar». No se muestra una lista vacía como si no hubiera camiones. Al volver a «No throttling» y apretar «Reintentar», la lista vuelve. | ✅ S (base de datos caída) | ⬜ |
| C1 · HU-01 · *caso límite* | Datos iniciales. Revisar CAM-09 (18 %, sobre el umbral) en el monitoreo. | CAM-09 **no** aparece en «Requieren atención». Aparece en «Ver el resto de la flota» con el estado «Bajo». El umbral se aplica a «menor que 15 %». | ✅ S | ⬜ |
| **C2 · HU-01 escenario alternativo y HU-03:** un camión sin datos del sensor se muestra «sin señal», con advertencia y nunca como normal · *flujo completo* | Datos iniciales. Abrir el monitoreo. | CAM-28 y CAM-21 aparecen **primeros** en «Requieren atención», con el estado «Sin señal» y el texto «último dato X %, no confiable». | ✅ S | ⬜ |
| C2 · HU-03 · *camino alternativo* | Tocar CAM-21 en el monitoreo. | En sus antecedentes aparece el recuadro «Información no confiable» y la indicación de confirmar por radio antes de decidir. En «Alertas recientes», el nivel dice «sin dato del sensor». | ✅ S | ✅ |
| C2 · HU-01 · *caso límite* | CAM-21 tiene un último dato de 40 %, sobre el umbral, pero está sin señal. | CAM-21 sigue en «Requieren atención» aunque su último dato sea alto. No aparece en el resto de la flota ni con el estado «Normal». | ✅ S | ⬜ |
| **C3 · HU-02:** consultar el último abastecimiento y las alertas recientes de un camión antes de decidir *(criterio redactado en el Avance 9)* · *flujo completo* | Datos iniciales. En el monitoreo, tocar CAM-12. | Se abre «Camión CAM-12» con su estado, nivel, último abastecimiento (fecha y «hace X h»), la lista de alertas recientes (una activa y una atendida) y la sección de órdenes del camión. | ✅ S | ✅ |
| C3 · HU-02 · *camino de error* | Escribir en la dirección `…/#camion/CAM-99`. | «No encontramos ese camión. El camión CAM-99 no existe…» con un botón «Volver al monitoreo». | ✅ S | ⬜ |
| C3 · HU-02 · *caso límite* | Abrir CAM-03, que nunca tuvo alertas, desde «Ver el resto de la flota». | Se ven sus datos y «Sin alertas registradas». No aparece el botón «Asignar orden», sino «No tiene una alerta activa: no corresponde asignarle una orden». | ✅ C | ⬜ |
| **C4 · HU-04:** asignar la orden indicando camión y sector de encuentro, sin papel ni planilla *(criterio redactado en el Avance 9)* · *flujo completo* | Datos iniciales. Desde los antecedentes de CAM-12, apretar «Asignar orden de reabastecimiento», elegir Sector B y Camión de combustible 3, y enviar. | El formulario se abre con CAM-12 ya elegido. Aparece «✓ Orden ORD-003 registrada». En el monitoreo, CAM-12 muestra ORD-003 «emitida» en vez del botón «Asignar orden». | ✅ S (Avance 8) | ✅ |
| C4 · HU-04 · *camino de error* | En «Órdenes», elegir solo el camión y enviar sin sector ni camión de combustible. | Los dos campos vacíos se marcan con su mensaje. El camión elegido no se borra. No se crea ninguna orden. | ✅ S | ⬜ |
| C4 · HU-04 · *caso límite* | Con CAM-12 ya asignado, intentar asignarle otra orden, o hacer doble clic en «Enviar orden» con un camión nuevo. | «CAM-12 ya tiene la orden ORD-003 vigente. No se creó otra.» Con el doble clic se crea una sola orden. | ✅ S (Avance 8) | ⬜ |
| **C5 · HU-05:** confirmar el cierre cuando el operador avisa que terminó, y que el camión salga de los pendientes *(criterio redactado en el Avance 9)* · *flujo completo* | Datos iniciales. ORD-002 (CAM-19) está «en proceso». Abrir ORD-002 y apretar «Confirmar cierre». | «✓ La orden ORD-002 quedó cerrada. CAM-19 pasó a «abastecido» en el monitoreo.» En el monitoreo, CAM-19 ya no está en «Requieren atención» y aparece en el resto de la flota como «Abastecido», con su último abastecimiento «hace 0 min». | ✅ C | ✅ |
| C5 · HU-05 · *camino de error* | Abrir una orden «emitida» (por ejemplo ORD-003 de la fila C4). | No aparece el botón «Confirmar cierre»: una orden que el operador no ha tomado no se puede cerrar. Con `?prueba` en la dirección, el botón aparece y el servidor responde «… está «emitida»: no se puede confirmar el cierre». | ✅ S | ⬜ |
| C5 · HU-05 · *caso límite* | Con la cuenta del operador, abrir `…/?prueba#orden/ORD-002` (o la que esté en proceso) y apretar «Confirmar cierre». | «Su rol (operador) no permite confirmar el cierre de órdenes.» La orden no cambia. | ✅ S (Avance 8, misma validación de rol) | ⬜ |

**Versión publicada ejecutada por:** Simón Gallardo · **Fecha:** 12-12-2026 · **Commit:** 826065a (rama `dev`, publicada en Vercel). Se ejecutó una fila por criterio (el flujo completo de C1, C3, C4 y C5, y el camino alternativo de C2); las demás quedan con lo previsto por el agente.

## Definición de terminado (clase 7.2)

| Condición | Cómo se cumple | Estado |
|---|---|---|
| Cumple los criterios de aceptación | Plan de pruebas de arriba, sin filas ❌ abiertas que bloqueen | ⬜ |
| Plan de pruebas ejecutado | Tabla completa sobre la versión publicada | ⬜ |
| Estados de carga y error | Monitoreo, antecedentes, órdenes y detalle tienen carga, vacío, error con «Reintentar» y éxito (`docs/robustecimiento.md`) | ✅ (revisado en el Avance 8 y en las filas C1 y C3) |
| Control de permisos | Inicio de sesión y permisos por rol (`docs/permisos.md`). El operador no ve el monitoreo de la flota | ✅ (Avance 8) |
| Despliegue operativo | Vercel desde `main`, abre sin iniciar sesión en Vercel | ⬜ |
| Sin fallas que impidan completar el flujo | Ningún Issue abierto con severidad «bloquea» | ⬜ |

## Registro de fallas

Cada falla del plan se registra como **Issue en GitHub** (pestaña Issues → New issue) con esta ficha de seis campos:

```
Título: [C4] El formulario borra el camión elegido al fallar
1. Historia y criterio: HU-04 · C4 camino de error
2. Pasos para reproducir: (lo que se hizo, en orden)
3. Resultado esperado: (copiado de la tabla)
4. Resultado obtenido: (lo que pasó, con captura)
5. Severidad: bloquea / entorpece / estético
6. Clasificación: corrección inmediata / pendiente / limitación conocida
```

| Issue | Fila del plan | Severidad | Clasificación | Estado |
|---|---|---|---|---|
| _(sin fallas registradas todavía)_ | | | | |
