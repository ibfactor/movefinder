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

async function getWatchHistoryTV(id) {
	document.getElementById("episode_selector").style.display = "block";
	seasonsData.forEach((season, index) => {
		if (season.season_number < 1) return;
		document.getElementById("season").innerHTML += `<option value="${season.season_number}~${index}">Season ${season.season_number}</option>`;
	});
	for (var i = 0; i < seasonsData[0].episode_count; i++) {
		document.getElementById("episode").innerHTML += `<option value="${i + 1}">Episode ${i + 1}</option>`;
	}
	document.getElementById("season").addEventListener("change", () => {
		const se = seasonsData[Number(document.getElementById("season").value.split("~")[1])];
		document.getElementById("episode").innerHTML = "";
		for (var i = 0; i < se.episode_count; i++) {
			document.getElementById("episode").innerHTML += `<option value="${i + 1}">Episode ${i + 1}</option>`;
		}
	});

	const f1 = await fetch("/api/account/get_history_tv", {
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

	if (f2.success) {
		if (f2.msg) {
			const se = f2.msg.split("~")[1];
			const ep = f2.msg.split("~")[2];

			document.getElementById("season").selectedIndex = Number(se - 1);
			document.getElementById("season").dispatchEvent(new Event("change"));
			document.getElementById("episode").selectedIndex = Number(ep - 1);
		}
		else {

			const f1 = await fetch("/api/account/set_history_tv", {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					email: localStorage.getItem("mf-username"),
					password: localStorage.getItem("mf-password"),
					id: id.slice(1),
					se: "1",
					ep: "1"
				})
			});

			const f2 = await f1.json();

		}

		document.getElementById("season").addEventListener("change", async () => {
			const f1 = await fetch("/api/account/set_history_tv", {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					email: localStorage.getItem("mf-username"),
					password: localStorage.getItem("mf-password"),
					id: id.slice(1),
					se: document.getElementById("season").value.split("~")[0],
					ep: document.getElementById("episode").value
				})
			});
		});

		document.getElementById("episode").addEventListener("change", async () => {
			const f1 = await fetch("/api/account/set_history_tv", {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					email: localStorage.getItem("mf-username"),
					password: localStorage.getItem("mf-password"),
					id: id.slice(1),
					se: document.getElementById("season").value.split("~")[0],
					ep: document.getElementById("episode").value
				})
			});
		});

	}
}

async function syncWatchHistory(id) {
	let sfx = "movie";
	if (id.startsWith("t")) {
		getWatchHistoryTV(id);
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

