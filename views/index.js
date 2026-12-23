import conf from "../conf.json" with { type: "json" };
import { Router } from "express";

const router = Router();

router.use("/account", (await import("./account.js")).default);
router.use("/browse", (await import("./browse.js")).default);
router.use("/watch", (await import("./watch.js")).default);

const page = "1";

var pageMovie = page;
var pageTV = page;
var pageAnime = page;

var today = new Date();
var dd = String(today.getDate()).padStart(2, "0");
var mm = String(today.getMonth() + 1).padStart(2, "0");
var yyyy = today.getFullYear();

const moviesReq = await fetch("https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=true&language=en-US&sort_by=popularity.desc&api_key=" + conf.key + "&page=" + pageMovie);
const moviesResp = await moviesReq.json();

const tvReq = await fetch("https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&sort_by=popularity.desc&vote_average.gte=8&api_key=" + conf.key + "&page=" + pageTV);
const tvResp = await tvReq.json();

const anReq = await fetch("https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&with_genres=16&sort_by=popularity.desc&vote_average.gte=8&first_air_date_year=" + yyyy + "&api_key=" + conf.key + "&page=" + pageAnime);
const anResp = await anReq.json();

var moviesText = "";
moviesResp.results.forEach((item) => {
	moviesText +=
		`
			<div class="m-post" data-id="${item.id}" data-type="m">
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

var tvText = "";
tvResp.results.forEach((item) => {
	tvText +=
		`
			<div class="m-post" data-id="${item.id}" data-type="t">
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

var animeText = "";
anResp.results.forEach((item) => {
	animeText +=
		`
			<div class="m-post" data-id="${item.id}" data-type="t">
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

const heroElem = moviesResp.results[Math.floor(moviesResp.results.length * Math.random())];

router.get("/", (req, res) => res.send(`
<!DOCTYPE html>
<html>
	<head>
		<title>${conf.site_name} / Home</title>
		${conf.head_code}
	</head>
	<body>
		<div id="head"><h1>${conf.site_name}</h1> <input type="text" placeholder="Look up your favourite movie..."> <i class="fas fa-search"></i></div>
		${conf.nav_code.replace("<span>Home", "<span class=\"active\">Home")}

		<div id="main">
			<div id="hero" data-id="${heroElem.id}" data-type="m">
				<div style="background-image:url('https://image.tmdb.org/t/p/w1280${heroElem.backdrop_path}');"></div>
				<div></div>
				<div></div>
				<div></div>
				<div></div>
				<h2>${heroElem.title}</h2>
				<p>${heroElem.overview}</p>
				<button> <i class="fas fa-play"></i>&nbsp;&nbsp;Play</button>
				<button> <i class="fas fa-chevron-right"></i> More Info</button>
			</div>

			<h2>The Latest Movies</h2>
			<div class="m-grid">${moviesText}</div>
			<h2>Your Next Binge Watch</h2>
			<div class="m-grid">${tvText}</div>
			<h2>Greatest Anime</h2>
			<div class="m-grid">${animeText}</div>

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
`));

export default router;