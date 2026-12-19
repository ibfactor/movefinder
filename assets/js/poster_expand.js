const trailerFrame = document.querySelector("#details_popup > div > div > iframe");
const trailerEmptyPage = `data:text/html;base64,PCFET0NUWVBFIGh0bWw+PGh0bWw+PGhlYWQ+PHN0eWxlPmh0bWwsYm9keXtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O21hcmdpbjowfTwvc3R5bGU+PC9oZWFkPjxib2R5PjwvYm9keT48L2h0bWw+`;
let alreadyRunning = false;

async function getMovieData(id) {
	if (alreadyRunning) return;
	alreadyRunning = true;

	const f1 = await fetch("/api/info/movie_data?id=" + id);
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

	stopFindingImages = false;
	movie.images.logos.forEach((image) => {
		if (stopFindingImages) return;
		if (image.iso_639_1 == "en") {
			stopFindingImages = true;
			document.getElementById("details_popup").children[0].children[2].innerHTML = `<img src="https://image.tmdb.org/t/p/w500${image.file_path}">`;
		}
	});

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
	if (alreadyRunning) return;
	alreadyRunning = true;

	const f1 = await fetch("/api/info/tv_data?id=" + id);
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

	stopFindingImages = false;
	movie.images.logos.forEach((image) => {
		if (stopFindingImages) return;
		if (image.iso_639_1 == "en") {
			stopFindingImages = true;
			document.getElementById("details_popup").children[0].children[2].innerHTML = `<img src="https://image.tmdb.org/t/p/w500${image.file_path}">`;
		}
	});


	for (var i = 0; i < movie.videos.results.length; i++) {
		const video = movie.videos.results[i];
		if (!video.official) continue;
		if (video.site.toLowerCase() != "youtube") continue;
		if (video.type != "Trailer") continue;

		const f1 = await fetch("https://www.youtube.com/oembed?format=json&url=http://www.youtube.com/watch?v=" + video.key);
		const f2 = await f1.json();

		if (f1.status != 404) {
			trailerFrame = document.querySelector("#details_popup > div > div > iframe");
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
