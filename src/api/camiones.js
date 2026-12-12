// /api/camiones · monitoreo de la flota (HU-01, HU-03) y antecedentes de un camión (HU-02). Exige sesión.
//   GET                listado de camiones: primero los que requieren atención (sin señal y bajo 15 %)
//   GET  ?id=CAM-07    antecedentes: último abastecimiento, alertas recientes y órdenes del camión
// Solo controlador y supervisor: el operador trabaja desde sus órdenes (ver docs/permisos.md).
import { db, SinConexion, ErrorDB } from './_supabase.js';
import { exigirSesion, NoAutorizado } from './_auth.js';

export const UMBRAL_CRITICO = 15;   // % · HU-01
const ID_CAMION = /^CAM-\d{2,4}$/;
const q = encodeURIComponent;
const falla = (res, status, mensaje) => res.status(status).json({ ok: false, mensaje });

// Clasificación que ve la persona. Un camión sin señal NUNCA se muestra como normal (HU-01, escenario alternativo).
export function clasificar(c) {
  if (c.estado === 'sin_senal') return { nivel: 'sin_senal', texto: 'Sin señal', atencion: true,
    motivo: `El sensor no reporta. El último dato (${c.nivel_combustible} %) no es confiable.` };
  if (c.estado === 'abastecido') return { nivel: 'abastecido', texto: 'Abastecido', atencion: false, motivo: 'Abastecido; esperando nueva lectura del sensor.' };
  if (Number(c.nivel_combustible) < UMBRAL_CRITICO) return { nivel: 'critico', texto: 'Crítico', atencion: true,
    motivo: `Bajo el umbral crítico de ${UMBRAL_CRITICO} %.` };
  if (c.estado === 'alerta') return { nivel: 'bajo', texto: 'Bajo', atencion: false, motivo: 'Nivel bajo, aún sobre el umbral crítico.' };
  return { nivel: 'normal', texto: 'Normal', atencion: false, motivo: '' };
}

// Orden de la lista: sin señal primero (no se sabe cuánto le queda), luego de menor a mayor nivel.
const peso = c => (c.clasificacion.nivel === 'sin_senal' ? 0 : c.clasificacion.atencion ? 1 : 2);
export const ordenarFlota = lista => lista.sort((a, b) => peso(a) - peso(b) || Number(a.nivel_combustible) - Number(b.nivel_combustible));

export default async function handler(req, res) {
  try {
    if (req.method !== 'GET') return falla(res, 405, 'Método no permitido.');
    const { token, yo } = await exigirSesion(req);
    if (!['controlador', 'supervisor'].includes(yo.rol)) return falla(res, 403, `Su rol (${yo.rol}) no permite ver el monitoreo de la flota. Revise sus órdenes asignadas.`);
    const id = (req.query && req.query.id) || new URL(req.url, 'http://x').searchParams.get('id');
    return id ? await antecedentes(res, token, yo, id) : await flota(res, token, yo);
  } catch (e) {
    if (e instanceof NoAutorizado) return falla(res, e.status, e.message);
    if (e instanceof ErrorDB && e.status === 401) return falla(res, 401, 'Su sesión expiró. Vuelva a iniciar sesión.');
    console.error('camiones:', e.message);
    if (e instanceof SinConexion) return falla(res, 503, 'No pudimos cargar la flota porque la base de datos no responde. Reintente en unos segundos.');
    return falla(res, 500, 'Ocurrió un error del sistema al cargar la flota. Reintente; si se repite, avise al equipo.');
  }
}

async function vigentesPorCamion(token) {
  const ordenes = await db('orden?select=id_orden,estado,alerta(id_camion)&estado=in.(emitida,en_proceso)', token);
  const m = {};
  for (const o of ordenes) if (o.alerta) m[o.alerta.id_camion] = { id_orden: o.id_orden, estado: o.estado };
  return m;
}

async function flota(res, token, yo) {
  const [camiones, alertas, vigentes] = await Promise.all([
    db('camion?select=id_camion,nombre,nivel_combustible,estado,ultimo_abastecimiento', token),
    db('alerta?select=id_camion&activa=is.true', token),
    vigentesPorCamion(token)
  ]);
  const conAlerta = new Set(alertas.map(a => a.id_camion));
  const lista = ordenarFlota(camiones.map(c => ({ ...c, clasificacion: clasificar(c), alerta_activa: conAlerta.has(c.id_camion), orden_vigente: vigentes[c.id_camion] || null })));
  return res.status(200).json({ ok: true, usuario: yo, umbral: UMBRAL_CRITICO, camiones: lista, actualizado: new Date().toISOString() });
}

async function antecedentes(res, token, yo, id) {
  if (typeof id !== 'string' || !ID_CAMION.test(id)) return falla(res, 404, 'El camión solicitado no existe. Vuelva al monitoreo y elíjalo de la lista.');
  const [[camion], alertas] = await Promise.all([
    db(`camion?select=id_camion,nombre,nivel_combustible,estado,ultimo_abastecimiento&id_camion=eq.${q(id)}`, token),
    db(`alerta?select=id_alerta,nivel_detectado,creada_en,activa&id_camion=eq.${q(id)}&order=creada_en.desc&limit=10`, token)
  ]);
  if (!camion) return falla(res, 404, `El camión ${id} no existe. Vuelva al monitoreo y elíjalo de la lista.`);
  const ids = alertas.map(a => a.id_alerta);
  const ordenes = ids.length
    ? await db(`orden?select=id_orden,estado,emitida_en,cerrada_en,anulada_en,sector(nombre),carro(nombre)&id_alerta=in.(${ids.map(q).join(',')})&order=emitida_en.desc&limit=10`, token)
    : [];
  const vigente = ordenes.find(o => ['emitida', 'en_proceso'].includes(o.estado)) || null;
  return res.status(200).json({ ok: true, usuario: yo, umbral: UMBRAL_CRITICO,
    camion: { ...camion, clasificacion: clasificar(camion), alerta_activa: alertas.some(a => a.activa), orden_vigente: vigente },
    alertas, ordenes });
}
