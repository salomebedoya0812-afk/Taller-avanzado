# Informe de entrega - Semana 14

## 1. Datos generales

- Nombre del estudiante: SALOMÉ BEDOYA ARENAS
- Grupo: Jornada noche
- Fecha: 4/6/2026
- Nombre del proyecto: Taller avanzado

## 2. Librerias instaladas

Marca las librerias que usaste despues de ejecutar `npm install`.

- [X] Vite
- [X] Bootstrap
- [X] Bootstrap Icons
- [X] Chart.js

## 3. Cambios realizados

Completa la tabla con minimo 8 mejoras.

| Numero | Problema inicial                                                      | Cambio aplicado                                                        | Archivo modificado | Tipo de mejora |
| ------ | --------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------ | -------------- |
| 1      | Botón con texto poco claro ("Click aquí")                             | Se cambió por "Revisar diagnóstico del sitio"                          | index.html         | Usabilidad     |
| 2      | Imagen principal sin atributo `alt`                                   | Se agregó texto alternativo descriptivo                                | index.html         | Accesibilidad  |
| 3      | Campo "Nombre completo" sin asociación correcta con label             | Se agregó atributo `for="studentName"` al label                        | index.html         | Accesibilidad  |
| 4      | Campo de correo sin label visible                                     | Se agregó label asociado al campo de correo                            | index.html         | Accesibilidad  |
| 5      | Contenedor de mensajes no era accesible para lectores de pantalla     | Se agregaron `role="alert"` y `aria-live="polite"`                     | index.html         | Accesibilidad  |
| 6      | Texto principal con bajo contraste                                    | Se cambió el color de `.texto-bajo-contraste` para mejorar legibilidad | styles.css         | CSS            |
| 7      | Código CSS repetido en efectos hover                                  | Se unificaron las reglas hover para tarjetas y componentes             | styles.css         | Optimización   |
| 8      | Error de consola por función inexistente `mostrarDiagnosticoRapido()` | Se creó la función y se eliminó el error                               | main.js            | JS             |
| 9      | Validación débil del teléfono                                         | Se implementó validación con expresión regular de 10 dígitos           | main.js            | JS             |
| 10     | No se validaba la aceptación de términos y condiciones                | Se agregó validación obligatoria del checkbox                          | main.js            | JS             |


## 4. Pruebas realizadas

Marca las pruebas que realizaste.

- [X] Ejecute el proyecto con `npm run dev`.
- [X] Revise la pagina en el navegador.
- [X] Probe el formulario con datos vacios.
- [X] Probe el formulario con telefono incorrecto.
- [X] Probe el formulario con telefono de 10 digitos.
- [X] Revise la consola del navegador.
- [X] Ejecute `npm run check`.
- [X] Revise la pagina en vista movil.

## 5. Evidencias

Indica el nombre de las capturas guardadas en la carpeta `evidencias/`.

| Evidencia | Nombre del archivo |
|---|---|
| Antes de los cambios |  PROYECTO_ANTES.png|
| Despues de los cambios | PROYECTO_DESPUES.png |
| Consola sin errores | CONSOLA_SIN_ERRORES.png|
| Resultado de `npm run check` | npm_run_check.png |

## 6. Recursos consultados

Escribe minimo dos recursos que consultaste.

| Recurso consultado            | Que aprendiste                                                                                                                                                                         |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MDN HTML Label Accessibility  | Aprendí que cada campo de formulario debe estar asociado a una etiqueta `label` mediante el atributo `for`, para mejorar la accesibilidad y facilitar el uso con lectores de pantalla. |
| MDN Img Alt Attribute         | Aprendí que todas las imágenes informativas deben incluir un atributo `alt` descriptivo para que los usuarios con discapacidad visual puedan comprender su contenido.                  |
| Bootstrap Forms Documentation | Aprendí a utilizar clases de Bootstrap para mejorar la apariencia, organización y adaptabilidad de los formularios en diferentes dispositivos.                                         |
| Chart.js Responsive Chart     | Aprendí a configurar gráficos responsivos para que se ajusten correctamente a distintos tamaños de pantalla sin perder legibilidad.                                                    |


## 7. Reflexion final

Responde con tus palabras.

1. Que fue lo mas dificil de corregir?
    Lo más difícil fue corregir los errores de JavaScript, especialmente encontrar la función que estaba generando el error en la consola y mejorar las validaciones del formulario para que fueran más completas y claras para el usuario.

2. Que aprendiste sobre accesibilidad?
    Aprendí que la accesibilidad permite que más personas puedan utilizar una página web, incluyendo usuarios con discapacidades visuales o que usan lectores de pantalla. También aprendí la importancia de utilizar etiquetas label, atributos alt, buen contraste de colores y mensajes accesibles.

3. Por que no basta con que una pagina simplemente funcione?
    Porque una página también debe ser fácil de entender, accesible para todos los usuarios, adaptable a diferentes dispositivos y estar libre de errores. Si una página funciona pero es difícil de usar, la experiencia del usuario será deficiente.

4. Que mejora agregarias si tuvieras mas tiempo?
    Agregaría validaciones más avanzadas en el formulario, animaciones suaves para mejorar la experiencia del usuario y una sección de estadísticas más completa con gráficos interactivos y filtros para visualizar mejor la información.