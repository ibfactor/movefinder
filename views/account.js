import conf from "../conf.json" with { type: "json" };
import { Router } from "express";

const router = Router();

router.get("/", (req, res) => res.send(`
<!DOCTYPE html>
<html>
	<head>
		<title>${conf.site_name} / Home</title>
		${conf.head_code}
	</head>
	<body>
		<div id="head"><h1>${conf.site_name}</h1> <input type="text" placeholder="Look up your favourite movie..."> <i class="fas fa-search"></i></div>
		${conf.nav_code.replace("<span>Log in", "<span class=\"active\">Log in")}

		<div id="main">
			<div id="hero" class="profile_poster">
				<div style="background-image:url(https://image.tmdb.org/t/p/w1280/4NxnrRmI7goXMsRASwSegf50MC8.jpg);"></div>
				<div></div>
				<div></div>
				<div></div>
				<div></div>
				<p><img id="profile_picture"></p>
			</div>

			<h2 class="welcomer"><span id="username_holder"></span></h2>
			<p class="welcomer">Welcome back to your profile! This is your own little place on the cloud where we track and store your favourite movies and TV shows.</p>
			<p class="welcomer">You can come back to this place at any time.</p>
			<br>
			<h4 class="welcomer">About Me</h4>
			<textarea maxlength="150" id="about_me" class="welcomer" placeholder="Click to start writing! (you can write multiple lines)"></textarea>
			<div class="textarea_options welcomer"> <button id="saveBio"><i class="fas fa-floppy-disk"></i> Save</button> <button id="revert"><i class="fas fa-arrow-rotate-left"></i> Revert</button> <span><span id="word_count">0</span>/150 words</span></div>
			<br><br>
			<p class="welcomer">You like to watch... <span id="preferences_txt"></span></p>

			<h4 class="welcomer">My List</h4>
			<div class="welcomer bookmark-container" id="movie_bookmarks"></div>
			<div class="welcomer bookmark-container" id="tv_bookmarks"></div>
			<br>
			<h4 class="welcomer">Continue Watching</h4>
			<div class="welcomer bookmark-container" id="movie_watch_history"></div>
			<div class="welcomer bookmark-container" id="tv_watch_history"></div>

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

			<div id="preferences">
				<i class="fas fa-thumbs-up"></i>
				<p>Your preferences have been updated! (can be modified in your profile)</p>
			</div>

			<div id="confirm_modal">
				<h2>Are you sure you want to remove "<span></span>"</h2>
				<p>This action is permanent and cannot be undone.</p>
				<button class="input" id="cancelDeletion">Cancel</button>
				<button class="input" id="confirmDeletion">Confirm</button>
			</div>

		</div>

		<script src="/assets/js/nav.js"></script>
		<script src="/assets/js/account.js"></script>
		<script src="/assets/js/poster_expand.js"></script>
		<script src="/assets/js/render.js"></script>
		<script src="/assets/js/search.js"></script>
	</body>
</html>
`));

export default router;