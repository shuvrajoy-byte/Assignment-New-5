document.getElementById("btn-login").addEventListener("click", doLogin);
document.addEventListener("keydown", function(e) { if (e.key === "Enter") doLogin(); });

function doLogin() {
    const username = document.getElementById("login-nunmber").value.trim();
    const password = document.getElementById("input-password").value.trim();
    const errorBox = document.getElementById("error-box");

    if (username === "admin" && password === "admin123") {
        errorBox.style.display = "none";
        sessionStorage.setItem("isLoggedIn", "true");
        window.location.assign("index.html");
    } else {
        errorBox.style.display = "block";
    }
}