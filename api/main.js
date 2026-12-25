import conf from "../conf.json" with { type: "json" };
import express from "express";
import { Router } from "express";
import { createHash } from "node:crypto";
import db from "./db.js";

const router = Router();
router.use(express.json());

router.use("/account", (await import("./account.js")).default);
router.use("/info", (await import("./info.js")).default);
router.use("/posts", (await import("./posts.js")).default);

const validateEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
};

const validateUsername = (username) => {
  return String(username)
    .match(/^[a-zA-Z0-9_]{3,20}$/);
};

const validatePassword = (password) => {
	return typeof password == "string" && password.length >= 3;
};

router.get("/email_validation", async (req, res) => {
	try {
		const user = await db.get(["emails", req.query.email.toLowerCase().trim()]);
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

router.post("/sign_up", async (req, res) => {
	const { username, email, password } = req.body;
	try {
		const user = await db.get(["emails", email.toLowerCase().trim()]);
		const usernameExists = await db.get(["usernames", username.toLowerCase().trim()]);
		if (user.value) {
			res.send({
				success: false,
				msg: "An account with this email already exists. Log in instead?"
			});
		}
		else if (usernameExists.value) {
			res.send({
				success: false,
				msg: "This username is already taken."
			});
		}
		else {
			if (!validateUsername(username)) {
				res.send({
					success: false,
					msg: "Your username is invalid."
				});
				return;
			}
			else if (!validateEmail(email)) {
				res.send({
					success: false,
					msg: "Your email is invalid."
				});
				return;
			}
			else if (!validatePassword(password)) {
				res.send({
					success: false,
					msg: "Your password is invalid."
				});
				return;
			}

			const hashedPassword = createHash("sha256").update(password).digest("hex");

			await db.set(["emails", email.toLowerCase().trim()], {
			  username: username.toLowerCase().trim(),
			  password: hashedPassword,
			  profile_banner: "",
			  profile_picture: "",
			  watch_history_movie: [],
			  watch_history_tv: [],
			  watch_list: []
			});

			await db.set(["usernames", username.toLowerCase().trim()], {
			  email: email.toLowerCase().trim()
			});

			res.send({
				success: true,
				msg: "Account created successfully. Please log in."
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


router.post("/log_in", async (req, res) => {
	const { email, password } = req.body;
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

			res.send({
				success: true,
				msg: "Logged in successfully. Redirecting..."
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

router.post("/get_userdata", async (req, res) => {
	const { email, password } = req.body;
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

			res.send({
				success: true,
				msg: user.value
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