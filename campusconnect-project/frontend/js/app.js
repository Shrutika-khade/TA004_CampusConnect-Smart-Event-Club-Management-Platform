const BASE_URL = "http://localhost:8080/api";

/* ================= REGISTER ================= */
function register() {
    const user = {
        name: document.getElementById("regName").value,
        email: document.getElementById("regEmail").value,
        password: document.getElementById("regPassword").value,
        role: document.getElementById("regRole").value
    };

    fetch(`${BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
    })
    .then(res => res.json())
    .then(() => {
        alert("Registered Successfully!");
    })
    .catch(err => console.error(err));
}


/* ================= LOGIN ================= */
function login() {
    const user = {
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value
    };

    fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Invalid Credentials");
        }
        return res.json();
    })
    .then(data => {
        localStorage.setItem("userRole", data.role);
        alert("Login Success");
        window.location.href = "dashboard.html";
    })
    .catch(error => {
        alert(error.message);
    });
}


/* ================= CREATE EVENT ================= */
function createEvent() {

    const event = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        date: document.getElementById("date").value
    };

    fetch(`${BASE_URL}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(event)
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Event creation failed");
        }
        return res.json();
    })
    .then(() => {
        alert("Event Created Successfully!");
        loadEvents();
    })
    .catch(err => {
        console.error(err);
        alert("Error creating event");
    });
}


/* ================= LOAD EVENTS ================= */
function loadEvents() {
    fetch(`${BASE_URL}/events`)
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById("eventList");
        list.innerHTML = "";

        data.forEach(event => {
            const li = document.createElement("li");
            li.className = "list-group-item";
            li.innerText = event.title + " - " + event.date;
            list.appendChild(li);
        });
    })
    .catch(err => console.error(err));
}


/* ================= ROLE CHECK ================= */
document.addEventListener("DOMContentLoaded", function () {

    if (document.getElementById("eventList")) {
        loadEvents();
    }

    const role = localStorage.getItem("userRole");
    const createSection = document.getElementById("createEventSection");

    if (createSection && role !== "ADMIN") {
        createSection.style.display = "none";
    }
});