import conf from "../conf.json" with { type: "json" };
import { Router } from "express";

const router = Router();

router.get("/videos", async (req, res) => {
	const displayQuery = req.query.id.toLowerCase();

	if (!displayQuery.startsWith("m") && !displayQuery.startsWith("t")) res.send("");

	let navCode = conf.nav_code.replace("<span>Movies", "<span class=\"active\">Movies");
	let type = "movie";
	if (displayQuery.startsWith("t")) {
		navCode = conf.nav_code.replace("<span>TV Shows", "<span class=\"active\">TV Shows");
		type = "tv"
	}

	const f1 = await fetch("https://api.themoviedb.org/3/" + type + "/" + req.query.id.replace("m", "").replace("t", "") + "?append_to_response=videos&api_key=" + conf.key);
	const f2 = await f1.json();

	let videosText = "";
	f2.videos.results.forEach((video) => {
		if (video.site != "YouTube") return;

		videosText +=
			`<div class="playerVideos" onclick="document.getElementById('mainFrame').src='https://youtube.com/embed/${video.key}';">
				<div style="background-image:url(https://img.youtube.com/vi/${video.key}/hqdefault.jpg);"></div>
				<div> <i class="fas fa-play"></i> </div>
				<p>${video.name}</p>
			</div>`
		;
	});

	res.send(`
		<!DOCTYPE html>
		<html>
			<head>
				${conf.head_code}
			</head>
			<body class="bg-transparent">
				${videosText}

				<iframe id="mainFrame"></iframe>
				<button onclick="document.getElementById('mainFrame').removeAttribute('src');"><i class="fas fa-chevron-left"></i></button>
			</body>
		</html>
	`);
});

router.get("/", async (req, res) => {
	if (!req.query.id) res.redirect("/");
	const displayQuery = req.query.id.toLowerCase();

	if (!displayQuery.startsWith("m") && !displayQuery.startsWith("t")) res.redirect("/");

	let navCode = conf.nav_code.replace("<span>Movies", "<span class=\"active\">Movies");
	let type = "movie";
	if (displayQuery.startsWith("t")) {
		navCode = conf.nav_code.replace("<span>TV Shows", "<span class=\"active\">TV Shows");
		type = "tv"
	}

	const f1 = await fetch("https://api.themoviedb.org/3/" + type + "/" + req.query.id.replace("m", "").replace("t", "") + "?api_key=" + conf.key);
	const f2 = await f1.json();

	res.send(`
		<!DOCTYPE html>
		<html>
			<head>
				<title>${conf.site_name} / Watch ${f2.title || f2.name}</title>
				${conf.head_code}
			</head>
			<body>
				<div id="head"><h1>${conf.site_name}</h1> <input type="text" placeholder="Look up your favourite movie..."> <i class="fas fa-search"></i></div>
				${navCode}

				<div id="main">
					<div class="player">
						<div style="background-image:url(https://image.tmdb.org/t/p/w1280${f2.backdrop_path});"></div>
						<div></div>
						<div>
							<h3>${f2.title || f2.name}</h3>
							<button id="playButton"><i class="fas fa-play"></i></button>
						</div>
						<iframe id="playerMain" src="/watch/videos?id=${displayQuery}"></iframe>
					</div>

					<div id="episode_selector">
						<h3>Select Episode (to track)</h3>
						<select id="season"></select>
						<select id="episode"></select>
					</div>

					<h3 id="comment_heading">Comments</h3>
					<div id="comments_box" data-id="${displayQuery}">
						<p id="not_logged_in"><a href="#" id="clickToLogin">Log in</a> to join the conversation!</p>
						<div id="comment">
							<img>
							<textarea placeholder="Type something here..." maxlength="150"></textarea>
							<button><i class="fas fa-share"></i> Post</button>
							<span><span id="word_count">0</span>/150 words</span>
						</div>
						<p id="is_first">Be the first to comment on this video!</p>
						<div id="comments"></div>
					</div>
				</div>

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

				<script>const seasonsData = ${ JSON.stringify(f2.seasons) };</script>
				<script src="/assets/js/nav.js"></script>
				<script src="/assets/js/login.js"></script>
				<script src="/assets/js/poster_expand.js"></script>
				<script src="/assets/js/render.js"></script>
				<script src="/assets/js/search.js"></script>
				<script src="/assets/js/watch.js"></script>
				<script src="/assets/js/comments.js"></script>
			</body>
		</html>
	`);
});

export default router;