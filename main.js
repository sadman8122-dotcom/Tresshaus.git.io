// Tress Haus — home page scripts
// Written by M A Sadman Alif (ID: 25229506)
// Two things happen here on the home page only:
//   1) A time-aware welcome message is written into #welcome-banner.
//   2) An original "Hair Pun Generator" widget reacts to user input.

document.addEventListener('DOMContentLoaded', function () {

	// ---------------------------------------------------------
	// 1) Welcoming message (JS-generated, home page only)
	// ---------------------------------------------------------
	var banner = document.getElementById('welcome-banner');
	if (banner) {
		var hour = new Date().getHours();
		var greeting;
		if (hour < 12) {
			greeting = 'Good morning';
		} else if (hour < 18) {
			greeting = 'Good afternoon';
		} else {
			greeting = 'Good evening';
		}
		banner.textContent = greeting + ", gorgeous! Welcome to Tress Haus — let's give your hair a haus-warming.";
	}

	// ---------------------------------------------------------
	// 2) Hair Pun Generator — an original interactive function
	//    Takes the visitor's name as input and returns a
	//    personalized, randomly-picked hair pun.
	// ---------------------------------------------------------
	var punTemplates = [
		"{name}, you're one in a MILLION strands to us!",
		"Stay curl-ous, {name} — great hair days start here.",
		"{name}, we mousse-t admit, you have great taste.",
		"Don't worry, {name}, we've got you covered — literally, root to tip.",
		"{name}, life's short, get the fringe benefits.",
		"You had us at 'hello', {name} — now let's get you a 'hair-lo'.",
		"{name}, we're totally board with bad hair days ending here.",
		"Shear happiness is coming your way, {name}.",
		"{name}, you're about to have a break-through — a hair break, that is.",
		"Keep calm and curl on, {name}."
	];

	function generatePun() {
		var input = document.getElementById('pun-name-input');
		var result = document.getElementById('pun-result');
		if (!input || !result) return;

		var rawName = input.value.trim();
		var name = rawName.length > 0 ? rawName : 'friend';
		// simple sanitation so only letters/numbers/spaces get through
		name = name.replace(/[^a-zA-Z0-9 ]/g, '');
		if (name.length === 0) name = 'friend';
		if (name.length > 20) name = name.substring(0, 20);

		var template = punTemplates[Math.floor(Math.random() * punTemplates.length)];
		var message = template.split('{name}').join(name);

		result.textContent = message;
		result.classList.remove('show');
		// restart the fade-in animation
		void result.offsetWidth;
		result.classList.add('show');
	}

	var punButton = document.getElementById('pun-generate-btn');
	if (punButton) {
		punButton.addEventListener('click', generatePun);
	}
	var punInput = document.getElementById('pun-name-input');
	if (punInput) {
		punInput.addEventListener('keydown', function (e) {
			if (e.key === 'Enter') {
				e.preventDefault();
				generatePun();
			}
		});
	}
});
