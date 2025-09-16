const slider = document.querySelector("#slider"),
			sliderSection = document.querySelectorAll(".slider-section");

		document.body.setAttribute('onload', 'carrusel();');


		let operacion = 0,
			counter = 0,
			widthImg = 100 / sliderSection.length;
		function carrusel() {
			setTimeout('carrusel()', 3000);
			if (counter >= sliderSection.length - 1) {
				counter = 0;
				operacion = 0;
				slider.style.transform = `translate(-${operacion}%)`;
				slider.style.transition = "none";
				return;
			}
			counter++;
			operacion = operacion + widthImg;
			slider.style.transform = `translate(-${operacion}%)`;
			slider.style.transition = "all ease .6s"
		}