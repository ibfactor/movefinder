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
}
else {
	document.getElementById("not_logged_in").style.display = "block";
}

async function fetchComments() {
	const f1 = await fetch("/api/posts/comments?id=" + cID);
	const f2 = await f1.json();

	if (!f2.success) document.getElementById("comments_box").innerHTML = "Failed to load comments.";

	document.getElementById("comment_heading").innerText = `Comments (${f2.msg.length})`;

	if (f2.msg.length == 0) document.getElementById("is_first").style.display = "block";
}

fetchComments();