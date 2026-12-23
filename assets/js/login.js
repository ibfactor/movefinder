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
	return password.length >= 3;
};

var emailTimeout = setTimeout(() => {
	console.log("Email validation initatied.");
}, 300);
document.getElementById("email").addEventListener("keyup", () => {
	clearTimeout(emailTimeout);

	const pass = validateEmail(document.getElementById("email").value);
	emailTimeout = setTimeout(() => {
		if (pass) {
			document.getElementById("email").parentElement.classList.add("pass");
			document.getElementById("email").parentElement.classList.remove("fail");
		}
		else {
			document.getElementById("email").parentElement.classList.remove("pass");
			document.getElementById("email").parentElement.classList.add("fail");
		}
	}, 1000);
});

function startUsernameValidation() {

	var usernameTimeout = setTimeout(() => {
		console.log("Username validation initatied.");
	}, 300);
	document.getElementById("username").addEventListener("keyup", () => {
		clearTimeout(usernameTimeout);

		const pass = validateUsername(document.getElementById("username").value);
		usernameTimeout = setTimeout(() => {
			if (pass) {
				document.getElementById("username").parentElement.classList.add("pass");
				document.getElementById("username").parentElement.classList.remove("fail");
			}
			else {
				document.getElementById("username").parentElement.classList.remove("pass");
				document.getElementById("username").parentElement.classList.add("fail");
			}
		}, 1000);
	});

}

function startPasswordValidation() {

	var passwordTimeout = setTimeout(() => {
		console.log("Password validation initatied.");
	}, 300);
	document.getElementById("password").addEventListener("keyup", () => {
		clearTimeout(passwordTimeout);

		const pass = validatePassword(document.getElementById("password").value);
		passwordTimeout = setTimeout(() => {
			if (pass) {
				document.getElementById("password").parentElement.classList.add("pass");
				document.getElementById("password").parentElement.classList.remove("fail");
			}
			else {
				document.getElementById("password").parentElement.classList.remove("pass");
				document.getElementById("password").parentElement.classList.add("fail");
			}
		}, 1000);
	});

}

document.getElementById("login_close").addEventListener("click", () => {
	document.getElementById("login_modal").style.opacity = 0;
	setTimeout(() => {
		document.getElementById("login_modal").style.display = "none";
	}, 200);
});

if (localStorage.getItem("mf-user")) {
	const username_var = localStorage.getItem("mf-user");

	document.getElementById("login").innerHTML = `<img src="https://api.dicebear.com/11.x/lorelei/svg?seed=${username_var}&tags=mood:positive&hairColor=7a3b2e"> <span></span>`;
	document.getElementById("login").children[1].innerText = username_var;

	document.getElementById("login").addEventListener("click", () => {
		location.href = "/account";
	});
}
else {
	document.getElementById("login").addEventListener("click", () => {
		document.getElementById("login_modal").style.display = "block";
		setTimeout(() => {
			document.getElementById("login_modal").style.opacity = "1";
		}, 200);
	});
}

document.getElementById("continueMail").addEventListener("click", async () => {
	if (document.getElementById("continueMail").innerHTML.includes("Sign up")) {
		document.getElementById("continueMail").setAttribute("disabled", "disabled");
		if (document.getElementById("email").parentElement.classList.contains("pass") && document.getElementById("password").parentElement.classList.contains("pass") && document.getElementById("username").parentElement.classList.contains("pass")) {
			const f1 = await fetch("/api/sign_up", {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					email: document.getElementById("email").value,
					username: document.getElementById("username").value,
					password: document.getElementById("password").value
				})
			});
			const f2 = await f1.json();

			if (!f2.success) {
				document.getElementById("login_status").querySelector(".warn span").innerText = f2.msg;
				document.getElementById("login_status").classList.add("failure");
				document.getElementById("login_status").classList.remove("successful");
			}
			else {
				document.getElementById("login_status").querySelector(".success span").innerText = f2.msg;
				document.getElementById("login_status").classList.add("successful");
				document.getElementById("login_status").classList.remove("failure");
			}
			document.getElementById("continueMail").removeAttribute("disabled");
		}
	}
	else if (document.getElementById("continueMail").innerHTML.includes("Log in")) {
		document.getElementById("continueMail").setAttribute("disabled", "disabled");
		if (document.getElementById("email").parentElement.classList.contains("pass") && document.getElementById("password").parentElement.classList.contains("pass")) {
			const f1 = await fetch("/api/log_in", {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					email: document.getElementById("email").value,
					password: document.getElementById("password").value
				})
			});
			const f2 = await f1.json();

			if (!f2.success) {
				document.getElementById("login_status").querySelector(".warn span").innerText = f2.msg;
				document.getElementById("login_status").classList.add("failure");
				document.getElementById("login_status").classList.remove("successful");
			}
			else {
				document.getElementById("login_status").querySelector(".success span").innerText = f2.msg;
				document.getElementById("login_status").classList.add("successful");
				document.getElementById("login_status").classList.remove("failure");

				localStorage.setItem("mf-username", document.getElementById("email").value);
				localStorage.setItem("mf-password", document.getElementById("password").value);
				setTimeout(() => {
					location.href = "/account";
				}, 2000);
			}
			document.getElementById("continueMail").removeAttribute("disabled");
		}

	}

	else if (document.getElementById("email").parentElement.classList.contains("pass")) {
		document.getElementById("continueMail").setAttribute("disabled", "disabled");
		
		const f1 = await fetch("/api/email_validation?email=" + encodeURIComponent(document.getElementById("email").value));
		const f2 = await f1.json();

		document.getElementById("continueMail").removeAttribute("disabled");

		if (!f2.success) return;

		if (f2.status) {
			document.querySelector("#login_modal > h2").innerText = "Welcome back!";
			document.getElementById("continueMail").innerHTML = `Log in <i class="fas fa-chevron-right"></i>`;

			const passElem = document.createElement("div");
			passElem.classList.add("input-group");
			passElem.innerHTML = `<label for="password">Password</label>
				<input type="password" id="password" placeholder=" ">
				<span class="pass"><i class="fas fa-check"></i></span>
				<span class="fail"><i class="fas fa-times"></i></span>`;
			document.getElementById("email").parentElement.after(passElem);
			document.getElementById("email").setAttribute("readonly", "readonly");
			startPasswordValidation();
		}
		else {
			document.querySelector("#login_modal > h2").innerText = "Create a new account";
			document.getElementById("continueMail").innerHTML = `Sign up <i class="fas fa-chevron-right"></i>`;
			const passElem = document.createElement("div");
			passElem.classList.add("input-group");
			passElem.innerHTML = `<label for="password">Password</label>
				<input type="password" id="password" placeholder=" ">
				<span class="pass"><i class="fas fa-check"></i></span>
				<span class="fail"><i class="fas fa-times"></i></span>`;
			const userElem = document.createElement("div");
			userElem.classList.add("input-group");
			userElem.innerHTML = `<label for="username">Username (public)</label>
				<input type="text" id="username" placeholder=" ">
				<span class="pass"><i class="fas fa-check"></i></span>
				<span class="fail"><i class="fas fa-times"></i></span>`;
			document.getElementById("email").parentElement.after(passElem);
			document.getElementById("email").parentElement.before(userElem);
			document.getElementById("email").setAttribute("readonly", "readonly");
			startUsernameValidation();
			startPasswordValidation();
		}
	}
});
