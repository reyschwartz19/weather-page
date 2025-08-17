

const loading = document.querySelectorAll('.loading')


const regionCoordinates = [
  { name: "Adamawa", lat: 7.333, lon: 13.500 },
  { name: "Centre", lat: 4.7500, lon: 11.8333 },
  { name: "East", lat: 4.2500, lon: 14.3333 },
  { name: "Far-North", lat: 11.512, lon: 14.551 },
  { name: "Littoral", lat: 4.2667, lon: 10.1333 },
  { name: "North", lat: 8.6667, lon: 13.5833 },
  { name: "Northwest", lat: 6.2500, lon: 10.2500 },
  { name: "South", lat: 2.9167, lon: 11.1500 },
  { name: "Southwest", lat: 4.4167, lon: 9.2833 },
  { name: "West", lat: 5.5000, lon: 10.4167 }
];

async function showWeather(){
    for(const region of regionCoordinates){
        const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${region.lat}&longitude=${region.lon}&current=temperature_2m,wind_speed_10m,wind_direction_10m,relative_humidity_2m`;

        const response = await fetch(apiUrl);
        const data = await response.json();
        console.log(data);

          
         const card = document.querySelector(`.region.${region.name.replace(/\s+/g, '-')}`);
          const temperature = card.querySelector('.temp');
            const humidity = card.querySelector('.humididty');
            const windSpeed = card.querySelector('.speed');

       
       
        
        temperature.textContent = `${data.current.temperature_2m} ${data.current_units.temperature_2m} `;
        humidity.textContent =   `${data.current.relative_humidity_2m} ${data.current_units.relative_humidity_2m} `;
        windSpeed.textContent = `${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m} `;

        loading.forEach(el => el.style.display = 'none');
    }
} 
showWeather();

