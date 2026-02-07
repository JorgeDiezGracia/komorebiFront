const API_URL = "http://localhost:8081/schools";

window.addEventListener("load", router);
window.addEventListener("hashchange", router);

function router() {
    const hash = window.location.hash;

    if (!hash || hash === "#/schools") {
        cargarListado();
    } else if (hash.startsWith("#/schools/")) {
        const id = hash.split("/")[2];
        cargarDetalle(id);
    }
}

/* ------------------ FUNCIÓN PARA FORMATEAR FECHAS ------------------ */
function formatDateDMY(dateString) {
    if (!dateString) return ""; // por si es null o undefined

    const months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    const parts = dateString.split("-"); // ["2020", "05", "05"]
    const year = parts[0];
    const monthIndex = parseInt(parts[1], 10) - 1; // 0-based
    const day = parts[2];

    return `${day} ${months[monthIndex]} ${year}`; // "05 May 2020"
}

/* ------------------ LISTADO DE SCHOOLS ------------------ */
function cargarListado() {
    const app = document.getElementById("app");
    const feedback = document.getElementById("feedback");

    feedback.innerText = "Loading schools...";
    app.innerHTML = "";

    fetch(API_URL)
        .then(r => {
            if (!r.ok) throw new Error("Error loading schools list");
            return r.json();
        })
        .then(schools => {
            feedback.innerText = "";

            if (!schools || schools.length === 0) {
                app.innerHTML = "<p>There are no schools available.</p>";
                return;
            }

            schools.forEach(school => {
                const card = document.createElement("div");
                card.className = "card";
                card.innerHTML = `
                    <p><strong>${school.name}</strong></p>
                    <p>${school.city}</p>
                    <a href="#/schools/${school.id}">Detail view</a>
                `;
                app.appendChild(card);
            });
        })
        .catch(error => {
            feedback.innerText = error.message;
        });
}

/* ------------------ DETALLE DE SCHOOL ------------------ */
function cargarDetalle(id) {
    const app = document.getElementById("app");
    const feedback = document.getElementById("feedback");

    feedback.innerText = "Loading school details...";
    app.innerHTML = "";

    fetch(`${API_URL}/${id}`)
        .then(r => {
            if (!r.ok) throw new Error("School not found");
            return r.json();
        })
        .then(school => {
            feedback.innerText = "";

            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <h2>${school.name}</h2>
                <p><strong>ID:</strong> ${school.id}</p>
                <p><strong>City:</strong> ${school.city}</p>
                <p><strong>Students:</strong> ${school.students}</p>
                <p><strong>Public School:</strong> ${school.publicSchool ? "Yes" : "No"}</p>
                <p><strong>Register Date:</strong> ${formatDateDMY(school.registerDate)}</p>
                <button onclick="window.location.hash='#/schools'">
                    Return to list
                </button>
            `;
            app.appendChild(card);
        })
        .catch(error => {
            feedback.innerText = error.message;
        });
}
