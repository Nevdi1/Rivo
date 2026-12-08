const menu = document.querySelector('.menu');
const menuButton = document.querySelector('.menu__icon');
const menuLinks = document.querySelectorAll('.menu__link');

menuButton.addEventListener('click', function () {
	const asActive = menu.classList.toggle('_action');
	document.body.classList.toggle('_lock');

	menuButton.setAttribute('aria-expanded', asActive);
});

for (let i = 0; i < menuLinks.length; i++) {
	menuLinks[i].addEventListener('click', function () {
		menu.classList.remove('_action');
		document.body.classList.remove('_lock');
	});
}
