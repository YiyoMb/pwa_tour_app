let db;
const request = indexedDB.open("ToursDB", 1);

request.onsuccess = (event) => {
    db = event.target.result;
    console.log("DB abierta");
};

request.onupgradeneeded = (event) => {
    db = event.target.result;
    db.createObjectStore("favoritos", { keyPath: "id" });
};
