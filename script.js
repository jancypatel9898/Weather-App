const apiKey = "dd161b6c4f132bbffc0f05cc870a0e3c";

function getWeather(){

const city = document.getElementById("cityInput").value;

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)
.then(response => response.json())
.then(data => {

if(data.cod === "404"){
document.getElementById("weatherResult").innerHTML = "City not found";
return;
}

const temp = data.main.temp;
const desc = data.weather[0].description;
const humidity = data.main.humidity;
const wind = data.wind.speed;
const cityName = data.name;

document.getElementById("weatherResult").innerHTML = `
<h2>${cityName}</h2>
<div class="temp">${temp}°C</div>
<div class="desc">${desc}</div>
<div class="details">
<span>Humidity: ${humidity}%</span>
<span>Wind: ${wind} m/s</span>
</div>
`;

});

}