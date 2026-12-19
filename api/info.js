import conf from "../conf.json" with { type: "json" };
import express from "express";
import { Router } from "express";
import { createHash } from "node:crypto";
import db from "./db.js";

const router = Router();
router.use(express.json());


router.get("/movie_data", async (req, res) => {
	try {

		const f1 = await fetch("https://api.themoviedb.org/3/movie/" + req.query.id + "?append_to_response=images,videos&api_key=" + conf.key);
		const f2 = await f1.json();

		if (f2.belongs_to_collection) {
			var f3 = await fetch("https://api.themoviedb.org/3/collection/" + f2.belongs_to_collection.id + "?append_to_response=images,videos&api_key=" + conf.key);
			var f4 = await f3.json();
			f2.collection_data = f4.parts;
		}

		res.send({
			success: true,
			msg: f2
		});

	}
	catch (err) {
		res.send({
			success: false,
			msg: "An unexpected error occured, try again later."
		});
	}
});

router.get("/tv_data", async (req, res) => {
	try {

		const f1 = await fetch("https://api.themoviedb.org/3/tv/" + req.query.id + "?append_to_response=images,videos&api_key=" + conf.key);
		const f2 = await f1.json();

		if (f2.belongs_to_collection) {
			var f3 = await fetch("https://api.themoviedb.org/3/collection/" + f2.belongs_to_collection.id + "?append_to_response=images,videos&api_key=" + conf.key);
			var f4 = await f3.json();
			f2.collection_data = f4.parts;
		}

		res.send({
			success: true,
			msg: f2
		});

	}
	catch (err) {
		console.error(err);
		res.send({
			success: false,
			msg: "An unexpected error occured, try again later."
		});
	}
});

export default router;