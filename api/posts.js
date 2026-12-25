import conf from "../conf.json" with { type: "json" };
import express from "express";
import { Router } from "express";
import { createHash } from "node:crypto";
import db from "./db.js";

const router = Router();
router.use(express.json());


router.get("/comments", async (req, res) => {
	try {

		if (!req.query.id) res.send({ success: false, msg: "Missing parameter." });
		if (!req.query.id.startsWith("t") && !req.query.id.startsWith("m")) res.send({ success: false, msg: "Missing parameter." });

		res.send({
			success: true,
			msg: []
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