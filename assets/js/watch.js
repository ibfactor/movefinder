document.getElementById("playButton").addEventListener("click", () => {
	document.getElementById("playButton").children[0].classList.remove("fa-play");
	document.getElementById("playButton").children[0].classList.add("fa-circle-notch");
	document.getElementById("playButton").children[0].classList.add("fa-spin");

	setTimeout(() => {
		document.getElementById("playButton").children[0].classList.add("fa-play");
		document.getElementById("playButton").children[0].classList.remove("fa-circle-notch");
		document.getElementById("playButton").children[0].classList.remove("fa-spin");
		document.getElementById("playerMain").classList.add("active");
	}, 1000);
});