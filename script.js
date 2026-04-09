const apiKey = "bb363b9d9f76daae6cf86f4a79109eef";

function searchWeather() {
    const city = document.getElementById("cityInput").value;
    getWeather(city);
}

function getWeather(city) {

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = data.main.temp + "°C";
        document.getElementById("desc").innerText = data.weather[0].main;
        document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";

    })
    .catch(() => alert("City not found"));
}
let weather = data.weather[0].main;

// 🌈 background change
if (weather === "Clear") {
    document.body.style.background = "linear-gradient(to right, #fceabb, #f8b500)";
}
else if (weather === "Rain") {
    document.body.style.background = "linear-gradient(to right, #4e54c8, #8f94fb)";
}
else if (weather === "Clouds") {
    document.body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
}
else {
    document.body.style.background = "linear-gradient(135deg, #667eea, #764ba2)";
}
let icon = "🌤️";

if (weather === "Clear") icon = "☀️";
else if (weather === "Rain") icon = "🌧️";
else if (weather === "Clouds") icon = "☁️";

document.getElementById("icon").innerText = icon;
let hour = new Date().getHours();

if (hour >= 18 || hour <= 6) {
    document.body.style.filter = "brightness(0.7)";
}
else {
    document.body.style.filter = "brightness(1)";
}