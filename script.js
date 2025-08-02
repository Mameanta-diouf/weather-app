document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('search');
    const cityInput = document.getElementById('city');
    const weatherInfo = document.getElementById('weather-info');

    // Clé API fictive (à remplacer par votre clé réelle si vous utilisez une vraie API)
    const apiKey = 'votre_cle_api';

    // Événement au clic sur le bouton "Rechercher"
    searchBtn.addEventListener('click', () => {
        const city = cityInput.value.trim();
        if (!city) {
            weatherInfo.innerHTML = '<p>⚠️ Veuillez entrer une ville.</p>';
            return;
        }
        fetchWeather(city);
    });

    // Fonction pour récupérer les données météo
    async function fetchWeather(city) {
        try {
            weatherInfo.innerHTML = '<p>Chargement...</p>';

            // Simulation d'appel API (utilisez une vraie API si disponible)
            // Exemple d'appel réel :
            // const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`);
            // const data = await response.json();

            // Données fictives pour l'exercice
            const data = {
                location: { name: city, country: 'France' },
                current: { temp_c: 22, condition: { text: 'Ensoleillé' } }
            };

            displayWeather(data);
        } catch (error) {
            weatherInfo.innerHTML = '<p>❌ Erreur lors du chargement des données météo</p>';
            console.error('Erreur:', error);
        }
    }

    // Fonction pour afficher les données météo
    function displayWeather(data) {
        const html = `
            <h2>${data.location.name}, ${data.location.country}</h2>
            <p class="temp">${data.current.temp_c}°C</p>
            <p class="condition">${data.current.condition.text}</p>
        `;
        weatherInfo.innerHTML = html;
    }
});
