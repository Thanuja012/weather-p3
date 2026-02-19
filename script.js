async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    if (!city) {
        alert("Please enter city name");
        return;
    }
    const apiKey = "5edfdbb8bb4f8a69a17204497ad02b20";  
    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.cod === 401) {
            alert("Invalid API Key");
            return;
        }
        if (data.cod === "404") {
            alert("City not found");
            return;
        }
        document.getElementById("city").innerText =
            data.name + ", " + data.sys.country;
        document.getElementById("temp").innerText =
            Math.round(data.main.temp) + "°C";
        document.getElementById("desc").innerText =
            data.weather[0].description;
        document.getElementById("humidity").innerText =
            "Humidity: " + data.main.humidity + "%";
        document.getElementById("wind").innerText =
            "Wind: " + data.wind.speed + " m/s";
    } catch (error) {
        alert("Error fetching weather data");
    }
}

