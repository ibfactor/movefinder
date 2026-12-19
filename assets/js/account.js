const email = localStorage.getItem("mf-username");
const password = localStorage.getItem("mf-password");

async function getAccountDetails() {
	const f1 = await fetch("/api/get_userdata", {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			email: email,
			password: password
		})
	});
	const f2 = await f1.json();

	if (!f2.success) {
		location.replace("/");
	}
	else {
		localStorage.setItem("mf-user", f2.msg.username);
	}

	document.getElementById("login").innerHTML = `<img src="https://api.dicebear.com/11.x/lorelei/svg?seed=${f2.msg.username}&tags=mood:positive&hairColor=7a3b2e"> <span class="active"></span>`;
	document.getElementById("login").children[1].innerText = f2.msg.username;
	document.getElementById("profile_picture").src = `https://api.dicebear.com/11.x/lorelei/svg?seed=${f2.msg.username}&tags=mood:positive&hairColor=7a3b2e`;
	document.getElementById("username_holder").innerText = "@" + f2.msg.username;

	if (typeof f2.msg.bio !== "undefined" && f2.msg.bio) {
		document.getElementById("about_me").value = f2.msg.bio;
	}
}

getAccountDetails();

setInterval(() => {
	document.getElementById("word_count").innerText = document.getElementById("about_me").value.length;
}, 100);

document.getElementById("login").addEventListener("click", () => {
	location.href = "/account";
});

document.getElementById("saveBio").addEventListener("click", async () => {
	document.getElementById("saveBio").setAttribute("disabled", "disabled");
	document.getElementById("saveBio").innerHTML = `<i class="fas fa-floppy-disk"></i> Saving...`;
	const val = document.getElementById("about_me").value;

	const f1 = await fetch("/api/account/update_bio", {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			email: email,
			password: password,
			bio: val.slice(0, 150)
		})
	});
	const f2 = await f1.json();
	document.getElementById("saveBio").removeAttribute("disabled");

	if (!f2.success) {
		document.getElementById("saveBio").innerHTML = `<i class="fas fa-floppy-disk"></i> Errored, click to try again.`;
	}
	else {
		document.getElementById("about_me").value = f2.msg;
		document.getElementById("saveBio").innerHTML = `<i class="fas fa-floppy-disk"></i> Save`;
		document.activeElement.blur();
	}
});

document.getElementById("revert").addEventListener("click", () => {
	getAccountDetails();
});
