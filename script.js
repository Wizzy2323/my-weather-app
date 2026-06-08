const getweatherbutton=document.getElementById("get-weather-btn");
const weathercontainer=document.getElementById("weather-container");
const weathermain=document.getElementById("weather-main");
const locationelement=document.getElementById("location");
const weathericon=document.getElementById("weather-icon");
const maintemperature=document.getElementById("main-temperature");
const humidity=document.getElementById("humidity");
const wind=document.getElementById("wind");
const windgust=document.getElementById("wind-gust");
const cityselect=document.getElementById("select-city");
const feelslike=document.getElementById("feels-like");
function valueOrNA(value) {
    return value !== undefined ? value : "N/A";
}

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://weather-proxy.freecodecamp.rocks/api/city/${city}`
    );

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);
  }
}
async function showWeather(city){
    const data = await getWeather(city);
    if(!data){
        alert("Something went wrong,please try again later");
        return;
    }
    weathercontainer.classList.remove("hidden");

    weathericon.src = data.weather?.[0]?.icon || "";
    weathericon.alt = data.weather?.[0]?.description || "Weather icon";

    locationelement.textContent =
        `Location: ${valueOrNA(data.name)}`;

    weathermain.textContent =
        `Weather: ${valueOrNA(data.weather?.[0]?.main)}`;

    maintemperature.textContent =
        `Temperature: ${valueOrNA(data.main?.temp)}°C`;

    feelslike.textContent =
        `Feels Like: ${valueOrNA(data.main?.feels_like)}°C`;

    humidity.textContent =
        `Humidity: ${valueOrNA(data.main?.humidity)}%`;

    wind.textContent =
        `Wind Speed: ${valueOrNA(data.wind?.speed)} m/s`;

    windgust.textContent =
        `Wind Gust: ${valueOrNA(data.wind?.gust)} m/s`;
}
getweatherbutton.addEventListener("click",()=>{
        const city=cityselect.value;
        if(city==="")return;
        showWeather(city);
    })

