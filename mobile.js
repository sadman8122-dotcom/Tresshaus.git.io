// Tress Haus — mobile navigation toggle
// Rebuilt by M A Sadman Alif (ID: 25229506)
document.addEventListener('DOMContentLoaded', function () {
	var toggle = document.getElementById('mobile-navigation');
	var nav = document.getElementById('navigation');
	if (!toggle || !nav) return;

	toggle.addEventListener('click', function () {
		toggle.classList.toggle('open');
		nav.classList.toggle('mobile-open');
	});
});
