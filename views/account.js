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
		<div id="head"><h1>${conf.site_name}</h1> <input type="text" placeholder="Look up your favourite movie..."></div>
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
			<h4 class="welcomer">About me</h4>
			<textarea maxlength="150" id="about_me" class="welcomer" placeholder="Click to start writing! (you can write multiple lines)"></textarea>
			<div class="textarea_options welcomer"> <button id="saveBio"><i class="fas fa-floppy-disk"></i> Save</button> <button id="revert"><i class="fas fa-arrow-rotate-left"></i> Revert</button> <span><span id="word_count">0</span>/150 words</span></div>
		</div>

		<script src="/assets/js/nav.js"></script>
		<script src="/assets/js/account.js"></script>
	</body>
</html>
`));

export default router;