/* Geometry Cubano World Loader
 * Lee archivos .gcw exportados por World Editor.
 * Uso: const world = await GeometryCubanoWorld.load('./mundos/mi-nivel.gcw');
 */
(function (root) {
  'use strict';
  const TYPES = new Set([
    'block','spike','slope','saw','orb','pad','coin','decoration',
    'portal_cube','portal_ship','portal_ball','portal_ufo',
    'portal_wave','portal_robot','portal_spider'
  ]);

  function validate(data) {
    if (!data || data.format !== 'GCW' || !Array.isArray(data.items)) {
      throw new Error('El archivo no es un mundo GCW válido.');
    }
    data.items.forEach((item, index) => {
      if (!TYPES.has(item.type)) throw new Error('Objeto no compatible en posición ' + index);
      ['x','y'].forEach(key => {
        if (!Number.isFinite(Number(item[key]))) throw new Error('Coordenada inválida en objeto ' + index);
      });
    });
    return data;
  }

  async function load(source) {
    let data;
    if (typeof source === 'string' || source instanceof URL) {
      const response = await fetch(source);
      if (!response.ok) throw new Error('No se pudo cargar el mundo: HTTP ' + response.status);
      data = await response.json();
    } else if (source instanceof File) {
      data = JSON.parse(await source.text());
    } else {
      data = source;
    }
    return validate(data);
  }

  function getAudio(world) {
    if (!world || !world.music || !world.music.data) return null;
    const audio = new Audio(world.music.data);
    return audio;
  }

  root.GeometryCubanoWorld = Object.freeze({ load, validate, getAudio, supportedTypes: Array.from(TYPES) });
})(typeof window !== 'undefined' ? window : globalThis);
