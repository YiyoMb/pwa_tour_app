const tourList = document.getElementById("tourList");

async function loadTours() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
        const data = await res.json();

        localStorage.setItem("tours", JSON.stringify(data));
        renderTours(data);
    } catch (err) {
        console.log("Usando datos locales...");
        const stored = JSON.parse(localStorage.getItem("tours")) || [];
        renderTours(stored);
    }
}

function renderTours(tours) {
    tourList.innerHTML = "";
    tours.forEach((t) => {
        const li = document.createElement("li");
        li.textContent = t.title || t.nombre;
        tourList.appendChild(li);
    });
}

loadTours();
