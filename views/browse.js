import conf from "../conf.json" with { type: "json" };
import { Router } from "express";

const router = Router();

function shuffle(array) {
  let currentIndex = array.length;

  while (currentIndex != 0) {

    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
}

router.get("/", async (req, res) => {
	if (!req.query.display) res.redirect("/");
	const displayQuery = req.query.display.toLowerCase();

	if (displayQuery != "movies" && displayQuery != "shows" && displayQuery != "anime") res.redirect("/");

	let navCode = conf.nav_code.replace("<span>Home", "<span class=\"active\">Home");
	let title = "Movies";
	let dType = "m";

	let page1 = {};
	let page2 = {};
	let page3 = {};
	let page4 = {};

	var today = new Date();
	var dd = String(today.getDate()).padStart(2, "0");
	var mm = String(today.getMonth() + 1).padStart(2, "0");
	var yyyy = today.getFullYear();

	if (displayQuery == "movies") {
		navCode = conf.nav_code.replace("<span>Movies", "<span class=\"active\">Movies");

		const page1r = await fetch("https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=true&language=en-US&sort_by=popularity.desc&api_key=" + conf.key + "&page=1");
		page1 = await page1r.json();

		const page2r = await fetch("https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=true&language=en-US&sort_by=popularity.desc&api_key=" + conf.key + "&page=2");
		page2 = await page2r.json();

		const page3r = await fetch("https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=true&language=en-US&sort_by=popularity.desc&api_key=" + conf.key + "&page=3");
		page3 = await page3r.json();

		const page4r = await fetch("https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=true&language=en-US&sort_by=popularity.desc&api_key=" + conf.key + "&page=4");
		page4 = await page4r.json();
	}
	else if (displayQuery == "shows") {
		navCode = conf.nav_code.replace("<span>TV Shows", "<span class=\"active\">TV Shows");
		title = "TV Shows";
		dType = "t";

		const page1r = await fetch("https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&sort_by=popularity.desc&vote_average.gte=8&api_key=" + conf.key + "&page=1");
		page1 = await page1r.json();

		const page2r = await fetch("https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&sort_by=popularity.desc&vote_average.gte=8&api_key=" + conf.key + "&page=2");
		page2 = await page2r.json();

		const page3r = await fetch("https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&sort_by=popularity.desc&vote_average.gte=8&api_key=" + conf.key + "&page=3");
		page3 = await page3r.json();

		const page4r = await fetch("https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&sort_by=popularity.desc&vote_average.gte=8&api_key=" + conf.key + "&page=4");
		page4 = await page4r.json();
	}
	else {
		navCode = conf.nav_code.replace("<span>Anime", "<span class=\"active\">Anime");
		title = "Anime";
		dType = "t";

		const page1r = await fetch("https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&with_genres=16&sort_by=popularity.desc&vote_average.gte=8&first_air_date_year=" + yyyy + "&api_key=" + conf.key + "&page=1");
		page1 = await page1r.json();

		const page2r = await fetch("https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&with_genres=16&sort_by=popularity.desc&vote_average.gte=8&first_air_date_year=" + yyyy + "&api_key=" + conf.key + "&page=2");
		page2 = await page2r.json();

		const page3r = await fetch("https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&with_genres=16&sort_by=popularity.desc&vote_average.gte=8&first_air_date_year=" + yyyy + "&api_key=" + conf.key + "&page=3");
		page3 = await page3r.json();

		const page4r = await fetch("https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&with_genres=16&sort_by=popularity.desc&vote_average.gte=8&first_air_date_year=" + yyyy + "&api_key=" + conf.key + "&page=4");
		page4 = await page4r.json();
	}

	shuffle(page1.results);
	shuffle(page2.results);
	shuffle(page3.results);

	var page1Text = "";
	page1.results.forEach((item) => {
		page1Text +=
			`
				<div class="m-post" data-id="${item.id}" data-type="${dType}">
					<div class="tools">
						<p></p>
						<p>${item.title || item.name}</p>
						<button> <i class="fas fa-play"></i>&nbsp;&nbsp;Play</button>
						<button> <i class="far fa-bookmark"></i> </button>
						<button> <i class="fas fa-chevron-down"></i> </button>
					</div>
					<div class="bg" style="background-image:url(https://image.tmdb.org/t/p/w500${item.poster_path});"></div>
				</div>
			`
		;
	});

	var page2Text = "";
	page2.results.forEach((item) => {
		page2Text +=
			`
				<div class="m-post" data-id="${item.id}" data-type="${dType}">
					<div class="tools">
						<p></p>
						<p>${item.title || item.name}</p>
						<button> <i class="fas fa-play"></i>&nbsp;&nbsp;Play</button>
						<button> <i class="far fa-bookmark"></i> </button>
						<button> <i class="fas fa-chevron-down"></i> </button>
					</div>
					<div class="bg" style="background-image:url(https://image.tmdb.org/t/p/w500${item.poster_path});"></div>
				</div>
			`
		;
	});

	var page3Text = "";
	page3.results.forEach((item) => {
		page3Text +=
			`
				<div class="m-post" data-id="${item.id}" data-type="${dType}">
					<div class="tools">
						<p></p>
						<p>${item.title || item.name}</p>
						<button> <i class="fas fa-play"></i>&nbsp;&nbsp;Play</button>
						<button> <i class="far fa-bookmark"></i> </button>
						<button> <i class="fas fa-chevron-down"></i> </button>
					</div>
					<div class="bg" style="background-image:url(https://image.tmdb.org/t/p/w500${item.poster_path});"></div>
				</div>
			`
		;
	});

	var page4Text = "";
	page4.results.forEach((item) => {
		page4Text +=
			`
				<div class="m-post" data-id="${item.id}" data-type="${dType}">
					<div class="tools">
						<p></p>
						<p>${item.title || item.name}</p>
						<button> <i class="fas fa-play"></i>&nbsp;&nbsp;Play</button>
						<button> <i class="far fa-bookmark"></i> </button>
						<button> <i class="fas fa-chevron-down"></i> </button>
					</div>
					<div class="bg" style="background-image:url(https://image.tmdb.org/t/p/w500${item.poster_path});"></div>
				</div>
			`
		;
	});

	const heroElem = page1.results[Math.floor(page1.results.length * Math.random())];

	const finalTextArray = [page1Text, page2Text, page3Text, page4Text];

	shuffle(finalTextArray);

	const finalText = `${finalTextArray[0]} ${finalTextArray[1]} ${finalTextArray[2]} ${finalTextArray[3]}`;

	res.send(`
		<!DOCTYPE html>
		<html>
			<head>
				<title>${conf.site_name} / Browse ${title}</title>
				${conf.head_code}
			</head>
			<body>
			<div id="head"><h1>${conf.site_name}</h1> <input type="text" placeholder="Look up your favourite movie..."> <i class="fas fa-search"></i></div>
				${navCode}

				<div id="main">
					<div id="hero" data-id="${heroElem.id}" data-type="${dType}">
						<div style="background-image:url('https://image.tmdb.org/t/p/w1280${heroElem.backdrop_path}');"></div>
						<div></div>
						<div></div>
						<div></div>
						<div></div>
						<h2>${heroElem.title || heroElem.name}</h2>
						<p>${heroElem.overview}</p>
						<button> <i class="fas fa-play"></i>&nbsp;&nbsp;Play</button>
						<button> <i class="fas fa-chevron-right"></i> More Info</button>
					</div>

					<h2>Today's Pick</h2>
					<div class="m-grid">${finalText}</div>

					<div id="search">
					</div>

					<div id="containerOwner">
						<div id="details_popup">
							<div>
								<div>
									<iframe allow="autoplay" src="data:text/html;base64,PCFET0NUWVBFIGh0bWw+PGh0bWw+PGhlYWQ+PHN0eWxlPmh0bWwsYm9keXtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O21hcmdpbjowfTwvc3R5bGU+PC9oZWFkPjxib2R5PjwvYm9keT48L2h0bWw+"></iframe>
								</div>
								<div></div>
								<h2></h2>
							</div>
							<div class="buttons">
								<button> <i class="fas fa-play"></i>&nbsp;&nbsp;Play</button>
								<button> <i class="far fa-bookmark"></i></button>
								<button> <i class="far fa-thumbs-up"></i></button>

								<button id="muteBtn"><i class="fas fa-volume"></i></button>
							</div>
							<div id="content">
								<p id="tags"><span></span> <span></span> <span></span></p>
								<p id="genres"><span>Genres:</span></p>
								<p id="notification"></p>
								<p id="overview"></p>
							</div>
							<div id="belongs_to_collection">
								<h3></h3>
								<div class="m-grid"></div>
							</div>
							<div id="similar">
								<h3>Similar</h3>
								<div class="m-grid"></div>
							</div>
						</div>
						<div id="overlay"></div>
					</div>
				</div>

				<div id="login_modal">
					<button id="login_close">&times;</button>
					<h2>Log in / Sign up</h2>
					<div class="form-status" id="login_status">
						<div class="warn">
							<h5><i class="fas fa-triangle-exclamation"></i> <span></span></h5>
						</div>
						<div class="success">
							<h5><i class="fas fa-check"></i> <span></span></h5>
						</div>
					</div>
					<div class="input-group">
						<label for="email">Email</label>
						<input type="email" id="email" placeholder=" ">
						<span class="pass"><i class="fas fa-check"></i></span>
						<span class="fail"><i class="fas fa-times"></i></span>
					</div>
					<button class="input" id="continueMail">Continue <i class="fas fa-chevron-right"></i></button>
				</div>

				<div id="preferences">
					<i class="fas fa-thumbs-up"></i>
					<p>Your preferences have been updated! (can be modified in your profile)</p>
				</div>

				<script src="/assets/js/nav.js"></script>
				<script src="/assets/js/login.js"></script>
				<script src="/assets/js/poster_expand.js"></script>
				<script src="/assets/js/render.js"></script>
				<script src="/assets/js/search.js"></script>
			</body>
		</html>
	`);
});

export default router;