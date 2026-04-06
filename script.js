let posts = JSON.parse(localStorage.getItem("posts")) || [];
let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function save() {
    localStorage.setItem("posts", JSON.stringify(posts));
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

// 🧠 Reading time
function readingTime(text) {
    return Math.ceil(text.split(" ").length / 200);
}

// 🧠 Summary
function summary(text) {
    return text.split(" ").slice(0, 15).join(" ") + "...";
}

// ➕ Add Post
function addPost() {
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if (!title || !content) {
        alert("Fill all fields");
        return;
    }

    const post = {
        id: Date.now(),
        user: localStorage.getItem("currentUser"),
        title,
        content,
        likes: 0,
        comments: [],
        time: readingTime(content),
        summary: summary(content)
    };

    posts.unshift(post);
    save();
    displayPosts();
    updateStats();
}

// ❤️ Like
function likePost(id) {
    let post = posts.find(p => p.id === id);
    post.likes++;
    save();
    displayPosts();
    updateStats();
}

// ⭐ Bookmark
function bookmarkPost(id) {
    if (!bookmarks.includes(id)) bookmarks.push(id);
    save();
    alert("Bookmarked!");
    updateStats();
}

// 💬 Comment
function addComment(id) {
    const input = document.getElementById(`c-${id}`);
    let post = posts.find(p => p.id === id);

    if (input.value.trim() === "") return;

    post.comments.push(input.value);
    save();
    displayPosts();
}

// 🔍 Search
function searchPosts() {
    let value = document.getElementById("search").value.toLowerCase();

    document.querySelectorAll(".post").forEach(p => {
        p.style.display = p.innerText.toLowerCase().includes(value)
            ? "block"
            : "none";
    });
}

// 🌙 Dark mode
function toggleDark() {
    document.body.classList.toggle("dark");
}

// 📊 Stats
function updateStats() {
    const totalPosts = posts.length;
    const totalLikes = posts.reduce((a, b) => a + b.likes, 0);

    document.getElementById("stats").innerHTML = `
        <p>Total Posts: ${totalPosts}</p>
        <p>Total Likes: ${totalLikes}</p>
        <p>Bookmarks: ${bookmarks.length}</p>
    `;
}

// 📺 Display
function displayPosts() {
    const container = document.getElementById("posts");
    container.innerHTML = "";

    posts.forEach(p => {
        const div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
            <h3>${p.title}</h3>
            <small>👤 ${p.user}</small><br>
            <small>${p.summary}</small><br>
            <small>⏱ ${p.time} min read</small>

            <p>${p.content}</p>

            ❤️ ${p.likes}
            <button onclick="likePost(${p.id})">Like</button>
            <button onclick="bookmarkPost(${p.id})">⭐</button>

            <h4>Comments</h4>
            ${p.comments.map(c => `<p>- ${c}</p>`).join("")}

            <input id="c-${p.id}" placeholder="Add comment">
            <button onclick="addComment(${p.id})">Send</button>
        `;

        container.appendChild(div);
    });
}

updateStats();
displayPosts();