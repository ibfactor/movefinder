function showPreferencesUpdate() {
	setTimeout(() => {
		document.querySelector("#preferences").classList.add("showActive");
	}, 200);
	setTimeout(() => {
		document.querySelector("#preferences").classList.remove("showActive");
		document.querySelector("#preferences").children[1].innerHTML = `Your preferences have been updated! (can be modified in your profile)`;
	}, 2500);
}

async function addPreference(element, id, t) {
	if (!localStorage.getItem("mf-username") || !localStorage.getItem("mf-password")) {
		document.getElementById("login").click();
		return;
	}

	element.setAttribute("disabled", "disabled");

	element.children[0].classList.remove("fa-thumbs-up");
	element.children[0].classList.add("fa-circle-notch");
	element.children[0].classList.add("fa-spin");

	const f1 = await fetch("/api/account/add_preference", {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			email: localStorage.getItem("mf-username"),
			password: localStorage.getItem("mf-password"),
			id: id,
			type: t
		})
	});
	const f2 = await f1.json();

	element.removeAttribute("disabled");
	element.children[0].classList.add("fa-thumbs-up");
	element.children[0].classList.remove("fa-circle-notch");
	element.children[0].classList.remove("fa-spin");
		
	if (f2.success && f2.msg) {
		showPreferencesUpdate();
	}
}

async function toggleBookmark(element, id, tv = false) {
	if (!localStorage.getItem("mf-username") || !localStorage.getItem("mf-password")) {
		document.getElementById("login").click();
		return;
	}

	element.setAttribute("disabled", "disabled");

	element.children[0].classList.remove("fa-bookmark");
	element.children[0].classList.remove("far");

	element.children[0].classList.add("fas");
	element.children[0].classList.add("fa-circle-notch");
	element.children[0].classList.add("fa-spin");

	let link = "/api/account/toggle_bookmark";
	if (tv) {
		link = "/api/account/toggle_bookmark_tv";
	}

	const f1 = await fetch(link, {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			email: localStorage.getItem("mf-username"),
			password: localStorage.getItem("mf-password"),
			id: id.toString()
		})
	});
	const f2 = await f1.json();

	element.removeAttribute("disabled");

	if (!f2.success || !f2.msg) {
		element.children[0].classList.add("fa-bookmark");
		element.children[0].classList.add("far");

		element.children[0].classList.remove("fas");
		element.children[0].classList.remove("fa-circle-notch");
		element.children[0].classList.remove("fa-spin");
	}
	else {
		element.children[0].classList.add("fa-bookmark");

		element.children[0].classList.remove("fa-circle-notch");
		element.children[0].classList.remove("fa-spin");
	}
}

const trailerFrame = document.querySelector("#details_popup > div > div > iframe");
const trailerEmptyPage = `data:text/html;base64,PCFET0NUWVBFIGh0bWw+PGh0bWw+PGhlYWQ+PHN0eWxlPmh0bWwsYm9keXtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O21hcmdpbjowfTwvc3R5bGU+PC9oZWFkPjxib2R5PjwvYm9keT48L2h0bWw+`;
let alreadyRunning = false;

function getRelativeTime(targetDate) {
  const now = new Date();
  const target = new Date(targetDate);

  const diffInSeconds = Math.max(0, Math.round((target - now) / 1000));

  const units = [
    { unit: 'year', seconds: 31536000 },
    { unit: 'month', seconds: 2592000 },
    { unit: 'week', seconds: 604800 },
    { unit: 'day', seconds: 86400 }
  ];

  for (const { unit, seconds } of units) {
    if (diffInSeconds >= seconds) {
      const value = Math.floor(diffInSeconds / seconds);
      return `in ${value} ${unit}${value !== 1 ? 's' : ''}`;
    }
  }

  if (diffInSeconds >= 86400) return 'tomorrow';
  return 'today';
}


function runtimeToHuman(minutes) {
	const hours = Math.floor(minutes / 60);
	const mins = Math.round(minutes % 60);

	if (mins == 60) {
		mins = 0;
		hours += 1;
	}
	if (hours) return hours + "h " + mins + "m";
	return mins + "m";
}

async function getMovieData(id) {
	trailerFrame.src = trailerEmptyPage;
	if (alreadyRunning) return;
	alreadyRunning = true;

	let ext = "";
	if (localStorage.getItem("mf-username") && localStorage.getItem("mf-password")) {
		ext = "&email=" + encodeURIComponent(localStorage.getItem("mf-username"));
	}

	const f1 = await fetch("/api/info/movie_data?id=" + id + ext);
	const f2 = await f1.json();

	alreadyRunning = false;

	if (!f2.success) {
		setTimeout(() => {
			getMovieData(id);
		}, 2000);
		return;
	}

	const movie = f2.msg;

	document.getElementById("details_popup").classList.add("show_details");
	document.getElementById("details_popup").children[0].children[0].style.backgroundImage = "url('https://image.tmdb.org/t/p/w1280" + movie.backdrop_path + "')";

	document.getElementById("similar").children[1].innerHTML = "";
	movie.similar.results.forEach((item) => {
		if (!item.poster_path) return;
		document.getElementById("similar").children[1].innerHTML +=
			`
				<div class="m-post" data-id="${item.id}" data-type="m" onclick="getMovieData('${item.id}')">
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

	if (!f2.msg.bookmarked) {
		document.querySelectorAll("#details_popup .buttons > button")[1].children[0].classList.remove("fas");
		document.querySelectorAll("#details_popup .buttons > button")[1].children[0].classList.add("far");
	}
	else {
		document.querySelectorAll("#details_popup .buttons > button")[1].children[0].classList.add("fas");
		document.querySelectorAll("#details_popup .buttons > button")[1].children[0].classList.remove("far");
	}

	document.querySelector("#details_popup .buttons > button").addEventListener("click", () => {
		location.href = "/watch?id=m" + movie.id;
	});

	document.getElementById("containerOwner").scrollTo({
	  top: 0,
	  left: 0,
	  behavior: 'smooth'
	});

	stopFindingImages = false;
	movie.images.logos.forEach((image) => {
		if (stopFindingImages) return;
		if (image.iso_639_1 == "en") {
			stopFindingImages = true;
			document.getElementById("details_popup").children[0].children[2].innerHTML = `<img src="https://image.tmdb.org/t/p/w500${image.file_path}">`;
		}
	});

	if (!stopFindingImages) {
		document.getElementById("details_popup").children[0].children[2].innerHTML = movie.title;
	}

	document.getElementById("tags").children[0].innerText = movie.release_date.split("-")[0];

	document.getElementById("tags").children[1].innerText = runtimeToHuman(movie.runtime);

	document.getElementById("tags").children[2].innerHTML = `<i class="fa-brands fa-imdb"></i> ` + (Math.round(movie.vote_average * 100) / 100).toFixed(2);

	document.getElementById("overview").innerText = movie.overview;

	document.getElementById("notification").innerHTML = "";

	document.querySelectorAll("#details_popup .buttons > button")[1].setAttribute("onclick", `toggleBookmark(this, "${movie.id}");`);

	document.getElementById("belongs_to_collection").style.display = "none";
	if (movie.belongs_to_collection) {
		document.getElementById("belongs_to_collection").style.display = "block";
		document.getElementById("belongs_to_collection").children[0].innerText = "Belongs to " + movie.belongs_to_collection.name;
		if (!movie.belongs_to_collection.name.toLowerCase().startsWith("the")) {
			document.getElementById("belongs_to_collection").children[0].innerText = "Belongs to the " + movie.belongs_to_collection.name;
		}

		const related = movie.collection_data;

		document.getElementById("belongs_to_collection").children[1].innerHTML = "";
		related.forEach((item) => {
			if (item.media_type == "movie") {
				document.getElementById("belongs_to_collection").children[1].innerHTML +=
					`
						<div class="m-post" data-id="${item.id}" data-type="m" onclick="getMovieData('${item.id}')">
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
			}
			else if (item.media_type == "tv") {
				document.getElementById("belongs_to_collection").children[1].innerHTML +=
					`
						<div class="m-post" data-id="${item.id}" data-type="t" onclick="getTVData('${item.id}')">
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
			}
		});
	}

	var genresText = "";
	var genresProgrammatic = "";
	movie.genres.forEach((genre) => {
		genresText += genre.name + ", ";
		genresProgrammatic += genre.name + "/" + genre.id + ",";
	});

	document.getElementById("genres").innerHTML = `<span>Genres:</span> ${genresText.slice(0, -2)}`;

	document.querySelectorAll("#details_popup .buttons > button")[2].setAttribute("onclick", `addPreference(this, "${genresProgrammatic}", "m");`);

	for (var i = 0; i < movie.videos.results.length; i++) {
		const video = movie.videos.results[i];
		if (!video.official) continue;
		if (video.site.toLowerCase() != "youtube") continue;
		if (video.type != "Trailer") continue;

		const f1 = await fetch("https://www.youtube.com/oembed?format=json&url=http://www.youtube.com/watch?v=" + video.key);
		const f2 = await f1.json();

		if (f1.status != 404) {
			trailerFrame.addEventListener("load", () => {
				trailerFrame.style.opacity = 1;
				trailerFrame.contentWindow.postMessage(
					JSON.stringify({
					  event: "command",
					  func: "unMute",
					  args: []
					}),
					"https://www.youtube.com"
				);
			});
			trailerFrame.src = "https://www.youtube.com/embed/" + video.key + "?autoplay=1&mute=1&controls=0&playsinline=1&enablejsapi=1&t=20";
			break;
		}
	}
}


async function getTVData(id) {
	trailerFrame.src = trailerEmptyPage;
	if (alreadyRunning) return;
	alreadyRunning = true;

	let ext = "";
	if (localStorage.getItem("mf-username") && localStorage.getItem("mf-password")) {
		ext = "&email=" + encodeURIComponent(localStorage.getItem("mf-username"));
	}

	const f1 = await fetch("/api/info/tv_data?id=" + id + ext);
	const f2 = await f1.json();

	alreadyRunning = false;

	if (!f2.success) {
		setTimeout(() => {
			getTVData(id);
		}, 2000);
		return;
	}

	const movie = f2.msg;

	document.getElementById("details_popup").classList.add("show_details");
	document.getElementById("details_popup").children[0].children[0].style.backgroundImage = "url('https://image.tmdb.org/t/p/w1280" + movie.backdrop_path + "')";


	if (!f2.msg.bookmarked) {
		document.querySelectorAll("#details_popup .buttons > button")[1].children[0].classList.remove("fas");
		document.querySelectorAll("#details_popup .buttons > button")[1].children[0].classList.add("far");
	}
	else {
		document.querySelectorAll("#details_popup .buttons > button")[1].children[0].classList.add("fas");
		document.querySelectorAll("#details_popup .buttons > button")[1].children[0].classList.remove("far");
	}

	document.querySelector("#details_popup .buttons > button").addEventListener("click", () => {
		location.href = "/watch?id=m" + movie.id;
	});

	document.getElementById("containerOwner").scrollTo({
	  top: 0,
	  left: 0,
	  behavior: 'smooth'
	});

	stopFindingImages = false;
	movie.images.logos.forEach((image) => {
		if (stopFindingImages) return;
		if (image.iso_639_1 == "en") {
			stopFindingImages = true;
			document.getElementById("details_popup").children[0].children[2].innerHTML = `<img src="https://image.tmdb.org/t/p/w500${image.file_path}">`;
		}
	});

	if (!stopFindingImages) {
		document.getElementById("details_popup").children[0].children[2].innerHTML = movie.name;
	}


	document.getElementById("tags").children[0].innerText = movie.first_air_date.split("-")[0];
	if (movie.status == "Ended" || movie.status == "Cancelled" || movie.status == "Returning Series") {
		if (movie.first_air_date.split("-")[0] != movie.last_air_date.split("-")[0]) {
			document.getElementById("tags").children[0].innerText = movie.first_air_date.split("-")[0] + "-" + movie.last_air_date.split("-")[0];
		}
	}
	else if (movie.status != "Planned" && movie.status != "In Production") {
		document.getElementById("tags").children[0].innerText = movie.first_air_date.split("-")[0] + "-(present)";
	}

	// document.getElementById("tags").children[1].innerText = runtimeToHuman(mov);

	document.getElementById("tags").children[2].innerHTML = `<i class="fa-brands fa-imdb"></i> ` + (Math.round(movie.vote_average * 100) / 100).toFixed(2);

	document.getElementById("tags").children[1].innerText = "~" + runtimeToHuman(movie.last_episode_to_air.runtime);

	if (movie.next_episode_to_air) {
		if (movie.next_episode_to_air.air_date) {
			const next_air_date = new Date(movie.next_episode_to_air.air_date);


			const formatted = next_air_date.toLocaleDateString("en-GB", {
			  year: "numeric",
			  month: "long",
			  day: "numeric",
			  weekday: "long"
			});

			const text = "Next episode airs on " + formatted + "<br><span>" + getRelativeTime(next_air_date) + "</span>";

			document.getElementById("notification").innerHTML = `<i class="fas fa-bell"></i>` + text;
		}
		else {
			document.getElementById("notification").innerHTML = "";
		}
	}
	else {
		document.getElementById("notification").innerHTML = "";
	}

	document.getElementById("overview").innerText = movie.overview;

	document.querySelectorAll("#details_popup .buttons > button")[1].setAttribute("onclick", `toggleBookmark(this, "${movie.id}", true);`);


	var genresText = "";
	var genresProgrammatic = "";
	movie.genres.forEach((genre) => {
		genresText += genre.name + ", ";
		genresProgrammatic += genre.name + "/" + genre.id + ",";
	});

	document.getElementById("genres").innerHTML = `<span>Genres:</span> ${genresText.slice(0, -2)}`;

	document.querySelectorAll("#details_popup .buttons > button")[2].setAttribute("onclick", `addPreference(this, "${genresProgrammatic}", "t");`);

	document.getElementById("similar").children[1].innerHTML = "";
	movie.similar.results.forEach((item) => {
		if (!item.poster_path) return;
		document.getElementById("similar").children[1].innerHTML +=
			`
				<div class="m-post" data-id="${item.id}" data-type="m" onclick="getTVData('${item.id}')">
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

	document.getElementById("belongs_to_collection").style.display = "none";
	if (movie.belongs_to_collection) {
		document.getElementById("belongs_to_collection").style.display = "block";
		document.getElementById("belongs_to_collection").children[0].innerText = "Belongs to " + movie.belongs_to_collection.name;
		if (!movie.belongs_to_collection.name.toLowerCase().startsWith("the")) {
			document.getElementById("belongs_to_collection").children[0].innerText = "Belongs to the " + movie.belongs_to_collection.name;
		}

		const related = movie.collection_data;

		document.getElementById("belongs_to_collection").children[1].innerHTML = "";
		related.forEach((item) => {
			if (item.media_type == "movie") {
				document.getElementById("belongs_to_collection").children[1].innerHTML +=
					`
						<div class="m-post" data-id="${item.id}" data-type="m" onclick="getMovieData('${item.id}')">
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
			}
			else if (item.media_type == "tv") {
				document.getElementById("belongs_to_collection").children[1].innerHTML +=
					`
						<div class="m-post" data-id="${item.id}" data-type="t" onclick="getTVData('${item.id}')">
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
			}
		});
	}


	for (var i = 0; i < movie.videos.results.length; i++) {
		const video = movie.videos.results[i];
		// if (!video.official) continue;
		if (video.site.toLowerCase() != "youtube") continue;
		if (video.type != "Trailer") continue;

		const f1 = await fetch("https://www.youtube.com/oembed?format=json&url=http://www.youtube.com/watch?v=" + video.key);
		const f2 = await f1.json();

		if (f1.status != 404) {
			trailerFrame.addEventListener("load", () => {
				trailerFrame.style.opacity = 1;
				trailerFrame.contentWindow.postMessage(
					JSON.stringify({
					  event: "command",
					  func: "unMute",
					  args: []
					}),
					"https://www.youtube.com"
				);
			});
			trailerFrame.src = "https://www.youtube.com/embed/" + video.key + "?autoplay=1&mute=1&controls=0&playsinline=1&enablejsapi=1&t=20";
			break;
		}
	}

}


document.querySelectorAll(".m-post").forEach((item, index) => {
	item.addEventListener("click", () => {
		if (item.getAttribute("data-type") == "m") getMovieData(item.getAttribute("data-id"));
		if (item.getAttribute("data-type") == "t") getTVData(item.getAttribute("data-id"));
	});
});

document.getElementById("overlay").addEventListener("click", () => {
	document.getElementById("details_popup").classList.remove("show_details");
	trailerFrame.src = trailerEmptyPage;
});

document.getElementById("muteBtn").addEventListener("click", () => {
	document.getElementById("muteBtn").children[0].classList.toggle("fa-volume");
	document.getElementById("muteBtn").children[0].classList.toggle("fa-volume-xmark");

	if (document.getElementById("muteBtn").children[0].classList.contains("fa-volume-xmark")) {
		trailerFrame.style.opacity = 1;
		trailerFrame.contentWindow.postMessage(
			JSON.stringify({
			  event: "command",
			  func: "mute",
			  args: []
			}),
			"https://www.youtube.com"
		);
	}
	else {
		trailerFrame.style.opacity = 1;
		trailerFrame.contentWindow.postMessage(
			JSON.stringify({
			  event: "command",
			  func: "unMute",
			  args: []
			}),
			"https://www.youtube.com"
		);
	}
});


if (location.href.replace("https://", "").replace("http://").split("/")[1].startsWith("browse") || location.href.replace("https://", "").replace("http://").split("/")[1] == "") {
	document.getElementById("hero").addEventListener("click", () => {
		if (document.getElementById("hero").getAttribute("data-type") == "m") {
			getMovieData(document.getElementById("hero").getAttribute("data-id"));
		}
		else {
			getTVData(document.getElementById("hero").getAttribute("data-id"));
		}
	});
}

