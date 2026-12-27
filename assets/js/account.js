const email = localStorage.getItem("mf-username");
const password = localStorage.getItem("mf-password");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}


async function removePreference(name, idList) {
	const finalIDs = [];
	idList.split(",").forEach((elem) => {
		if (!elem) return;
		finalIDs.push(name + "/" + idList);
	});
	if (name == "undefined") {
		finalIDs.push("undefined");
	}
	for (var i = 0; i < finalIDs.length; i++) {
		const id = finalIDs[i];

		const f1 = await fetch("/api/account/remove_preference", {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				email: localStorage.getItem("mf-username"),
				password: localStorage.getItem("mf-password"),
				id: id
			})
		});
		const f2 = await f1.json();
			
		if (f2.success && f2.msg) {
			document.querySelector("#preferences").children[1].innerHTML = "Your preferences have been updated!";
			showPreferencesUpdate();
		}
	}
	getAccountDetails();
}

async function getMovieBookmarks(list) {
	const f1 = await fetch("/api/info/movie_data_bulk?id=" + encodeURIComponent(list.toString()));
	const f2 = await f1.json();

	document.getElementById("movie_bookmarks").innerHTML = "";

	if (f2.success) {
		f2.msg.forEach((item) => {
			document.getElementById("movie_bookmarks").innerHTML +=
				`
					<div class="m-post" data-id="${item.id}" onclick="getMovieData('${item.id}');" data-type="m">
						<div class="tools">
							<p></p>
							<p>${item.title}</p>
							<button> <i class="fas fa-play"></i>&nbsp;&nbsp;Play</button>
							<button> <i class="far fa-bookmark"></i> </button>
							<button> <i class="fas fa-chevron-down"></i> </button>
						</div>
						<div class="bg" style="background-image:url(https://image.tmdb.org/t/p/w500${item.poster_path});"></div>
					</div>
				`
			;
		});
	}
}


async function getMovieWatchHistory(list) {
	list.reverse();

	const f1 = await fetch("/api/info/movie_data_bulk?id=" + encodeURIComponent(list.toString()));
	const f2 = await f1.json();

	document.getElementById("movie_watch_history").innerHTML = "";

	if (f2.success) {
		f2.msg.forEach((item) => {
			document.getElementById("movie_watch_history").innerHTML +=
				`
					<div class="m-post" data-id="${item.id}" onclick="getMovieData('${item.id}');" data-type="m">
						<div class="tools">
							<p></p>
							<p>${item.title}</p>
							<button> <i class="fas fa-play"></i>&nbsp;&nbsp;Play</button>
							<button> <i class="far fa-bookmark"></i> </button>
							<button> <i class="fas fa-chevron-down"></i> </button>
						</div>
						<div class="bg" style="background-image:url(https://image.tmdb.org/t/p/w500${item.poster_path});"></div>
					</div>
				`
			;
		});
	}
}

async function getTVWatchHistory(list) {
	list.reverse();

	const nlist = [];
	for (var i = list.length - 1; i >= 0; i--) {
		nlist[i] = list[i].split("~")[0];
	}

	const f1 = await fetch("/api/info/tv_data_bulk?id=" + encodeURIComponent(nlist.toString()));
	const f2 = await f1.json();

	document.getElementById("tv_watch_history").innerHTML = "";

	if (f2.success) {
		f2.msg.forEach((item) => {
			document.getElementById("tv_watch_history").innerHTML +=
				`
					<div class="m-post" data-id="${item.id}" onclick="getTVData('${item.id}');" data-type="t">
						<div class="tools">
							<p></p>
							<p>${item.name}</p>
							<button> <i class="fas fa-play"></i>&nbsp;&nbsp;Play</button>
							<button> <i class="far fa-bookmark"></i> </button>
							<button> <i class="fas fa-chevron-down"></i> </button>
						</div>
						<div class="bg" style="background-image:url(https://image.tmdb.org/t/p/w500${item.poster_path});"></div>
					</div>
				`
			;
		});
	}
}

async function getTVBookmarks(list) {
	const f1 = await fetch("/api/info/tv_data_bulk?id=" + encodeURIComponent(list.toString()));
	const f2 = await f1.json();

	document.getElementById("tv_bookmarks").innerHTML = "";

	if (f2.success) {
		f2.msg.forEach((item) => {
			document.getElementById("tv_bookmarks").innerHTML +=
				`
					<div class="m-post" data-id="${item.id}" onclick="getMovieData('${item.id}');" data-type="m">
						<div class="tools">
							<p></p>
							<p>${item.name}</p>
							<button> <i class="fas fa-play"></i>&nbsp;&nbsp;Play</button>
							<button> <i class="far fa-bookmark"></i> </button>
							<button> <i class="fas fa-chevron-down"></i> </button>
						</div>
						<div class="bg" style="background-image:url(https://image.tmdb.org/t/p/w500${item.poster_path});"></div>
					</div>
				`
			;
		});
	}
}

async function getAccountDetails() {
	const f1 = await fetch("/api/get_userdata", {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			email: email,
			password: password
		})
	});
	const f2 = await f1.json();

	if (!f2.success) {
		location.replace("/");
	}
	else {
		localStorage.setItem("mf-user", f2.msg.username);
	}

	document.getElementById("login").innerHTML = `<img src="https://api.dicebear.com/11.x/lorelei/svg?seed=${f2.msg.username}&tags=mood:positive&hairColor=7a3b2e"> <span class="active"></span>`;
	document.getElementById("login").children[1].innerText = f2.msg.username;
	document.getElementById("profile_picture").src = `https://api.dicebear.com/11.x/lorelei/svg?seed=${f2.msg.username}&tags=mood:positive&hairColor=7a3b2e`;
	document.getElementById("username_holder").innerText = "@" + f2.msg.username;

	if (typeof f2.msg.bio !== "undefined" && f2.msg.bio) {
		document.getElementById("about_me").value = f2.msg.bio;
	}

	if (!f2.msg.preferences) {
		document.getElementById("preferences_txt").innerHTML = "Oh well um this is awkward... looks like we dont have anything on your tab right now. Try liking something perhaps?";
	}
	else {

		const finalPrefs = {};
		const translID = {};
		f2.msg.preferences.m.forEach((ls) => {
			ls.split(",").forEach((genre) => {
				if (!genre) return;
				if (!finalPrefs[genre.split("/")[0]]) finalPrefs[genre.split("/")[0]] = 0;
				finalPrefs[genre.split("/")[0]]++;
				if (!translID[genre.split("/")[0]]) translID[genre.split("/")[0]] = [];
				if (!translID[genre.split("/")[0]].includes(Number(genre.split("/")[1]))) translID[genre.split("/")[0]].push(Number(genre.split("/")[1]));
 			});
		});
		f2.msg.preferences.t.forEach((ls) => {
			ls.split(",").forEach((genre) => {
				if (!genre) return;
				if (!finalPrefs[genre.split("/")[0]]) finalPrefs[genre.split("/")[0]] = 0;
				finalPrefs[genre.split("/")[0]]++;
				if (!translID[genre.split("/")[0]]) translID[genre.split("/")[0]] = [];
				if (!translID[genre.split("/")[0]].includes(Number(genre.split("/")[1]))) translID[genre.split("/")[0]].push(Number(genre.split("/")[1]));
			});
		});

		const sortedPrefs = Object.entries(finalPrefs).sort((a, b) => b[1] - a[1]);

		let finalPreferences = "";
		sortedPrefs.forEach((genre) => {
			finalPreferences += "<span data-id=\"" + escapeHtml(translID[genre[0]].toString()) + "\">" + escapeHtml(genre[0]) + "<a href=\"#\">&times;</a></span>,&nbsp;&nbsp;";
		});
		document.getElementById("preferences_txt").innerHTML = finalPreferences.slice(0, -13);

		document.querySelectorAll("#preferences_txt > span").forEach((element, index) => {
			element.addEventListener("click", () => {

				document.getElementById("confirm_modal").style.display = "block";
				document.getElementById("confirm_modal").classList.add("block_scroll");
				setTimeout(() => {
					document.getElementById("confirm_modal").style.opacity = "1";
				}, 200);

				document.querySelector("#confirm_modal span").innerText = element.innerText.replace("&times;", "").replace("×", "").trim();
				document.querySelectorAll("#confirm_modal button")[1].setAttribute("onclick", `removePreference("${element.innerText.replace("&times;", "").replace("×", "").trim()}", document.querySelectorAll("#preferences_txt > span")[${index}].getAttribute("data-id"));`);
			});
		});
	}

	if (f2.msg.bookmarks) getMovieBookmarks(f2.msg.bookmarks);
	if (f2.msg.bookmarks_tv) getTVBookmarks(f2.msg.bookmarks_tv);
	if (f2.msg.watch_history_movie) getMovieWatchHistory(f2.msg.watch_history_movie);
	if (f2.msg.watch_history_tv) getTVWatchHistory(f2.msg.watch_history_tv);
}

document.getElementById("cancelDeletion").addEventListener("click", () => {
	document.getElementById("confirm_modal").style.opacity = "0";
	document.getElementById("confirm_modal").classList.remove("block_scroll");
	setTimeout(() => {
		document.getElementById("confirm_modal").style.display = "none";
	}, 200);
});

document.getElementById("confirmDeletion").addEventListener("click", () => {
	document.getElementById("confirm_modal").style.opacity = "0";
	document.getElementById("confirm_modal").classList.remove("block_scroll");
	setTimeout(() => {
		document.getElementById("confirm_modal").style.display = "none";
	}, 200);
});

getAccountDetails();

setInterval(() => {
	document.getElementById("word_count").innerText = document.getElementById("about_me").value.length;
}, 100);

document.getElementById("login").addEventListener("click", () => {
	location.href = "/account";
});

document.getElementById("saveBio").addEventListener("click", async () => {
	document.getElementById("saveBio").setAttribute("disabled", "disabled");
	document.getElementById("saveBio").innerHTML = `<i class="fas fa-floppy-disk"></i> Saving...`;
	const val = document.getElementById("about_me").value;

	const f1 = await fetch("/api/account/update_bio", {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			email: email,
			password: password,
			bio: val.slice(0, 150)
		})
	});
	const f2 = await f1.json();
	document.getElementById("saveBio").removeAttribute("disabled");

	if (!f2.success) {
		document.getElementById("saveBio").innerHTML = `<i class="fas fa-floppy-disk"></i> Errored, click to try again.`;
	}
	else {
		document.getElementById("about_me").value = f2.msg;
		document.getElementById("saveBio").innerHTML = `<i class="fas fa-floppy-disk"></i> Save`;
		document.activeElement.blur();
	}
});

document.getElementById("revert").addEventListener("click", () => {
	getAccountDetails();
});
