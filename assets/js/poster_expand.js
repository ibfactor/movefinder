async function getMovieData(id) {
	const f1 = await fetch("/api/info/movie_data?id=" + id);
	const f2 = await f1.json();

	if (!f2.success) {
		setTimeout(() => {
			getMovieData(id);
		}, 2000);
		return;
	}

	const movie = f2.msg;

	document.getElementById("details_popup").classList.add("show_details");
	document.getElementById("details_popup").children[0].children[0].style.backgroundImage = "url('https://image.tmdb.org/t/p/w1280" + movie.backdrop_path + "')";
	document.getElementById("details_popup").children[0].children[2].innerHTML = `<img src="https://image.tmdb.org/t/p/w500${movie.images.logos[0].file_path}">`;
}

async function getTVData(id) {
	const f1 = await fetch("/api/info/tv_data?id=" + id);
	const f2 = await f1.json();

	if (!f2.success) {
		setTimeout(() => {
			getTVData(id);
		}, 2000);
		return;
	}

	const movie = f2.msg;

	document.getElementById("details_popup").classList.add("show_details");
	document.getElementById("details_popup").children[0].children[0].style.backgroundImage = "url('https://image.tmdb.org/t/p/w1280" + movie.backdrop_path + "')";
	document.getElementById("details_popup").children[0].children[2].innerHTML = `<img src="https://image.tmdb.org/t/p/w500${movie.images.logos[0].file_path}">`;
}


document.querySelectorAll(".m-post").forEach((item, index) => {
	item.addEventListener("click", () => {
		if (item.getAttribute("data-type") == "m") getMovieData(item.getAttribute("data-id"));
		if (item.getAttribute("data-type") == "t") getTVData(item.getAttribute("data-id"));
	});
});

document.getElementById("overlay").addEventListener("click", () => {
	document.getElementById("details_popup").classList.remove("show_details");
});