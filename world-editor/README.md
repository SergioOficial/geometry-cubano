# Geometry Cubano World Editor

Editor de niveles independiente para el proyecto web Geometry Cubano.

## Editor web
Abre `/world-editor/` en GitHub Pages. La interfaz está diseñada para móvil en horizontal y escritorio.

## APK Android
El workflow **Build Geometry Cubano World Editor APK** compila una APK de depuración firmada automáticamente con la clave debug de Android. En GitHub entra en **Actions → Build Geometry Cubano World Editor APK → último run → Artifacts** y descarga `geometry-cubano-world-editor-debug-apk`.

Esta APK sirve para instalar y probar. No es una firma de publicación permanente: para distribuir una versión release con identidad de firma estable hay que configurar un keystore privado y sus secretos de GitHub.

## Formato .gcw
Un mundo se exporta como JSON con extensión `.gcw`. Incluye:
- nombre, versión y velocidad;
- objetos con tipo, posición, escala, rotación y colores;
- colores del fondo, suelo y cuadrícula;
- animación e intensidad de cada objeto;
- música importada como data URL cuando cabe en el límite del editor.

El editor limita la música incrustada a 12 MB para evitar archivos demasiado grandes. Para mundos oficiales conviene alojar canciones como recursos separados y guardar su ruta en el manifiesto del nivel.

## Integración en el juego
Copia `gcw-loader.js` al proyecto del juego y cárgalo antes del código que renderiza niveles:

```html
<script src="./world-editor/gcw-loader.js"></script>
<script>
  async function abrirMundoOficial(ruta) {
    const mundo = await GeometryCubanoWorld.load(ruta);
    // mundo.items contiene los objetos que debe interpretar el motor del juego.
    // mundo.theme contiene los colores del fondo/suelo.
    // mundo.speed contiene la velocidad del nivel.
    return mundo;
  }
</script>
```

El cargador valida el formato y devuelve los datos; el motor de Geometry Cubano debe encargarse de convertir esos datos en colisiones, portales, física, efectos y renderizado. Los mundos del editor no sustituyen automáticamente el motor de juego.

## Estado
Primera versión funcional del editor: colocación y selección de objetos, movimiento, propiedades, colores, animaciones visuales, música, prueba visual, deshacer, importar/exportar y guardado local.
