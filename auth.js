let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = localStorage.getItem("currentUser");

// Auto login
if (currentUser) {
    showApp();
}

function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
}

// REGISTER
function register() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Fill all fields");
        return;
    }

    const exists = users.find(u => u.username === username);
    if (exists) {
        alert("User already exists");
        return;
    }

    users.push({ username, password });
    saveUsers();
    alert("Registered successfully!");
}

// LOGIN
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        alert("Invalid credentials");
        return;
    }

    localStorage.setItem("currentUser", username);
    showApp();
}

// LOGOUT
function logout() {
    localStorage.removeItem("currentUser");
    location.reload();
}

// SHOW APP
function showApp() {
    document.getElementById("auth").style.display = "none";
    document.getElementById("app").style.display = "block";
}