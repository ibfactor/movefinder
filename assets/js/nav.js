const paths = {
	"home": "/",
	"movies": "/browse?display=movies",
	"tv shows": "/browse?display=shows",
	"anime": "/browse?display=anime"
};

document.querySelectorAll("#nav > button").forEach((item) => {
	if (item.id == "login") return;
	const page = item.innerText.trim().toLowerCase();

	item.addEventListener("click", () => {
		location.href = paths[page];
	});
});