const input = document.querySelector(".input input"); // fix: select input inside div
const btn = document.getElementById("btn");
const icon = document.querySelector(".icon");
const weather = document.querySelector(".weather");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");

btn.addEventListener("click", () => {
  let city = input.value.trim();
  if (city) {
    getWeather(city);
  }
});

function getWeather(city) {
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=93daa78aad7460e80fd9cdab03b0d81d&units=metric`)
    .then(res => res.json())
    .then(data => {
      if (data.cod === "404") {
        weather.textContent = "City not found!";
        temperature.textContent = "";
        description.textContent = "";
        icon.innerHTML = "";
        return;
      }

      const iconCode = data.weather[0].icon;
      icon.innerHTML = `<img src="http://openweathermap.org/img/wn/${iconCode}@2x.png" alt="weather icon">`;

      weather.textContent = data.name;
      temperature.textContent = `${data.main.temp}°C`;
      description.textContent = data.weather[0].description;
    })
    .catch(err => {
      console.error("Error fetching weather data:", err);
      weather.textContent = "Error loading weather!";
    });
}

// Optional: Support Enter key
input.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    btn.click();
  }
});
