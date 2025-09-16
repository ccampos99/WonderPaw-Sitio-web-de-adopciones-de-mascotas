var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    centeredSlides:true,
    loop:true,
    spaceBetween: 30,
    grabCursor:true,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'

    },
    breakpoints : {
        991: {
            slidesPerView: 3
        }
    }
});

document.addEventListener('DOMContentLoaded', function() {
    // Selecciona el botón por su clase
    var btnMenu = document.querySelector('.btn-1');

    // Agrega un listener para el evento de clic
    btnMenu.addEventListener('click', function() {
        // Aquí puedes realizar acciones específicas
        alert('Gracias por visitar nuestra pagina web, tus mascotas estaran agradecidas');
        // Puedes agregar más acciones aquí, como redirigir a otra página:
        // window.location.href = 'otrapagina.html';
    });
});