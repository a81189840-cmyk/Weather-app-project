let input = document.getElementById("weather");
let btn = document.getElementById("btn");
let container = document.getElementById("container");
btn.addEventListener("click", function () {
    let cityName = input.value;
    fetch("https://api.openweathermap.org/data/2.5/weather?q=" + cityName + "&appid=cbea8be86625e4f90f67ab796d471f6f&units=metric")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        console.log(data)
        container.innerHTML = `
        <div class="card">
            <h2>${data.name}</h2>
            <p>Temperature : ${data.main.temp} °C</p>
            <p>Humidity : ${data.main.humidity}%</p>
            <p>Wind Speed : ${data.wind.speed} km/h</p>
        </div>
        `;
    })
    .catch(function(error){
        console.log(error);
    });
});