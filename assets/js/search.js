window.addEventListener("keyup", (event) => {
	if (event.key != "Enter" && event.key != "ArrowUp" && event.key != "ArrowDown") return;
	if (document.activeElement.tagName == "input" && document.activeElement.id != document.querySelector("#head input")) return;
	if (!document.getElementById("search").classList.contains("active")) return;

	if (event.key == "Enter") {
		document.querySelector(".search-item.active").click();
		search("");
	}
	else if (event.key == "ArrowUp") {
		if (document.querySelector(".search-item.active").previousElementSibling) {
			const prevElem = document.querySelector(".search-item.active").previousElementSibling;
			document.querySelector(".search-item.active").classList.remove("active");
			prevElem.classList.add("active");

			prevElem.scrollIntoView({
			  behavior: "smooth",
			  block: "center"
			});
		}
		else {
			const lastElem = document.querySelector(".search-item.active").parentElement.children[document.querySelector(".search-item.active").parentElement.children.length - 2];
			document.querySelector(".search-item.active").classList.remove("active");
			lastElem.classList.add("active");

			lastElem.scrollIntoView({
			  behavior: "smooth",
			  block: "center"
			});
		}
	}
	else {
		if (document.querySelector(".search-item.active").nextElementSibling && !document.querySelector(".search-item.active").nextElementSibling.classList.contains("toolbar")) {
			const nextElem = document.querySelector(".search-item.active").nextElementSibling;
			document.querySelector(".search-item.active").classList.remove("active");
			nextElem.classList.add("active");

			nextElem.scrollIntoView({
			  behavior: "smooth",
			  block: "center"
			});
		}
		else {
			const firstElem = document.querySelector(".search-item");
			document.querySelector(".search-item.active").classList.remove("active");
			firstElem.classList.add("active");

			firstElem.scrollIntoView({
			  behavior: "smooth",
			  block: "center"
			});
		}
	}
});

async function search(query) {
	document.getElementById("search").innerHTML = "";

	if (!query) {
		document.getElementById("search").classList.remove("active");
		return;
	}

	document.querySelector("#head input + i").classList.remove("fa-search");
	document.querySelector("#head input + i").classList.add("fa-spin");
	document.querySelector("#head input + i").classList.add("fa-circle-notch");
	
	const f1 = await fetch("/api/info/search?q=" + query);
	const f2 = await f1.json();

	document.querySelector("#head input + i").classList.add("fa-search");
	document.querySelector("#head input + i").classList.remove("fa-spin");
	document.querySelector("#head input + i").classList.remove("fa-circle-notch");

	if (f2.success) {
		document.getElementById("search").classList.add("active");
		console.log(f2.msg.results);
		f2.msg.results.forEach((item, index) => {
			if (item.media_type != "tv" && item.media_type != "movie") return;
			if (!item.release_date && !item.first_air_date) return;
			if (!item.poster_path) return;
			document.getElementById("search").innerHTML +=
				`<div class="search-item${index == 0 ? " active" : ""}" onclick="${item.media_type == "movie" ? "getMovieData" : "getTVData"}(${item.id});">
					<div style="background-image:url('https://image.tmdb.org/t/p/w500${item.poster_path}');"></div>
					<div>
						<h5>${item.title || item.name}</h5>
						<p>${item.media_type == "tv" ? "Show" : "Movie"}&nbsp;&nbsp;&bull;&nbsp;&nbsp;${(item.release_date || item.first_air_date).split("-")[0]}&nbsp;&nbsp;&bull;&nbsp;&nbsp;${(Math.round(item.vote_average * 100) / 100).toFixed(2)}</p>
					</div>
				</div>`
			;
		});
		document.getElementById("search").innerHTML +=
			`<div class="toolbar">
				<span><code><i class="fas fa-chevron-up"></i></code>/<code><i class="fas fa-chevron-down"></i></code> Prev/Next</span>

				<span><code>ENTER</code> to watch</span>
			</div>`
		;
	}
	else {
		document.getElementById("search").classList.remove("active");	
	}
}


window.searchTimeout = setTimeout(() => {
	console.log("Search initiated!");
}, 50);
document.querySelector("#head input").addEventListener("keyup", () => {
	if (event.key == "Enter" || event.key == "ArrowUp" || event.key == "ArrowDown") return;

	clearTimeout(window.searchTimeout);
	window.searchTimeout = setTimeout(() => {
		search(document.querySelector("#head input").value);
	}, 1300);
});



