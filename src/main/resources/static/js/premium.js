document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('jwtToken');
    if (!token) { window.location.href = 'index.html'; return; }

    const userName = localStorage.getItem('userName') || 'Farmer';
    const userPhoto = localStorage.getItem('userPhoto');
    document.getElementById('display-name').innerText = userName;
    if (userPhoto && userPhoto !== 'null') {
        document.getElementById('user-photo').src = userPhoto;
    }

    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.clear();
        window.location.href = 'index.html';
    });

    // --- Weather Integration ---
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (pos) => {
            const { latitude, longitude } = pos.coords;
            try {
                // Fetch live forecast from backend
                const res = await fetch(`/api/weather/forecast?lat=${latitude}&lon=${longitude}`, {
                    headers: { 'Authorization': 'Bearer ' + token }
                });
                
                if (res.ok) {
                    const data = await res.json();
                    renderWeather(data);
                }
            } catch (err) { console.error(err); }
        });
    }

    function renderWeather(data) {
        const current = data.current_weather;
        document.getElementById('p-temp').innerText = Math.round(current.temperature);
        document.getElementById('p-wind').innerText = current.windspeed + ' km/h';
        
        // City Name (Reverse Geocode via backend)
        fetch(`/api/weather/live?lat=${data.latitude}&lon=${data.longitude}`, {
            headers: { 'Authorization': 'Bearer ' + token }
        }).then(r => r.json()).then(cityData => {
            document.getElementById('p-city').innerText = cityData.city;
            document.getElementById('p-hum').innerText = cityData.humidity;
        });

        // Hourly Forecast
        const hourlyScroll = document.getElementById('p-hourly');
        hourlyScroll.innerHTML = data.hourly.time.slice(0, 12).map((time, i) => `
            <div class="forecast-card ${i === 0 ? 'active' : ''}">
                <div class="forecast-time">${new Date(time).getHours()}:00</div>
                <i class="fas fa-cloud-sun" style="font-size: 1.2rem; margin: 10px 0; display: block;"></i>
                <div class="forecast-temp">${Math.round(data.hourly.temperature_2m[i])}°</div>
            </div>
        `).join('');

        // Daily Forecast
        const dailyScroll = document.getElementById('p-daily');
        dailyScroll.innerHTML = data.daily.time.map((time, i) => `
            <div class="forecast-card">
                <div class="forecast-time">${new Date(time).toLocaleDateString('en-US', {weekday: 'short'})}</div>
                <i class="fas fa-sun" style="font-size: 1.2rem; margin: 10px 0; display: block;"></i>
                <div class="forecast-temp">${Math.round(data.daily.temperature_2m_max[i])}°</div>
                <div style="font-size: 0.7rem; color: var(--text-secondary);">${Math.round(data.daily.temperature_2m_min[i])}°</div>
            </div>
        `).join('');

        initCharts();
    }

    function initCharts() {
        const ctx = document.getElementById('uvChart').getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['', '', '', '', '', ''],
                datasets: [{
                    data: [2, 3, 5, 4, 6, 5],
                    borderColor: '#2E7D32',
                    borderWidth: 3,
                    pointRadius: 0,
                    fill: true,
                    backgroundColor: 'rgba(46, 125, 50, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { x: { display: false }, y: { display: false } }
            }
        });
    }
});
