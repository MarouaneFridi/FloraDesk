
const searchCity = document.querySelector('#search-city');
const cityName = document.querySelector('#city-name')
const wheaterTemperature = document.querySelector('#wheater-temperature')
const windSpeed = document.querySelector('#wind-speed')
const perciption = document.querySelector('#perciption')
const plantAdvice = document.querySelector('#plant-advice');

async function fetchCitysData(city = '') {

    try {
        let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`)
        let data = await response.json()
        if (!data.results || data.results.length === 0) {
            cityName.textContent = "city not found"
            return;
        }

        cityName.textContent = data.results[0].name + " :"
        console.log(data);
        fetchMeteoApi(data.results[0].latitude, data.results[0].longitude)

    } catch (error) {
        console.log("the error is : " + error);
    }
}



searchCity.addEventListener('change', () => {

    fetchCitysData(searchCity.value)

})

async function fetchMeteoApi(latitude = "", longitude = "") {
    try {
        let response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,wind_speed_10m,weather_code&daily=precipitation_sum,rain_sum&timezone=auto`)
        if (!response.ok) {
            throw new Error("meteo api error");
        }
        let data = await response.json()
        console.log(data);
        displayWheater(data)

    }
    catch (error) {
        console.log("the error is : " + error);
    }
}

function displayWheater(data) {
    const rain = data.current.precipitation;
    const wind = data.current.wind_speed_10m;
    wheaterTemperature.textContent = data.current.temperature_2m;
    windSpeed.textContent = data.current.wind_speed_10m
    perciption.textContent = data.daily.precipitation_sum[0];
   

    if (rain > 0) {
        plantAdvice.textContent = "Rain is expected. Reduce watering and let your plants benefit from natural rainfall.";
    }
    if (wind >= 30) {
        plantAdvice.textContent = "Strong winds detected! Protect your plants and move delicate pots to a sheltered place.";
    }
    
    plantAdvice.textContent = "Weather conditions look suitable. Check soil moisture and water your plants if needed.";


}