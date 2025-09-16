document.addEventListener('DOMContentLoaded', function() {
    var scrollBtn = document.querySelector('.scroll-btn');

    scrollBtn.addEventListener('click', function(e) {
        e.preventDefault();

        var targetId = this.getAttribute('href').substring(1);
        var targetElement = document.getElementById(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Función para enviar un comentario y almacenarlo en localStorage
    window.submitComment = function() {
        var name = document.getElementById('name').value;
        var comment = document.getElementById('comment').value;

        if (name && comment) {
            // Crear un objeto con el comentario
            var newComment = { name: name, comment: comment };

            // Obtener comentarios existentes de localStorage o crear un array vacío
            var comments = JSON.parse(localStorage.getItem('comments')) || [];

            // Agregar el nuevo comentario al array
            comments.push(newComment);

            // Guardar el array de comentarios en localStorage
            localStorage.setItem('comments', JSON.stringify(comments));

            // Limpiar el formulario
            document.getElementById('name').value = '';
            document.getElementById('comment').value = '';

            // Actualizar la sección de comentarios
            updateCommentsSection();

            // Mostrar un mensaje de agradecimiento
            alert('¡Gracias por tus comentarios, ' + name + '!');
        }
    };

    // Función para actualizar la sección de comentarios
    function updateCommentsSection() {
        var commentsSection = document.getElementById('commentsSection');
        var comments = JSON.parse(localStorage.getItem('comments')) || [];

        // Limpiar la sección de comentarios
        commentsSection.innerHTML = '';

        // Mostrar los comentarios existentes
        comments.forEach(function(comment) {
            var commentDiv = document.createElement('div');
            commentDiv.classList.add('comment');
            commentDiv.innerHTML = '<strong>' + comment.name + ':</strong> ' + comment.comment;
            commentsSection.appendChild(commentDiv);
        });
    }

    // Llamar a la función de actualización al cargar la página
    updateCommentsSection();
});