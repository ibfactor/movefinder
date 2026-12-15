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

document.getElementById("login").addEventListener("click", () => {
	document.getElementById("login_modal").style.display = "block";
	setTimeout(() => {
		document.getElementById("login_modal").style.opacity = "1";
	}, 200);
});

document.getElementById("continueMail").addEventListener("click", async () => {
	if (document.getElementById("email").parentElement.classList.contains("pass")) {
		document.getElementById("continueMail").setAttribute("disabled", "disabled");
		
		const f1 = await fetch("/api/email_validation?email=" + encodeURIComponent(document.getElementById("email").value));
		const f2 = await f1.json();

		if (!f2.success) {
			document.getElementById("continueMail").removeAttribute("disabled");
			return;
		}

		if (f2.status) {
			document.querySelector("#login_modal > h2").innerText = "Welcome back!";
			document.getElementById("continueMail").innerHTML = `Log in <i class="fas fa-chevron-right"></i>`;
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