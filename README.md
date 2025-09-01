# Amigo Secreto

Este proyecto es una aplicación web simple que permite a los usuarios organizar un sorteo de "Amigo Secreto". Los usuarios pueden agregar nombres a una lista, y luego la aplicación seleccionará aleatoriamente un nombre de la lista para determinar el amigo secreto.

## Funcionalidades

- **Agregar nombres**: Los usuarios pueden escribir el nombre de un amigo en un campo de texto y agregarlo a una lista visible haciendo clic en el botón "Añadir".
- **Validar entrada**: Si el campo de texto está vacío o el nombre ya existe, se mostrará una alerta pidiendo un nombre válido o indicando que el nombre ya fue añadido.
- **Visualizar la lista**: Los nombres ingresados se muestran en una lista debajo del campo de entrada.
- **Sorteo aleatorio**: Al hacer clic en el botón "Sortear amigo", se selecciona aleatoriamente un nombre de la lista y se muestra en la página como el "amigo secreto".

## Cómo usar

1. Abre el archivo `index.html` en tu navegador web.
2. En el campo de texto, escribe el nombre de un amigo.
3. Haz clic en el botón "Añadir" para agregar el nombre a la lista.
4. Repite los pasos 2 y 3 para agregar más amigos (se requieren al menos dos nombres para el sorteo).
5. Una vez que hayas agregado todos los nombres, haz clic en el botón "Sortear amigo".
6. La aplicación mostrará el nombre del amigo secreto seleccionado aleatoriamente.

## Estructura del Proyecto

- `index.html`: Contiene la estructura HTML de la aplicación.
- `style.css`: Contiene los estilos CSS para la interfaz de usuario.
- `app.js`: Contiene la lógica JavaScript para agregar nombres, validar entradas, mostrar la lista y realizar el sorteo.
- `assets/`: Contiene las imágenes utilizadas en la aplicación.
