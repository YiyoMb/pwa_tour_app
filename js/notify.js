function showNotification() {
    if ("Notification" in window) {
        if (Notification.permission === "granted") {
            new Notification("📢 Nuevo tour disponible!", {
                body: "Explora los últimos recorridos.",
            });
        } else {
            Notification.requestPermission();
        }
    }
}

function getLocation() {
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition((pos) => {
            alert(`Lat: ${pos.coords.latitude}, Lon: ${pos.coords.longitude}`);
        });
    } else {
        alert("Geolocalización no soportada");
    }
}
