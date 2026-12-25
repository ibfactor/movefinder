import conf from "../conf.json" with { type: "json" };
import express from "express";
import { Router } from "express";
import { createHash } from "node:crypto";
import db from "./db.js";

const router = Router();
router.use(express.json());


async function checkBookmark(email, id) {
	const user = await db.get(["emails", email.toLowerCase().trim()]);
	if (!user.value || !user.value["bookmarks"]) {
		return false;
	}
	else if (user.value.bookmarks.includes(id)) {
		return true;
	}
	else {
		return false;
	}
}

async function checkBookmarkTV(email, id) {
	const user = await db.get(["emails", email.toLowerCase().trim()]);
	if (!user.value || !user.value["bookmarks_tv"]) {
		return false;
	}
	else if (user.value.bookmarks_tv.includes(id)) {
		return true;
	}
	else {
		return false;
	}
}


router.get("/movie_data", async (req, res) => {
	try {

		const f1 = await fetch("https://api.themoviedb.org/3/movie/" + req.query.id + "?append_to_response=images,videos,similar&api_key=" + conf.key);
		const f2 = await f1.json();

		if (f2.belongs_to_collection) {
			var f3 = await fetch("https://api.themoviedb.org/3/collection/" + f2.belongs_to_collection.id + "?append_to_response=images,videos&api_key=" + conf.key);
			var f4 = await f3.json();
			f2.collection_data = f4.parts;
		}

		f2.bookmarked = false;
		if (req.query.email && (await checkBookmark(req.query.email, req.query.id))) {
			f2.bookmarked = true;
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

		const f1 = await fetch("https://api.themoviedb.org/3/tv/" + req.query.id + "?append_to_response=images,videos,similar&api_key=" + conf.key);
		const f2 = await f1.json();

		if (f2.belongs_to_collection) {
			var f3 = await fetch("https://api.themoviedb.org/3/collection/" + f2.belongs_to_collection.id + "?append_to_response=images,videos&api_key=" + conf.key);
			var f4 = await f3.json();
			f2.collection_data = f4.parts;
		}

		f2.bookmarked = false;
		if (req.query.email && await checkBookmarkTV(req.query.email, req.query.id)) {
			f2.bookmarked = true;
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


router.get("/search", async (req, res) => {
	try {

		const f1 = await fetch("https://api.themoviedb.org/3/search/multi?language=en-US&api_key=" + conf.key + "&include_adult=false&query=" + req.query.q);
 		const f2 = await f1.json();

 		const final = [];
 		for (var i = 0; i < f2.results.length; i++) {
 			if (!f2.results[i].adult && !f2.results[i].softcore) {
 				final.push(f2.results[i]);
 			}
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


router.get("/movie_data_bulk", async (req, res) => {
	try {

		if (!req.query.id) return;

		const ids = req.query.id.split(",");

		const finalResp = [];
		for (var i = 0; i < ids.length; i++) {
			const f1 = await fetch("https://api.themoviedb.org/3/movie/" + ids[i] + "?api_key=" + conf.key);
			const f2 = await f1.json();

			finalResp.push(f2);
		}

		res.send({
			success: true,
			msg: finalResp
		});

	}
	catch (err) {
		res.send({
			success: false,
			msg: "An unexpected error occured, try again later."
		});
	}
});


router.get("/tv_data_bulk", async (req, res) => {
	try {

		if (!req.query.id) return;

		const ids = req.query.id.split(",");

		const finalResp = [];
		for (var i = 0; i < ids.length; i++) {
			const f1 = await fetch("https://api.themoviedb.org/3/tv/" + ids[i] + "?api_key=" + conf.key);
			const f2 = await f1.json();

			finalResp.push(f2);
		}

		res.send({
			success: true,
			msg: finalResp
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