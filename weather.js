const apiKey = "173bb03791cfe29427bd7ad4a98514cc";

document.getElementById("searchBtn").addEventListener("click", function () {
    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    getWeather(city);
});

async function getWeather(city) {
    const url =
        https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            document.getElementById("weatherResult").innerHTML =
                "City not found";
            return;
        }

        const temp = data.main.temp;
        const humidity = data.main.humidity;
        const description = data.weather[0].description;
        const wind = data.wind.speed;

        document.getElementById("weatherResult").innerHTML = `
            <h3>${data.name}</h3>
            <p>Temperature: ${temp} °C</p>
            <p>Humidity: ${humidity}%</p>
            <p>Weather: ${description}</p>
            <p>Wind Speed: ${wind} m/s</p>
        `;
    } catch (error) {
        document.getElementById("weatherResult").innerHTML =
            "Error fetching data";
    }
}