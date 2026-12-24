const quiz = [
{
    question:"What does HTML stand for?",
    answers:["Hyper Text Markup Language","High Text Machine Language","Home Tool Markup Language"],
    correct:0
},
{
    question:"Which language is used for styling?",
    answers:["HTML","CSS","Python"],
    correct:1
},
{
    question:"Which language is used for web interactivity?",
    answers:["JavaScript","C++","Java"],
    correct:0
}
];

let current = 0;
let score = 0;

function loadQuestion(){
    let q = quiz[current];
    document.getElementById("question").innerText = q.question;

    let options = "";
    q.answers.forEach((ans,index)=>{
        options += `
        <label>
        <input type="radio" name="answer" value="${index}">
        ${ans}
        </label>
        `;
    });

    document.getElementById("answers").innerHTML = options;
}

function nextQuestion(){
    let selected = document.querySelector('input[name="answer"]:checked');

    if(selected){
        if(Number(selected.value) === quiz[current].correct){
            score++;
        }
    }

    current++;

    if(current < quiz.length){
        loadQuestion();
    }else{
        document.getElementById("question").innerText = "Quiz Completed!";
        document.getElementById("answers").innerHTML = "";
        document.getElementById("score").innerText =
        "Your Score: " + score + "/" + quiz.length;
    }
}

if (document.getElementById("question")) loadQuestion();
function goPage(){
    window.location.href = "weather.html";
}

function weatherLabel(code) {
    if (code === 0) return "Clear";
    if (code <= 3) return "Cloudy";
    if (code <= 48) return "Fog";
    if (code <= 57) return "Drizzle";
    if (code <= 67 || (code >= 80 && code <= 82)) return "Rain";
    if (code <= 86) return "Snow";
    return "Thunderstorm";
}

async function getWeather() {
    const city = document.getElementById("city").value.trim();
    if (city.length < 2 || city.length > 100) {
        alert("Enter a city name (2 to 100 characters).");
        return;
    }
    try {
        const search = new URL("https://geocoding-api.open-meteo.com/v1/search");
        search.searchParams.set("name", city);
        search.searchParams.set("count", "1");
        const locations = await fetch(search);
        if (!locations.ok) throw new Error("Location lookup failed");
        const place = (await locations.json()).results?.[0];
        if (!place) return alert("City not found!");
        const forecast = new URL("https://api.open-meteo.com/v1/forecast");
        forecast.search = new URLSearchParams({
            latitude: place.latitude, longitude: place.longitude,
            current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
            wind_speed_unit: "kmh"
        });
        const response = await fetch(forecast);
        if (!response.ok) throw new Error("Forecast unavailable");
        const {current: data} = await response.json();
        if (![data.temperature_2m, data.relative_humidity_2m, data.weather_code,
            data.wind_speed_10m].every(Number.isFinite)) throw new Error("Incomplete data");
        document.getElementById("temp").textContent = Math.round(data.temperature_2m) + "°C";
        document.getElementById("cityName").textContent = place.name;
        document.getElementById("condition").textContent = weatherLabel(data.weather_code);
        document.getElementById("humidity").textContent = data.relative_humidity_2m + "%";
        document.getElementById("wind").textContent = data.wind_speed_10m + " km/h";
    } catch {
        alert("Unable to fetch weather. Try again later.");
    }
}

document.getElementById("search")?.addEventListener("click", getWeather);
