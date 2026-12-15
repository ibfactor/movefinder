import conf from "../conf.json" with { type: "json" };
import { Router } from "express";
import { Valkeyrie } from "valkeyrie";

const db = await Valkeyrie.open("./users.db");

const router = Router();

const page = "1";

router.get("/email_validation", async (req, res) => {
	try {
		const user = await db.get(["emails", req.query.email]);
		if (user.value) {
			res.send({
				success: true,
				status: true
			});
		}
		else {
			res.send({
				success: true,
				status: false
			});
		}
	}
	catch (err) {
		res.send({
			success: false
		});
	}
});

export default router;