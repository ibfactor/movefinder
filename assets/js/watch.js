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


async function syncWatchHistory(id) {
	let sfx = "movie";
	if (id.startsWith("t")) {
		getWatchHistoryTV();
		return;
	}
	const f1 = await fetch("/api/account/update_history_" + sfx, {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			email: localStorage.getItem("mf-username"),
			password: localStorage.getItem("mf-password"),
			id: id.slice(1)
		})
	});
	const f2 = await f1.json();
}

syncWatchHistory(document.getElementById("comments_box").getAttribute("data-id"));

