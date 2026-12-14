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
		<div id="nav">
			<button> <i class="fas fa-home"></i> <span>Home</span></button>
			<button> <i class="fas fa-film"></i> <span>Movies</span></button>
			<button> <i class="fas fa-tv"></i> <span>TV Shows</span></button>
			<button> <i class="fas fa-torii-gate"></i> <span>Anime</span></button>

			<button id="login"> <i class="fas fa-arrow-right-to-bracket"></i> <span>Log in</span></button>
		</div>
	</body>
</html>
`));

export default router;