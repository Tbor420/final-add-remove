function addUser() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let list = document.getElementById("userList");

    if (name === "" || email === "") {
        alert("Please enter both name and email.");
        return;
    }

    let userDiv = document.createElement("div");
    userDiv.className = "user-card";
    userDiv.innerHTML = `
        <strong>${name}</strong><br>
        ${email}<br>
        <button class="remove-btn" onclick="this.parentElement.remove()">Remove</button>
    `;

    list.appendChild(userDiv);

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    let btn = document.querySelector(".toggle-btn");

    if (document.body.classList.contains("dark-mode")) {
        btn.textContent = "Light Mode";
    } else {
        btn.textContent = "Dark Mode";
    }
}
