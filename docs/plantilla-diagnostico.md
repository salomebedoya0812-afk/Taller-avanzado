# Plantilla de diagnostico inicial

Completa esta plantilla antes de modificar el codigo.

## 1. Datos del estudiante

- Nombre: SALOMÉ BEDOYA ARENAS
- Grupo: Jornada noche
- Fecha: 4/6/2026
- Modalidad: Individual 

## 2. Primera revision del sitio

Responde con tus palabras.

### Usabilidad

1. Que parte de la pagina te parece confusa?
    La función del botón "Click aquí" no es clara, ya que no indica qué acción realiza.

2. Que boton o texto deberia ser mas claro?
    El botón "Click aquí" debería tener un texto más descriptivo, como "Revisar diagnóstico del sitio".

3. El formulario se entiende facilmente? Explica.
    En general sí, pero algunos campos no tienen etiquetas visibles o asociadas correctamente, lo que puede generar confusión al usuario.

### Accesibilidad

1. Las imagenes tienen texto alternativo?
    No. La imagen principal no tiene atributo alt.

2. Los campos del formulario tienen etiquetas claras?
    No todos. El campo de correo no tiene una etiqueta visible y el campo de nombre no tiene correctamente asociado el atributo for.

3. El contraste de los textos permite leer sin dificultad?
    No completamente. Algunos textos tienen un contraste bajo que dificulta la lectura.

4. Los mensajes de error son claros?
    Son básicos y podrían ser más específicos para ayudar al usuario a corregir los datos ingresados.


### Diseno y estructura

1. La pagina esta organizada por secciones claras?
    Sí. Tiene encabezado, secciones de información, datos, formulario y pie de página bien diferenciados.

2. Se ve bien en celular?
    Se adapta parcialmente, pero algunos elementos pueden mejorarse para ofrecer una mejor experiencia en pantallas pequeñas.

3. Hay elementos visuales desordenados?
    No, aunque algunas tarjetas y espacios pueden optimizarse para mejorar la presentación.


### JavaScript y consola

1. Que ocurre cuando haces clic en el boton `Click aqui`?
    Se genera un error y no se ejecuta ninguna acción visible para el usuario.

2. Aparece algun error en la consola?
    Sí. Aparece un error indicando que la función mostrarDiagnosticoRapido() no existe.

3. Que archivo crees que debes revisar para corregirlo?
    El archivo src/main.js.


## 3. Capturas iniciales

Agrega aqui los nombres de tus capturas guardadas en `evidencias/`.

- Captura 1: CONSOLA_SIN_ERRORES.png
- Captura 2: npm_run_check.png
- Captura 3: PROYECTO_ANTES.png
- Captura 4: PROYECTO_DESPUES.png

## 4. Problemas encontrados

Numero	Problema encontrado	Archivo relacionado	Prioridad
1	Botón con texto poco descriptivo	index.html	Alta
2	Imagen sin atributo alt	index.html	Alta
3	Campo correo sin label visible	index.html	Alta
4	Label de nombre sin atributo for	index.html	Media
5	Error por función inexistente mostrarDiagnosticoRapido()	src/main.js	Alta
6	Validación débil del teléfono	src/main.js	Media
7	No se valida la aceptación de términos	src/main.js	Alta
8	Texto con bajo contraste visual	src/styles.css	Media
9	Código CSS repetido en efectos hover	src/styles.css	Baja
10	Mensajes de error poco específicos	src/main.js	Media