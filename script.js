const facts = [
	"Capybaras can stay underwater for up to about 5 minutes.",
	"They have slightly webbed feet, which helps them swim.",
	"A group of capybaras is often called a herd.",
	"Capybaras communicate with whistles, purrs, and barks."
];

const factBtn = document.getElementById("factBtn");
const factText = document.getElementById("fact");
const imageBtn = document.getElementById("imageBtn");
const capyImage = document.getElementById("capyImage");

if (factBtn && factText) {
	factBtn.addEventListener("click", () => {
		const randomIndex = Math.floor(Math.random() * facts.length);
		factText.textContent = facts[randomIndex];
	});
}

if (imageBtn && capyImage) {
	imageBtn.addEventListener("click", () => {
		const imageUrl = `https://loremflickr.com/900/550/capybara?lock=${Date.now()}`;
		capyImage.src = imageUrl;
		capyImage.style.display = "block";
	});
}
