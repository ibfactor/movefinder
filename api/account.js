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

router.post("/toggle_bookmark", async (req, res) => {
	const { email, password, id } = req.body;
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

			let added = false;

			if (!new_val["bookmarks"]) {
				new_val["bookmarks"] = [];
			}

			if (!new_val["bookmarks"].includes(id)) {
				new_val["bookmarks"].push(id);
				added = true;
			}
			else {
				new_val["bookmarks"] = new_val["bookmarks"].filter(e => e != id);
			}

			await db.set(["emails", email.toLowerCase().trim()], new_val);

			res.send({
				success: true,
				msg: added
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

router.post("/toggle_bookmark_tv", async (req, res) => {
	const { email, password, id } = req.body;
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

			let added = false;

			if (!new_val["bookmarks_tv"]) {
				new_val["bookmarks_tv"] = [];
			}

			if (!new_val["bookmarks_tv"].includes(id)) {
				new_val["bookmarks_tv"].push(id);
				added = true;
			}
			else {
				new_val["bookmarks_tv"] = new_val["bookmarks_tv"].filter(e => e != id);
			}

			await db.set(["emails", email.toLowerCase().trim()], new_val);

			res.send({
				success: true,
				msg: added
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


router.post("/add_preference", async (req, res) => {
	const { email, password, id, type } = req.body;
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

			if (!new_val["preferences"]) {
				new_val["preferences"] = {
					"m": [],
					"t": [],
				};
			}

			if (type != "m" && type != "t") {
				res.send({
					success: false,
					msg: false
				});
			}

			if (!new_val["preferences"][type].includes(id)) {
				new_val["preferences"][type].push(id);
			}

			await db.set(["emails", email.toLowerCase().trim()], new_val);

			res.send({
				success: true,
				msg: true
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

router.post("/remove_preference", async (req, res) => {
	const { email, password, id } = req.body;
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

			if (!new_val["preferences"]) {
				new_val["preferences"] = {
					"m": [],
					"t": [],
				};
			}

			new_val["preferences"]["m"].forEach((item, index) => {
				new_val["preferences"]["m"][index] = item.replace(id + ",", "");
				if (!new_val["preferences"]["m"][index].endsWith(",")) {
					if (!new_val["preferences"]["m"][index].includes(",")) {
						new_val["preferences"]["m"][index] = item.replace(id, "");
					}
					else {
						new_val["preferences"]["m"][index] = item.replace("," + id, ",");
					}
				}
				if (new_val["preferences"]["m"][index] == ",") new_val["preferences"]["m"][index] = "";
			});

			new_val["preferences"]["t"].forEach((item, index) => {
				new_val["preferences"]["t"][index] = item.replace(id + ",", "");
				if (!new_val["preferences"]["t"][index].endsWith(",")) {
					if (!new_val["preferences"]["t"][index].includes(",")) {
						new_val["preferences"]["t"][index] = item.replace(id, "");
					}
					else {
						new_val["preferences"]["t"][index] = item.replace("," + id, ",");
					}
				}
				if (new_val["preferences"]["t"][index] == ",") new_val["preferences"]["t"][index] = "";
			});

			await db.set(["emails", email.toLowerCase().trim()], new_val);

			res.send({
				success: true,
				msg: true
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



router.post("/update_history_movie", async (req, res) => {
	const { email, password, id } = req.body;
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


			if (new_val["watch_history_movie"].includes(id)) {
				new_val["watch_history_movie"] = new_val["watch_history_movie"].filter(e => e != id);
			}

			new_val["watch_history_movie"].push(id);

			await db.set(["emails", email.toLowerCase().trim()], new_val);

			res.send({
				success: true,
				msg: true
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



router.post("/get_history_tv", async (req, res) => {
	const { email, password, id } = req.body;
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

			let found = false;
			user.value.watch_history_tv.forEach((item) => {
				if (found) return;
				if (!item.startsWith(`${id}~`)) return;

				found = true;
				res.send({
					success: true,
					msg: item
				});
			});

			if (!found) {
				res.send({
					success: true,
					msg: false
				});
			}
		}
	}
	catch (err) {
		res.send({
			success: false,
			msg: "An unexpected error occured, try again later."
		});
	}
});


router.post("/set_history_tv", async (req, res) => {
	const { email, password, id, se, ep } = req.body;
	try {
		const user = await db.get(["emails", email.toLowerCase().trim()]);
		if (!user.value || !id || !se || !ep) {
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


			new_val["watch_history_tv"] = new_val["watch_history_tv"].filter(e => !e.includes(id + "~"));

			new_val["watch_history_tv"].push([id, se, ep].join("~"));

			await db.set(["emails", email.toLowerCase().trim()], new_val);

			res.send({
				success: true,
				msg: true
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