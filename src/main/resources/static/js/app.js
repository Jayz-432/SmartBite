document.addEventListener('DOMContentLoaded', () => {
    let isLogin = true;
    const token = localStorage.getItem('jwtToken');
    const currentPage = window.location.pathname.split("/").pop();

    if (!token && currentPage !== 'index.html' && currentPage !== '') {
        window.location.href = 'index.html';
        return;
    }

    if (token && (currentPage === 'index.html' || currentPage === '')) {
        window.location.href = 'dashboard.html';
        return;
    }

    const translations = {
        en: {
            authTitleLogin: "Welcome Back", authTitleReg: "Join Our Farm", emailLabel: "Email Address", passLabel: "Password",
            loginBtn: "Login to Dashboard", regBtn: "Create My Account", toggleToReg: "New here? Create an account",
            toggleToLogin: "Already have an account? Login", fullName: "Full Name", phone: "Phone", village: "Village",
            state: "State", photoLabel: "Profile Photo (Optional)", liveCap: "Live Capture", capture: "Capture",
            cancel: "Cancel", retake: "Retake", processing: "Processing...", accCreated: "Account created! Please login.",
            authFailed: "Authentication failed", serverError: "Server error", logout: "Logout", welcome: "Welcome to SmartAgri",
            selectService: "Select a service to get started", landRecords: "Land Records", soilAnalysis: "Soil Analysis",
            diseaseDet: "Disease Detection", landDesc: "Manage and save your field details", soilDesc: "Get crop recommendations based on soil",
            diseaseDesc: "Scan leaves for plant diseases", saveLand: "Save Land Record", landName: "Land Name", location: "Location",
            area: "Area", cropType: "Crop Type", soilType: "Soil Type", yourLands: "Your Saved Lands", getRecommend: "Get Recommendation",
            bestCrop: "Best Crop", analysisHist: "Analysis History", nutrientAnalyt: "Nutrient Analytics", analyzePhoto: "Analyze Photo",
            recentScans: "Recent Scans", uploadText: "Click to upload or drag photo", dashboard: "Dashboard", date: "Date", result: "Result"
        },
        hi: {
            authTitleLogin: "स्वागत है", authTitleReg: "हमारे साथ जुड़ें", emailLabel: "ईमेल पता", passLabel: "पासवर्ड",
            loginBtn: "डैशबोर्ड में लॉगिन करें", regBtn: "मेरा खाता बनाएं", toggleToReg: "नए हैं? खाता बनाएं",
            toggleToLogin: "पहले से खाता है? लॉगिन करें", fullName: "पूरा नाम", phone: "फ़ोन", village: "गांव",
            state: "राज्य", photoLabel: "प्रोफ़ाइल फोटो (वैकल्पिक)", liveCap: "लाइव कैप्चर", capture: "फोटो लें",
            cancel: "रद्द करें", retake: "फिर से लें", processing: "प्रक्रिया जारी है...", accCreated: "खाता बन गया! कृपया लॉगिन करें।",
            authFailed: "प्रमाणीकरण विफल", serverError: "सर्वर त्रुटि", logout: "लॉगआउट", welcome: "स्मार्टएग्री में आपका स्वागत है",
            selectService: "आरंभ करने के लिए एक सेवा चुनें", landRecords: "भूमि रिकॉर्ड", soilAnalysis: "मिट्टी विश्लेषण",
            diseaseDet: "रोग पहचान", landDesc: "अपने खेत के विवरण प्रबंधित करें और सहेजें", soilDesc: "मिट्टी के आधार पर फसल की सिफारिशें प्राप्त करें",
            diseaseDesc: "पौधों के रोगों के लिए पत्तियों को स्कैन करें", saveLand: "भूमि रिकॉर्ड सहेजें", landName: "भूमि का नाम", location: "स्थान",
            area: "क्षेत्रफल", cropType: "फसल का प्रकार", soilType: "मिट्टी का प्रकार", yourLands: "आपकी सहेजी गई भूमि", getRecommend: "सिफारिश प्राप्त करें",
            bestCrop: "सबसे अच्छी फसल", analysisHist: "विश्लेषण इतिहास", nutrientAnalyt: "पोषक तत्व विश्लेषण", analyzePhoto: "फोटो का विश्लेषण करें",
            recentScans: "हाल के स्कैन", uploadText: "अपलोड करने के लिए क्लिक करें या फोटो खींचें", dashboard: "डैशबोर्ड", date: "तारीख", result: "परिणाम"
        }
    };

    let currentLang = localStorage.getItem('lang') || 'en';

    const applyTranslations = () => {
        const t = translations[currentLang] || translations.en;
        const authTitle = document.getElementById('auth-title');
        if (authTitle) authTitle.innerText = isLogin ? t.authTitleLogin : t.authTitleReg;
        const submitBtn = document.getElementById('submit-btn');
        if (submitBtn) submitBtn.innerText = isLogin ? t.loginBtn : t.regBtn;
        const toggleAuth = document.getElementById('toggle-auth');
        if (toggleAuth) toggleAuth.innerText = isLogin ? t.toggleToReg : t.toggleToLogin;

        const welcomeH1 = document.querySelector('.welcome-hero h1');
        if (welcomeH1) welcomeH1.innerText = t.welcome;

        const navCards = document.querySelectorAll('.nav-card');
        if (navCards.length >= 3) {
            navCards[0].querySelector('h3').innerText = t.landRecords;
            navCards[1].querySelector('h3').innerText = t.soilAnalysis;
            navCards[2].querySelector('h3').innerText = t.diseaseDet;
        }

        const logout = document.getElementById('logout-btn');
        if (logout) logout.innerHTML = `<i class="fas fa-sign-out-alt"></i> ${t.logout}`;
    };

    const langSelects = document.querySelectorAll('#lang-select');
    langSelects.forEach(select => {
        select.value = currentLang;
        select.addEventListener('change', (e) => {
            currentLang = e.target.value;
            localStorage.setItem('lang', currentLang);
            applyTranslations();
        });
    });

    applyTranslations();

    const toggleAuth = document.getElementById('toggle-auth');
    if (toggleAuth) {
        toggleAuth.addEventListener('click', (e) => {
            e.preventDefault();
            isLogin = !isLogin;
            document.getElementById('name-group').classList.toggle('hidden', isLogin);
            document.getElementById('profile-fields').classList.toggle('hidden', isLogin);
            document.getElementById('role-group').classList.toggle('hidden', isLogin);
            document.getElementById('forgot-pass-group').classList.toggle('hidden', !isLogin);
            applyTranslations();
        });
    }

    const forgotLink = document.getElementById('forgot-password');
    const backToLogin = document.getElementById('back-to-login');
    const authView = document.getElementById('auth-view');
    const forgotView = document.getElementById('forgot-view');

    if (forgotLink) {
        forgotLink.addEventListener('click', (e) => {
            e.preventDefault();
            authView.classList.add('hidden');
            forgotView.classList.remove('hidden');
        });
    }

    if (backToLogin) {
        backToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            forgotView.classList.add('hidden');
            authView.classList.remove('hidden');
        });
    }

    const forgotForm = document.getElementById('forgot-form');
    if (forgotForm) {
        forgotForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('forgot-email').value;
            const submitBtn = document.getElementById('forgot-submit-btn');
            submitBtn.disabled = true;
            submitBtn.innerText = "Sending...";

            // Simulated backend call
            setTimeout(() => {
                showToast("Reset link sent to " + email);
                submitBtn.disabled = false;
                submitBtn.innerText = "Send Reset Link";
                backToLogin.click();
            }, 1500);
        });
    }

    const authForm = document.getElementById('auth-form');
    if (authForm) {
        authForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('submit-btn');
            const originalBtnText = submitBtn.innerText;
            submitBtn.disabled = true;
            submitBtn.innerText = translations[currentLang]?.processing || "Processing...";

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            try {
                if (isLogin) {
                    const res = await fetch('/auth/login', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email, password })
                    });
                    if (res.ok) {
                        const data = await res.json();
                        localStorage.setItem('jwtToken', data.token);
                        localStorage.setItem('userName', data.name || 'Farmer');
                        localStorage.setItem('userPhoto', data.profilePhoto || 'null');
                        window.location.href = 'dashboard.html';
                    } else {
                        const errMsg = await res.text();
                        showToast(errMsg || translations[currentLang]?.authFailed || "Authentication failed", "error");
                    }
                } else {
                    const name = document.getElementById('name').value;
                    const phone = document.getElementById('phone').value;
                    const village = document.getElementById('village').value;
                    const state = document.getElementById('state').value;
                    const role = document.getElementById('role').value;
                    const profilePhoto = document.getElementById('captured-preview').src || null;

                    const res = await fetch('/auth/register', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ name, email, password, phone, village, state, role, profilePhoto })
                    });
                    if (res.ok) {
                        showToast(translations[currentLang]?.accCreated || "Account created! Please login.");
                        isLogin = true;
                        document.getElementById('name-group').classList.add('hidden');
                        document.getElementById('profile-fields').classList.add('hidden');
                        document.getElementById('role-group').classList.add('hidden');
                        authForm.reset();
                        applyTranslations();
                    } else {
                        showToast(translations[currentLang]?.serverError || "Server error", "error");
                    }
                }
            } catch (err) {
                showToast(translations[currentLang]?.serverError || "Server error", "error");
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerText = originalBtnText;
            }
        });
    }

    // --- Camera Logic ---
    const startCamBtn = document.getElementById('start-camera-btn');
    const stopCamBtn = document.getElementById('stop-camera-btn');
    const captureBtn = document.getElementById('capture-photo-btn');
    const video = document.getElementById('camera-video');
    const cameraContainer = document.getElementById('camera-container');
    const previewContainer = document.getElementById('captured-preview-container');
    const previewImg = document.getElementById('captured-preview');
    const retakeBtn = document.getElementById('retake-photo-btn');
    let stream = null;

    if (startCamBtn) {
        startCamBtn.addEventListener('click', async () => {
            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: true });
                video.srcObject = stream;
                cameraContainer.classList.remove('hidden');
                startCamBtn.classList.add('hidden');
            } catch (err) {
                showToast("Could not access camera", "error");
            }
        });

        stopCamBtn.addEventListener('click', () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
                video.srcObject = null;
            }
            cameraContainer.classList.add('hidden');
            startCamBtn.classList.remove('hidden');
        });

        captureBtn.addEventListener('click', () => {
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            canvas.getContext('2d').drawImage(video, 0, 0);
            previewImg.src = canvas.toDataURL('image/jpeg');
            previewContainer.classList.remove('hidden');
            cameraContainer.classList.add('hidden');
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        });

        retakeBtn.addEventListener('click', () => {
            previewContainer.classList.add('hidden');
            previewImg.src = "";
            startCamBtn.click();
        });
    }

    // --- Dashboard Live Stats ---
    if (currentPage === 'dashboard.html' || currentPage === '') {
        const weatherContent = document.getElementById('dash-weather-content');
        if (weatherContent && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    const response = await fetch(`/api/weather/live?lat=${latitude}&lon=${longitude}`, {
                        headers: { 'Authorization': 'Bearer ' + token }
                    });
                    if (response.ok) {
                        const weather = await response.json();
                        weatherContent.innerHTML = `
                            <span class="stat-value" style="font-size: 1.1rem;">${weather.temperature.toFixed(1)}°C in ${weather.city}</span>
                            <span style="font-size: 0.8rem; color: #5f6368; display: block; font-weight: 400; margin-top: 4px;">${weather.humidity}% Humidity</span>
                        `;
                    }
                } catch (err) {
                    weatherContent.innerHTML = `<span class="stat-value" style="font-size: 0.9rem; color: #ea4335">Server Error</span>`;
                }
            }, (error) => {
                let msg = error.code === 1 ? "Allow Location Access 🔒" : "Location Error";
                weatherContent.innerHTML = `<span class="stat-value" style="font-size: 0.8rem; color: #ea4335">${msg}</span>`;
            });
        }
    }

    // --- User Profile Header ---
    const displayName = document.getElementById('display-name');
    const userPhotoImg = document.getElementById('user-photo');
    if (token && displayName) {
        const userName = localStorage.getItem('userName') || 'Farmer';
        const userPhoto = localStorage.getItem('userPhoto');
        displayName.innerText = userName;
        if (userPhotoImg && userPhoto && userPhoto !== 'null') userPhotoImg.src = userPhoto;
    }

    if (document.getElementById('logout-btn')) {
        document.getElementById('logout-btn').addEventListener('click', () => {
            localStorage.clear();
            window.location.href = 'index.html';
        });
    }

    const removePhotoBtn = document.getElementById('remove-photo-btn');
    if (removePhotoBtn) {
        removePhotoBtn.addEventListener('click', async () => {
            if (!confirm("Remove profile photo?")) return;
            try {
                const res = await fetch('/auth/remove-photo', {
                    method: 'POST',
                    headers: { 'Authorization': 'Bearer ' + token }
                });
                if (res.ok) {
                    localStorage.removeItem('userPhoto');
                    if (userPhotoImg) userPhotoImg.src = "https://via.placeholder.com/60";
                    showToast("Photo removed");
                } else {
                    showToast("Failed to remove photo", "error");
                }
            } catch (err) {
                showToast("Server error", "error");
            }
        });
    }

    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    }

    // --- Weather Details Page Logic (Premium Redesign) ---
    if (currentPage === 'weather-details.html') {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    const response = await fetch(`/api/weather/forecast?lat=${latitude}&lon=${longitude}`, {
                        headers: { 'Authorization': 'Bearer ' + token }
                    });
                    
                    if (response.ok) {
                        const data = await response.json();
                        const current = data.current_weather;
                        const daily = data.daily;
                        const hourly = data.hourly;

                        document.getElementById('weather-loading').classList.add('hidden');
                        document.getElementById('weather-content').classList.remove('hidden');

                        document.getElementById('det-temp').innerText = Math.round(current.temperature);
                        document.getElementById('det-max').innerText = Math.round(daily.temperature_2m_max[0]);
                        document.getElementById('det-min').innerText = Math.round(daily.temperature_2m_min[0]);
                        document.getElementById('det-wind').innerText = current.windspeed;
                        document.getElementById('det-rain').innerText = daily.precipitation_sum[0] || 0;

                        try {
                            const cityRes = await fetch(`/api/weather/live?lat=${latitude}&lon=${longitude}`, {
                                headers: { 'Authorization': 'Bearer ' + token }
                            });
                            const cityData = await cityRes.json();
                            document.getElementById('det-city').innerText = cityData.city;
                            document.getElementById('det-hum').innerText = cityData.humidity;
                        } catch(e) {}

                        const hourlyScroll = document.getElementById('det-hourly');
                        hourlyScroll.innerHTML = hourly.time.slice(0, 15).map((time, i) => `
                            <div class="forecast-card ${i === 0 ? 'active' : ''}">
                                <div class="forecast-time">${new Date(time).getHours()}:00</div>
                                <i class="fas fa-cloud-sun" style="font-size: 1.2rem; margin: 10px 0; display: block;"></i>
                                <div class="forecast-temp">${Math.round(hourly.temperature_2m[i])}°</div>
                            </div>
                        `).join('');

                        const dailyScroll = document.getElementById('det-daily');
                        dailyScroll.innerHTML = daily.time.map((time, i) => `
                            <div class="forecast-card">
                                <div class="forecast-time">${new Date(time).toLocaleDateString('en-US', {weekday: 'short'})}</div>
                                <i class="fas fa-sun" style="font-size: 1.2rem; margin: 10px 0; display: block;"></i>
                                <div class="forecast-temp">${Math.round(daily.temperature_2m_max[i])}°</div>
                                <div style="font-size: 0.7rem; color: var(--text-secondary);">${Math.round(daily.temperature_2m_min[i])}°</div>
                            </div>
                        `).join('');

                        initPremiumCharts(hourly, daily);
                    }
                } catch (err) {
                    showToast("Failed to fetch premium analytics", "error");
                }
            });
        }
    }

    function initPremiumCharts(hourly, daily) {
        const uvCtx = document.getElementById('uvGaugeChart').getContext('2d');
        new Chart(uvCtx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [4, 6], backgroundColor: ['#2E7D32', '#123C2F'], borderWidth: 0,
                    circumference: 180, rotation: 270,
                }]
            },
            options: { cutout: '80%', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });

        const rainCtx = document.getElementById('rainChart').getContext('2d');
        new Chart(rainCtx, {
            type: 'line',
            data: {
                labels: ['', '', '', '', ''],
                datasets: [{ data: [2, 5, 3, 8, 4], borderColor: '#2E7D32', borderWidth: 2, pointRadius: 0, fill: true, backgroundColor: 'rgba(46, 125, 50, 0.1)', tension: 0.4 }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { display: false }, y: { display: false } } }
        });

        const humCtx = document.getElementById('humChart').getContext('2d');
        new Chart(humCtx, {
            type: 'line',
            data: {
                labels: ['', '', '', '', ''],
                datasets: [{ data: [60, 65, 62, 70, 68], borderColor: '#fbbc04', borderWidth: 2, pointRadius: 0, fill: true, backgroundColor: 'rgba(251, 188, 4, 0.1)', tension: 0.4 }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { display: false }, y: { display: false } } }
        });
    }

    // --- Soil & Disease (Basic Integration) ---
    const recommendForm = document.getElementById('recommend-form');
    if (recommendForm) {
        recommendForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
                n: parseFloat(document.getElementById('n').value), p: parseFloat(document.getElementById('p').value),
                k: parseFloat(document.getElementById('k').value), temperature: parseFloat(document.getElementById('temp').value),
                humidity: parseFloat(document.getElementById('hum').value), ph: parseFloat(document.getElementById('ph').value),
                rainfall: parseFloat(document.getElementById('rain').value)
            };
            const res = await fetch('/api/predictions/recommend', {
                method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
                body: JSON.stringify(data)
            });
            if (res.ok) {
                const result = await res.json();
                document.getElementById('crop-name').innerText = result.recommendedCrop;
                document.getElementById('recommendation-result').classList.remove('hidden');
            }
        });
    }

    const diseaseForm = document.getElementById('disease-form');
    if (diseaseForm) {
        // --- Fetch Disease History ---
        const fetchDiseaseHistory = async () => {
            try {
                const res = await fetch('/api/diseases/history', {
                    headers: { 'Authorization': 'Bearer ' + token }
                });
                if (res.ok) {
                    const data = await res.json();
                    const body = document.getElementById('disease-history-body');
                    if (body) {
                        body.innerHTML = data.map(record => `
                            <tr>
                                <td>${new Date(record.timestamp).toLocaleDateString()}</td>
                                <td><strong>${record.diseaseName}</strong></td>
                            </tr>
                        `).join('') || '<tr><td colspan="2">No scans yet</td></tr>';
                    }
                }
            } catch (err) {}
        };
        fetchDiseaseHistory();

        // --- Upload UI Handlers ---
        const uploadZone = document.getElementById('upload-zone');
        const fileInput = document.getElementById('disease-file');
        const previewContainer = document.getElementById('image-preview-container');
        const previewImg = document.getElementById('preview-img');

        if (uploadZone && fileInput) {
            uploadZone.addEventListener('click', () => fileInput.click());
            fileInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (re) => {
                        previewImg.src = re.target.result;
                        previewContainer.classList.remove('hidden');
                        uploadZone.classList.add('hidden');
                    };
                    reader.readAsDataURL(file);
                }
            });
        }

        diseaseForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('detect-btn');
            const originalBtnText = submitBtn.innerText;
            submitBtn.disabled = true;
            submitBtn.innerText = "Analyzing...";

            const formData = new FormData();
            formData.append('file', fileInput.files[0]);
            
            try {
                const res = await fetch('/api/diseases/detect', {
                    method: 'POST', 
                    headers: { 'Authorization': 'Bearer ' + token },
                    body: formData
                });
                if (res.ok) {
                    const result = await res.json();
                    document.getElementById('disease-name').innerText = result.diseaseName || result.disease;
                    document.getElementById('disease-solution').innerText = result.solution;
                    document.getElementById('disease-result').classList.remove('hidden');
                    fetchDiseaseHistory(); // Refresh table
                } else {
                    showToast("Detection failed", "error");
                }
            } catch (err) {
                showToast("Server error", "error");
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerText = originalBtnText;
            }
        });
    }
});
