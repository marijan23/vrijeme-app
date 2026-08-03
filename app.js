const API_KEY = "a6e44f96d97801e0d5630961aa9670a2";

async function dohvatiVrijeme() {
 const gradInput = document.getElementById("grad");
 const resultDiv = document.getElementById("result");

 let grad = gradInput.value.trim();
 if (!grad) grad = "Zagreb";

 resultDiv.innerHTML = "Učitavanje...";

 try {
 // 🌤️ Trenutno vrijeme
 const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${grad},HR&units=metric&lang=hr&appid=${API_KEY}`;
 const currentRes = await fetch(currentUrl);
 const currentData = await currentRes.json();

 if (currentData.cod !== 200) {
 resultDiv.innerHTML = `❌ ${currentData.message}`;
 return;
 }

 // 📅 Forecast
 const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${grad},HR&units=metric&lang=hr&appid=${API_KEY}`;
 const forecastRes = await fetch(forecastUrl);
 const forecastData = await forecastRes.json();

 // 👉 uzmi sutra oko 12:00
 const sutra = new Date();
 sutra.setDate(sutra.getDate() + 1);
 const sutraDatum = sutra.toISOString().split("T")[0];

 let sutraPrognoza = forecastData.list.find(item =>
item.dt_txt.includes(sutraDatum) && item.dt_txt.includes("12:00:00")
 );

 // fallback ako nema točno 12h
 if (!sutraPrognoza) {
 sutraPrognoza = forecastData.list.find(item =>
item.dt_txt.includes(sutraDatum)
 );
 }

 // 🌤️ trenutno
 const temp = Math.round(currentData.main.temp);
 const opis = currentData.weather[0].description;
 const icon = currentData.weather[0].icon;

 // 📅 sutra
 const tempSutra = Math.round(sutraPrognoza.main.temp);
 const opisSutra = sutraPrognoza.weather[0].description;
 const iconSutra = sutraPrognoza.weather[0].icon;

 resultDiv.innerHTML = `
 <h3>${currentData.name}</h3>

 <h4>Danas</h4>
 <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
 <p>🌡️ ${temp}°C</p>
 <p>☁️ ${opis}</p>

 <hr>

 <h4>Sutra</h4>
 <img src="https://openweathermap.org/img/wn/${iconSutra}@2x.png">
 <p>🌡️ ${tempSutra}°C</p>
 <p>☁️ ${opisSutra}</p>
 `;

 } catch (error) {
 resultDiv.innerHTML = "⚠️ Greška.";
 console.error(error);
 }
}

// Enter tipka
document.getElementById("grad").addEventListener("keypress", function(e) {
 if (e.key === "Enter") {
 dohvatiVrijeme();
 }
});