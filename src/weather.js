
const searchCity = document.querySelector('#search-city');
const cityName = document.querySelector('#city-name')
const wheaterTemperature =document.querySelector('#wheater-temperature')
const windSpeed=document.querySelector('#wind-speed')
const perciption=document.querySelector('#perciption')


async function fetchCitysData(city = '') {

    try {
        let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`)
        let data = await response.json()
        if (!data.results || data.results.length === 0) {
            cityName.textContent = "city not found"
            return;
        }

        cityName.textContent = data.results[0].name+" :"
        console.log(data);
     

    } catch (error) {
        console.log("the error is : " + error);
    }
}

//  latitude
//  longitude
// elevation
// name

searchCity.addEventListener('change', () => {

    fetchCitysData(searchCity.value)

})

