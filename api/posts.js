import conf from "../conf.json" with { type: "json" };
import express from "express";
import { Router } from "express";
import { createHash } from "node:crypto";
import db, { posts_db } from "./db.js";

const router = Router();
router.use(express.json());

router.post("/add_comment", async (req, res) => {
	const { email, password, text, id } = req.body;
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

			if (hashedPassword != actualPassword || !text || !id) {
				res.send({
					success: false,
					msg: "Incorrect email or password."
				});
				return;
			}

			const pid = Date.now();
			const cdata = text.slice(0, 150);

			await posts_db.set(["post", pid], {
				"author": user.value.username,
				"data": cdata,
				"cmsc": id
			});

			const comment_section = await posts_db.get(["comment_section", id]);
			const new_cmsc = comment_section.value || [];

			new_cmsc.push({
				"pid": pid,
				"author": user.value.username,
				"data": cdata
			});

			await posts_db.set(["comment_section", id], new_cmsc);

			res.send({
				success: true,
				msg: cdata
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

router.get("/comments", async (req, res) => {
	try {

		if (!req.query.id) res.send({ success: false, msg: "Missing parameter." });
		if (!req.query.id.startsWith("t") && !req.query.id.startsWith("m")) res.send({ success: false, msg: "Missing parameter." });

		res.send({
			success: true,
			msg: (await posts_db.get(["comment_section", req.query.id])).value || []
		});

	}
	catch (err) {
		res.send({
			success: false,
			msg: "An unexpected error occured, try again later."
		});
	}
});


export default router;