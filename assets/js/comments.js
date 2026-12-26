document.getElementById("clickToLogin").addEventListener("click", () => {
	document.getElementById("login").click();
});

const cID = document.getElementById("comments_box").getAttribute("data-id");

if (localStorage.getItem("mf-username") && localStorage.getItem("mf-password")) {
	document.getElementById("comment").style.display = "block";
	document.getElementById("comment").children[0].src = "https://api.dicebear.com/11.x/lorelei/svg?seed=" + localStorage.getItem("mf-user") + "&tags=mood:positive&hairColor=7a3b2e";

	setInterval(() => {
		document.getElementById("word_count").innerText = document.querySelector("#comment > textarea").value.length;
	}, 100);

	document.querySelector("#comment button").addEventListener("click", async () => {
		document.querySelector("#comment button").setAttribute("disabled", "disabled");
		
		const f1 = await fetch("/api/posts/add_comment", {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				email: localStorage.getItem("mf-username"),
				password: localStorage.getItem("mf-password"),
				text: document.querySelector("#comment textarea").value.slice(0, 150),
				id: cID
			})
		});
		const f2 = await f1.json();

		document.querySelector("#comment button").removeAttribute("disabled");

		if (f2.success) {
			document.querySelector("#comment textarea").value = "";
			fetchComments();
		}
	});
}
else {
	document.getElementById("not_logged_in").style.display = "block";
}

function timeAgo(timestamp) {
  const date = new Date(timestamp);
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 10) return "a moment ago";

  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
    { label: "second", seconds: 1 }
  ];

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return rtf.format(-count, interval.label);
    }
  }
  
  return "a moment ago";
}

async function fetchComments() {
	const f1 = await fetch("/api/posts/comments?id=" + cID);
	const f2 = await f1.json();

	if (!f2.success) document.getElementById("comments_box").innerHTML = "Failed to load comments.";

	document.getElementById("comment_heading").innerText = `Comments (${f2.msg.length})`;

	if (f2.msg.length == 0) document.getElementById("is_first").style.display = "block";

	document.getElementById("comments").style.display = "block";
	document.getElementById("comments").innerHTML = "";

	f2.msg.reverse();

	f2.msg.forEach((item) => {
		document.getElementById("comments").innerHTML +=
			`<div>
				<img src="https://api.dicebear.com/11.x/lorelei/svg?seed=${item.author}&tags=mood:positive&hairColor=7a3b2e">
				<p>@${item.author} <span>${timeAgo(item.pid)}</span></p>
				<p>${item.data}</p>
			</div>`
		;
	});
}

fetchComments();