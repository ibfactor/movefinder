import conf from "../conf.json" with { type: "json" };
import express from "express";
import { Router } from "express";
import { createHash } from "node:crypto";
import db from "./db.js";

const router = Router();
router.use(express.json());

router.post("/update_bio", async (req, res) => {
	const { email, password, bio } = req.body;
	try {
		const user = await db.get(["emails", email.toLowerCase().trim()]);
		if (!user.value) {
			res.send({
				success: false,
				msg: "Incorrect email or password."
			});
		}
		else {
			const hashedPassword = createHash("sha256").update(password).digest("hex");
			const actualPassword = user.value.password;

			if (hashedPassword != actualPassword) {
				res.send({
					success: false,
					msg: "Incorrect email or password."
				});
				return;
			}

			const new_val = user.value;

			/*{
			  username: "",
			  password: "",
			  profile_banner: "",
			  profile_picture: "",
			  watch_history_movie: [],
			  watch_history_tv: [],
			  watch_list: []
			}*/

			new_val["bio"] = bio.slice(0, 150);

			await db.set(["emails", email.toLowerCase().trim()], new_val);

			res.send({
				success: true,
				msg: bio.slice(0, 150)
			});
		}
	}
	catch (err) {
		res.send({
			success: false,
			msg: "An unexpected error occured, try again later."
		});
	}
});

export default router;