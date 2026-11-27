# Bitácora de desarrollo con IA

Herramienta: ChatGPT con Codex. Punto de partida: la consigna de KODIGO. Las instrucciones de trabajo que siguen las formuló el asistente para implementar el encargo. Las pruebas se registran por separado de las decisiones de diseño.

## Concepción
«Diseña un recetario salvadoreño pequeño que ayude a elegir qué preparar según el tiempo disponible y permita guardar recetas. Implementa inicio, explorador, fichas y cuaderno con Next.js 16 y TypeScript. Define qué se ejecuta en servidor y qué necesita el navegador».

Criterios de aceptación: llegar desde inicio a una ficha, filtrar por texto y tiempo, guardar una receta, recuperarla al recargar y quitarla del cuaderno. Se eligió una API de catálogo de solo lectura y almacenamiento local para el cuaderno personal.

## Catálogo y estructura
«Crea un catálogo tipado de café y cacao, una portada con fotografía del ingrediente y un Route Handler GET. Comparte la misma colección entre la API y las páginas de detalle». La API se genera durante el build. Así se puede alojar el catálogo como una aplicación exportada sin servicios de pago ni claves externas.

## Interacción
«Implementa el buscador por ingrediente y tiempo con estados de carga, error y reintento. Usa un componente de cliente para los filtros y el cuaderno; mantén las fichas de receta en el servidor». El buscador ignora mayúsculas y tildes. El cuaderno lee después de hidratar y escribe al pulsar el botón de guardado. Se manejan fallos del almacenamiento y cambios en otra pestaña.

## Revisión y corrección
«Revisa qué ocurre si el usuario recarga la página, escribe “cafe” sin tilde o tiene una entrada anterior con JSON inválido». La primera versión atrapaba el error de lectura, pero al guardar volvía a analizar el mismo JSON inválido, dejando el cuaderno bloqueado. Ahora los datos malformados se recuperan como una lista vacía; el siguiente guardado válido reconstruye la entrada. La lectura del navegador sigue ocurriendo después de la hidratación.

## Validación y entrega
«Compila con Next.js, comprueba los tipos y recorre el flujo de una receta en el navegador». El build y TypeScript finalizaron correctamente. La API exportó seis registros. En el navegador se abrió el recetario, se buscó naranja, se abrió la ficha de café helado y se guardó en el cuaderno. Tras recargar, la receta seguía presente. Al quitarla, apareció el estado vacío. Para pantallas de hasta 680 px las columnas pasan a una sola y los filtros se apilan.
