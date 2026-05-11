// --- ICONS (inlined SVGs) ---
const ICONS = {
    sprout: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c-3.3 0-3-2.7-3-5V3.4C7 2.6 7.6 2 8.4 2H10c.8 0 1.4.6 1.4 1.4V5c0 .6-.4 1-1 1H9"/><path d="M14 20c3.3 0 3-2.7-3-5V3.4C17 2.6 16.4 2 15.6 2H14c-.8 0-1.4.6-1.4 1.4V5c0 .6.4 1 1 1h1.4"/><path d="M12 11V5a2 2 0 0 0-2-2H8.4C7.6 3 7 3.6 7 4.4V5"/></svg>`,
    cloudSun: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M12 22v-2"/><path d="m4.93 19.07 1.41-1.41"/><path d="M2 12h2"/><path d="m19.07 19.07-1.41-1.41"/><path d="M18 12a6 6 0 1 0-12 0"/><path d="M22 12h-2"/></svg>`,
    trendingUp: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    camera: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
    users: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    shield: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1 1 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`,
    bell: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
    upload: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" a fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>`,
    message: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`
};

// --- Mock Data (Now with data-keys for translation) ---
const MOCK_FEATURES = [
    { icon: ICONS.cloudSun, dataKeyTitle: "feature_weather_title", dataKeyDesc: "feature_weather_desc", points: ["Live IMD weather data", "7-day accurate forecasts", "Drought & flood alerts", "Satellite imagery"], colorClass: 'sky-blue' },
    { icon: ICONS.trendingUp, dataKeyTitle: "feature_market_title", dataKeyDesc: "feature_market_desc", points: ["Real-time mandi rates", "Price trend analysis", "Demand forecasting", "Best selling locations"], colorClass: 'success' },
    { icon: ICONS.camera, dataKeyTitle: "feature_pest_title", dataKeyDesc: "feature_pest_desc", points: ["Instant photo diagnosis", "Treatment recommendations", "Prevention strategies", "Expert consultation"], colorClass: 'primary' },
    { icon: ICONS.sprout, dataKeyTitle: "feature_advisory_title", dataKeyDesc: "feature_advisory_desc", points: ["Soil-based suggestions", "Fertilizer planning", "Crop rotation advice", "Yield optimization"], colorClass: 'earth-brown' },
    { icon: ICONS.users, dataKeyTitle: "feature_language_title", dataKeyDesc: "feature_language_desc", points: ["Voice commands", "Hindi interface", "Regional languages", "Audio guidance"], colorClass: 'warning' },
    { icon: ICONS.shield, dataKeyTitle: "feature_offline_title", dataKeyDesc: "feature_offline_desc", points: ["Offline functionality", "Local data storage", "Auto-sync when online", "SMS alerts backup"], colorClass: 'destructive' },
];

const MOCK_OVERVIEW_STATS = [
    { dataKey: "overview_land_title", value: "5.2 Acres", subtitle: "Registered farmland", icon: ICONS.sprout, colorClass: 'primary' },
    { dataKey: "overview_season_title", value: "Rabi", subtitle: "Winter crops", icon: ICONS.cloudSun, colorClass: 'success' },
    { dataKey: "overview_crops_title", value: "3 Types", subtitle: "Wheat, Mustard, Peas", icon: ICONS.sprout, colorClass: 'crop-yellow' },
    { dataKey: "overview_alerts_title", value: "2 New", subtitle: "Weather & market", icon: ICONS.bell, colorClass: 'warning' }
];

const MOCK_OVERVIEW_ACTIONS = [
    { tab: 'weather', icon: ICONS.cloudSun, dataKeyTitle: 'feature_weather_title', dataKeyDesc: 'overview_weather_action', detail: 'Sunny, 28°C • Light rain expected tomorrow', colorClass: 'sky-blue' },
    { tab: 'market', icon: ICONS.trendingUp, dataKeyTitle: 'feature_market_title', dataKeyDesc: 'overview_market_action', detail: 'Wheat: ₹2,150/quintal • Trending up ↗', colorClass: 'success' },
    { tab: 'pest', icon: ICONS.camera, dataKeyTitle: 'feature_pest_title', dataKeyDesc: 'overview_pest_action', detail: 'Take a photo to identify pests and diseases', colorClass: 'primary' },
];

document.addEventListener('DOMContentLoaded', () => {
    
    // --- API KEYS ---
    // Get your free key from openweathermap.org
    const OPENWEATHER_API_KEY = "19a737a1cff25d403baf776a22dfc7d1
    // Get your free key from Google AI Studio (aistudio.google.com)
    const GEMINI_API_KEY = "AIzaSyD8iaASId8LbP-_vwrdO-zyf29umvk3Q7c";

    // --- Element References ---
    const landingPage = document.getElementById('landing-page');
    const dashboardPage = document.getElementById('dashboard-page');
    const openDashboardButtons = [
        document.getElementById('open-dashboard-btn-1'),
        document.getElementById('open-dashboard-btn-2'),
        document.getElementById('open-dashboard-btn-3')
    ];
    const backToHomeButton = document.getElementById('back-to-home');

    const tabsContainer = document.getElementById('tabs-container');
    const tabButtons = tabsContainer.querySelectorAll('.dashboard-tab');
    const tabContents = tabsContainer.querySelectorAll('.tab-content');

    // --- State ---
    let activeTab = 'overview';
    let isPestDetectionInitialized = false;
    let isWeatherInitialized = false;
    let isChatbotInitialized = false;

    // --- Functions ---
    const showDashboard = () => {
        landingPage.classList.add('hidden');
        dashboardPage.classList.remove('hidden');
        window.scrollTo(0, 0);
    };

    const showLandingPage = () => {
        dashboardPage.classList.add('hidden');
        landingPage.classList.remove('hidden');
        window.scrollTo(0, 0);
    };

    const updateTabs = () => {
        tabButtons.forEach(button => {
            const textSpan = button.querySelector('span.hidden.sm\\:inline');
            if (button.dataset.tab === activeTab) {
                button.setAttribute('data-state', 'active');
                button.classList.add('bg-white', 'text-gray-800', 'shadow-sm');
                if (textSpan) textSpan.classList.add('font-semibold');
            } else {
                button.setAttribute('data-state', 'inactive');
                button.classList.remove('bg-white', 'text-gray-800', 'shadow-sm');
                 if (textSpan) textSpan.classList.remove('font-semibold');
            }
        });

        tabContents.forEach(content => {
            if (content.id === `${activeTab}-content`) {
                content.classList.remove('hidden');
            } else {
                content.classList.add('hidden');
            }
        });
    };

    const handleTabClick = (e) => {
        const tab = e.currentTarget.dataset.tab;
        if (tab) {
            activeTab = tab;
            updateTabs();

            if (tab === 'pest' && !isPestDetectionInitialized) {
                initializePestDetection();
                isPestDetectionInitialized = true;
            }
            if (tab === 'weather' && !isWeatherInitialized) {
                initializeWeather();
                isWeatherInitialized = true;
            }
            if (tab === 'chatbot' && !isChatbotInitialized) {
                initializeChatbot();
                isChatbotInitialized = true;
            }
        }
    };

    // --- Content Rendering ---
    const renderFeatures = () => {
        const grid = document.getElementById('features-grid');
        grid.innerHTML = MOCK_FEATURES.map(feature => `
            <div class="rounded-lg border bg-white text-gray-800 shadow-sm hover:shadow-lg transition-smooth p-6">
                <div class="p-3 gradient-${feature.colorClass.replace('-', ' ')}" style="background-color: hsl(var(--${feature.colorClass.split('-')[0]}))" class="rounded-lg w-fit mb-2">
                   ${feature.icon.replace('class="', `class="h-8 w-8 text-white `)}
                </div>
                <h4 class="text-xl font-semibold mt-2" data-key="${feature.dataKeyTitle}">${feature.dataKeyTitle}</h4>
                <p class="text-sm text-gray-500 mb-4" data-key="${feature.dataKeyDesc}">${feature.dataKeyDesc}</p>
                <ul class="text-sm text-gray-500 space-y-2">
                    ${feature.points.map(p => `<li>• ${p}</li>`).join('')}
                </ul>
            </div>
        `).join('');
    };

    const renderOverview = () => {
        const container = document.getElementById('overview-content');
        container.innerHTML = `
            <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                ${MOCK_OVERVIEW_STATS.map(stat => `
                    <div class="rounded-lg border bg-white shadow-sm p-4">
                        <div class="flex flex-row items-center justify-between space-y-0 pb-2">
                            <h5 class="text-sm font-medium" data-key="${stat.dataKey}">${stat.dataKey}</h5>
                            <span class="text-gray-400">${stat.icon}</span>
                        </div>
                        <div>
                            <div class="text-2xl font-bold" style="color: hsl(var(--${stat.colorClass}));">${stat.value}</div>
                            <p class="text-xs text-gray-500">${stat.subtitle}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
             <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-6">
                ${MOCK_OVERVIEW_ACTIONS.map(action => `
                    <div class="rounded-lg border bg-white shadow-sm hover:shadow-lg transition-smooth cursor-pointer p-6" data-action-tab="${action.tab}">
                        <div class="flex items-center gap-3">
                            <div class="p-2 rounded-lg" style="background: linear-gradient(135deg, hsl(var(--${action.colorClass})), hsl(var(--${action.colorClass.split('-')[0]}-light)))">
                                ${action.icon.replace('class="', `class="h-6 w-6 text-white `)}
                            </div>
                            <div>
                                <h4 class="text-lg font-semibold" data-key="${action.dataKeyTitle}">${action.dataKeyTitle}</h4>
                                <p class="text-sm text-gray-500" data-key="${action.dataKeyDesc}">${action.dataKeyDesc}</p>
                            </div>
                        </div>
                        <div class="mt-4">
                            <p class="text-sm text-gray-500">${action.detail}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        container.querySelectorAll('[data-action-tab]').forEach(card => {
            card.addEventListener('click', () => {
                activeTab = card.dataset.actionTab;
                updateTabs();
                 if (activeTab === 'weather' && !isWeatherInitialized) {
                    initializeWeather();
                    isWeatherInitialized = true;
                }
            });
        });
    };

    const renderProfile = () => {
        document.getElementById('profile-content').innerHTML = `<div class="rounded-lg border bg-white p-6 shadow-sm">
            <h3 class="text-xl font-bold mb-4" data-key="tab_profile">Profile</h3>
            <p>This is where the farmer's profile management form would go.</p>
        </div>`;
    };

    const renderMarket = () => {
        document.getElementById('market-content').innerHTML = `
            <div class="rounded-lg border bg-white p-6 shadow-sm">
                <h3 class="text-xl font-bold mb-2" data-key="market_tab_title">Market Prices</h3>
                <p class="text-sm text-gray-500 mb-4" data-key="market_tab_subtitle">Live mandi rates and market trends</p>
                <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                   <div class="p-4 border rounded-lg">
                        <p class="font-semibold">Wheat (गेहूं)</p> <p class="text-2xl font-bold text-green-700">₹2,150 / Quintal</p>
                        <p class="text-sm text-green-600">▲ 2.3%</p> <p class="text-xs text-gray-500 mt-2">Meerut, Uttar Pradesh</p>
                   </div>
                   <div class="p-4 border rounded-lg">
                        <p class="font-semibold">Rice (चावल)</p> <p class="text-2xl font-bold text-red-600">₹3,200 / Quintal</p>
                        <p class="text-sm text-red-600">▼ 1.5%</p> <p class="text-xs text-gray-500 mt-2">Saharanpur, Uttar Pradesh</p>
                   </div>
                </div>
            </div>`;
    };

    const renderAdvisory = () => {
        document.getElementById('advisory-content').innerHTML = `<div class="rounded-lg border bg-white p-6 shadow-sm">
            <h3 class="text-xl font-bold mb-4" data-key="feature_advisory_title">Crop Advisory</h3>
            <p>This section would display personalized crop advice.</p>
        </div>`;
    };

    // --- WEATHER LOGIC ---
    const renderWeather = () => {
        document.getElementById('weather-content').innerHTML = `
            <div id="weather-container" class="space-y-6">
                <div id="weather-loader" class="text-center p-6 result-card">
                    <div class="spinner"></div>
                    <h3 class="font-semibold text-primary" data-key="weather_loading">Fetching local weather data...</h3>
                    <p class="text-sm text-gray-500" data-key="weather_loading_desc">Please allow location access for accurate reports.</p>
                </div>
                <div id="weather-error" class="hidden error-message"></div>
                <div id="weather-data-view" class="hidden space-y-6">
                    <!-- Row 1: Overview -->
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div id="current-weather-card" class="lg:col-span-1 weather-card flex flex-col items-center justify-center text-center"></div>
                        <div id="ai-advisory-card" class="lg:col-span-2 weather-advice-card p-6 rounded-lg"></div>
                    </div>

                    <!-- Row 2: Tomorrow's Forecast (Full Width) -->
                    <div id="tomorrow-forecast-card" class="weather-card"></div>

                    <!-- Row 3: Location and Rain -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div id="location-crop-card" class="weather-card"></div>
                        <div id="rain-forecast-card" class="weather-card"></div>
                    </div>
                </div>
            </div>`;
    };
    
    const initializeWeather = async () => {
        const loader = document.getElementById('weather-loader');
        const errorContainer = document.getElementById('weather-error');
        const dataView = document.getElementById('weather-data-view');
        
        if (!OPENWEATHER_API_KEY) {
            loader.classList.add('hidden');
            errorContainer.classList.remove('hidden');
            errorContainer.innerHTML = `<h4 data-key="weather_error_apikey_title">API Key Missing</h4><p data-key="weather_error_apikey_desc">Please add your OpenWeatherMap API key.</p>`;
            translatePage();
            return;
        }
        if (!GEMINI_API_KEY) {
            loader.classList.add('hidden');
            errorContainer.classList.remove('hidden');
            errorContainer.innerHTML = `<h4 data-key="weather_error_gemini_title">Google AI Key Missing</h4><p data-key="weather_error_gemini_desc">Please add your Google AI API key for smart features.</p>`;
            translatePage();
            return;
        }

        try {
            const position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000 });
            });
            
            const { latitude, longitude } = position.coords;

            const [weatherResponse, forecastResponse, locationResponse] = await Promise.all([
                fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${OPENWEATHER_API_KEY}&units=metric`),
                fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${OPENWEATHER_API_KEY}&units=metric`),
                fetch(`https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=${OPENWEATHER_API_KEY}`)
            ]);

            if (!weatherResponse.ok) throw new Error(`Weather API error: ${weatherResponse.statusText}`);
            if (!forecastResponse.ok) throw new Error(`Forecast API error: ${forecastResponse.statusText}`);
            if (!locationResponse.ok) throw new Error(`Location API error: ${locationResponse.statusText}`);

            const weatherData = await weatherResponse.json();
            const forecastData = await forecastResponse.json();
            const locationData = (await locationResponse.json())[0];

            const tomorrow = forecastData.list[8];

            const advicePrompt = `Act as an expert agricultural advisor for an Indian farmer. Based on this weather data for today and tomorrow, provide a JSON response. Today's weather: temperature ${weatherData.main.temp}°C, humidity ${weatherData.main.humidity}%, weather is '${weatherData.weather[0].description}'. Tomorrow's forecast: temperature will be around ${tomorrow.main.temp}°C, with '${tomorrow.weather[0].description}'. The JSON response MUST follow this exact schema: { "watering_advice": "string", "crop_protection_advice": "string", "harvesting_advice": "string", "tomorrow_summary": "string" }`;
            const cropPrompt = `Based on the location of ${locationData.name}, ${locationData.state}, India, a current temperature of ${weatherData.main.temp}°C, and humidity of ${weatherData.main.humidity}%, suggest three crops that are well-suited for planting in this climate. Provide the response as a valid JSON object with a single key 'suited_crops' which is an array of strings. Example: { "suited_crops": ["Wheat", "Rice", "Mustard"] }`;

            const [aiAdvice, cropAdvice] = await Promise.all([
                fetchAIData(GEMINI_API_KEY, advicePrompt),
                fetchAIData(GEMINI_API_KEY, cropPrompt)
            ]);

            displayWeatherData(weatherData, forecastData, locationData, aiAdvice, cropAdvice);
            loader.classList.add('hidden');
            dataView.classList.remove('hidden');

        } catch (error) {
            console.error("Weather feature error:", error);
            loader.classList.add('hidden');
            errorContainer.classList.remove('hidden');
            let errorMessage = error.message;
            if (error.code === 1) errorMessage = "Please allow location access to get weather reports.";
            if (error.code === 2) errorMessage = "Location information is unavailable.";
            if (error.code === 3) errorMessage = "Location request timed out.";
            errorContainer.innerHTML = `<h4>Error</h4><p>${errorMessage}</p>`;
        }
    };
    
    const fetchAIData = async (apiKey, prompt) => {
        try {
            const geminiApiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;
            const requestBody = { contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json" } };
            const response = await fetch(geminiApiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(requestBody) });
            if (!response.ok) return null;
            const data = await response.json();
            return JSON.parse(data.candidates?.[0]?.content?.parts?.[0]?.text);
        } catch (err) {
            console.warn("AI data fetch failed:", err);
            return null;
        }
    };

    const displayWeatherData = (weatherData, forecastData, locationData, aiAdvice, cropAdvice) => {
        const currentCard = document.getElementById('current-weather-card');
        const advisoryCard = document.getElementById('ai-advisory-card');
        const tomorrowCard = document.getElementById('tomorrow-forecast-card');
        const locationCropCard = document.getElementById('location-crop-card');
        const rainCard = document.getElementById('rain-forecast-card');

        const safeAiAdvice = aiAdvice || { watering_advice: "AI advice currently unavailable.", crop_protection_advice: "Please monitor crops manually.", harvesting_advice: "Plan based on local conditions.", tomorrow_summary: "N/A" };
        const safeCropAdvice = cropAdvice || { suited_crops: ["Not available"] };
        
        currentCard.innerHTML = `
            <img src="https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png" alt="${weatherData.weather[0].description}" class="weather-icon -mt-4 -mb-2">
            <p class="text-6xl font-bold">${Math.round(weatherData.main.temp)}°C</p>
            <p class="text-lg capitalize">${weatherData.weather[0].description}</p>
            <p class="text-sm text-gray-500" data-key="weather_humidity">Humidity: ${weatherData.main.humidity}%</p>
        `;

        advisoryCard.innerHTML = `
            <h4 class="text-xl font-bold mb-3" data-key="weather_ai_title">🤖 AI Farming Advice</h4>
            <div class="space-y-3 text-sm">
                <p><strong>💧 <span data-key="weather_advice_watering">Watering:</span></strong> ${safeAiAdvice.watering_advice}</p>
                <p><strong>🐛 <span data-key="weather_advice_protection">Crop Protection:</span></strong> ${safeAiAdvice.crop_protection_advice}</p>
                <p><strong>🌾 <span data-key="weather_advice_harvesting">Harvesting:</span></strong> ${safeAiAdvice.harvesting_advice}</p>
            </div>
        `;

        const tomorrowData = forecastData.list[8];
        tomorrowCard.innerHTML = `
            <h4 class="text-xl font-bold mb-3" data-key="weather_tomorrow_title">Tomorrow's Forecast</h4>
            <div class="flex items-center gap-4">
                <img src="https://openweathermap.org/img/wn/${tomorrowData.weather[0].icon}@2x.png" alt="${tomorrowData.weather[0].description}">
                <div>
                    <p class="text-2xl font-semibold">${Math.round(tomorrowData.main.temp_max)}° / ${Math.round(tomorrowData.main.temp_min)}°C</p>
                    <p class="capitalize text-sm">${tomorrowData.weather[0].description}</p>
                </div>
            </div>
        `;
        
        locationCropCard.innerHTML = `
             <h4 class="text-xl font-bold mb-3" data-key="weather_location_title">Location & Suited Crops</h4>
             <p class="text-sm font-medium" data-key="weather_your_location_is">Your Location:</p>
             <p class="mb-3">📍 ${locationData.name}, ${locationData.state}</p>
             <p class="text-sm font-medium" data-key="weather_suited_crops">Suggested Crops:</p>
             <div class="flex flex-wrap gap-2 mt-1">
                ${safeCropAdvice.suited_crops.map(crop => `<span class="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">${crop}</span>`).join('')}
             </div>
        `;
        
        rainCard.innerHTML = `
            <h4 class="text-xl font-bold mb-3" data-key="weather_rain_title">Rain Forecast</h4>
            <div class="space-y-3 text-sm">
                ${forecastData.list.slice(0, 5).map(item => {
                    const time = new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
                    const pop = Math.round(item.pop * 100);
                    return `
                        <div class="flex items-center justify-between gap-2">
                           <span class="w-1/4">${time}</span>
                           <div class="w-3/4 rain-bar">
                                <div class="rain-bar-fill" style="width: ${pop}%">
                                     ${pop > 10 ? `${pop}%` : ''}
                                </div>
                           </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;

        translatePage();
    };


    // --- PEST DETECTION LOGIC ---
    const renderPestDetection = () => {
        const container = document.getElementById('pest-content');
        container.innerHTML = `
            <div class="rounded-lg border bg-white p-6 shadow-sm">
                <h3 class="text-xl font-bold" data-key="pest_tab_title">Pest Detection</h3>
                <p class="text-sm text-gray-500 mb-4" data-key="pest_tab_subtitle">AI-powered pest and disease identification</p>
                
                <div class="grid grid-cols-1 md:grid-cols-5 gap-6">
                    <!-- Left Side: Upload and Tips -->
                    <div class="md:col-span-2 space-y-6">
                        <!-- Upload Section -->
                        <div class="pest-upload-area rounded-lg p-6 text-center cursor-pointer bg-white" id="pestUploadArea">
                            <div class="pest-upload-icon">📸</div>
                            <h3 class="text-lg font-semibold" data-key="pest_upload_title">Upload Plant Photo</h3>
                            <p class="text-sm text-gray-500" data-key="pest_upload_desc">Drag & drop or click to select an image</p>
                            <button class="mt-4 gradient-primary text-white text-sm font-medium py-2 px-4 rounded-lg" id="pestChoosePhotoButton">Choose Photo</button>
                            <input type="file" id="pestFileInput" class="hidden" accept="image/*">
                        </div>
                        <!-- Image Preview -->
                        <div id="pestPreviewContainer" class="hidden text-center">
                            <img id="pestImagePreview" class="max-w-full h-auto rounded-lg shadow-md mx-auto" alt="Preview">
                            <button class="mt-4 gradient-primary text-white font-medium py-2 px-6 rounded-lg" id="pestAnalyzeButton">Analyze with AI</button>
                        </div>
                        <!-- Tips Section -->
                        <div class="result-card">
                            <h4 data-key="pest_tips_title">📝 Tips for Best Results</h4>
                            <ul class="text-sm text-gray-600 space-y-2">
                               <li data-key="pest_tip_1"><strong>Good Lighting:</strong> Use daylight for clear photos.</li>
                               <li data-key="pest_tip_2"><strong>Clear Focus:</strong> Ensure affected leaves are in focus.</li>
                               <li data-key="pest_tip_3"><strong>Close-up Shots:</strong> Get close to show details of damage.</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Right Side: Loading and Results -->
                    <div class="md:col-span-3">
                        <!-- Loading Section -->
                        <div id="pestLoadingSection" class="hidden text-center p-6 result-card">
                            <div class="spinner"></div>
                            <h3 class="font-semibold text-green-800" data-key="pest_loading_title">Analyzing your crop photo...</h3>
                            <p class="text-sm text-gray-500" data-key="pest_loading_desc">AI is examining the image for pests and diseases.</p>
                        </div>
                        <!-- Analysis Results Section -->
                        <div id="pestAnalysisSection" class="hidden space-y-4">
                             <div id="pestAnalysisResults"></div>
                             <div class="text-center">
                                 <button class="gradient-primary text-white font-medium py-2 px-6 rounded-lg" id="pestAnalyzeAnotherButton">Analyze Another Photo</button>
                             </div>
                        </div>
                    </div>
                </div>
            </div>`;
    };
    
    const initializePestDetection = () => {
        let pestSelectedImage = null;
        
        const uploadArea = document.getElementById('pestUploadArea');
        const fileInput = document.getElementById('pestFileInput');
        const choosePhotoButton = document.getElementById('pestChoosePhotoButton');
        const previewContainer = document.getElementById('pestPreviewContainer');
        const imagePreview = document.getElementById('pestImagePreview');
        const loadingSection = document.getElementById('pestLoadingSection');
        const analysisSection = document.getElementById('pestAnalysisSection');
        const analysisButton = document.getElementById('pestAnalyzeButton');
        const analyzeAnotherButton = document.getElementById('pestAnalyzeAnotherButton');

        const handleFile = (file) => {
            if (!file || !file.type.startsWith('image/')) {
                showMessageModal('Invalid File', 'Please select a valid image file.');
                return;
            }
            pestSelectedImage = file;
            const reader = new FileReader();
            reader.onload = e => {
                imagePreview.src = e.target.result;
                uploadArea.classList.add('hidden');
                previewContainer.classList.remove('hidden');
                analysisSection.classList.add('hidden');
            };
            reader.readAsDataURL(file);
        };
        
        const analyzeImage = async () => {
             if (!GEMINI_API_KEY) {
                showMessageModal('API Key Missing', 'Please add your Google AI API key to script.js to use the AI analysis feature.');
                return;
            }
            if (!pestSelectedImage) {
                showMessageModal('No Image', 'Please select an image first.');
                return;
            }
            loadingSection.classList.remove('hidden');
            analysisSection.classList.add('hidden');
            previewContainer.classList.add('hidden');

            try {
                const base64Image = await fileToBase64(pestSelectedImage);
                const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${GEMINI_API_KEY}`;
                const prompt = `As an agricultural expert AI for Indian farming, analyze this crop image. Provide a valid JSON response ONLY with the following schema: { "plant_identification": "string", "health_status": "string (Healthy, Low-Severity, High-Severity)", "pest_detection": { "has_pests": "boolean", "severity": "string (None, Low, High)", "details": [{ "name": "string", "description": "string" }] }, "disease_detection": { "has_diseases": "boolean", "severity": "string (None, Low, High)", "details": [{ "name": "string", "description": "string" }] }, "treatment_recommendations": { "organic": ["string"], "chemical": ["string"] }, "summary": "string" }`;
                const requestBody = {
                    contents: [{ parts: [{ text: prompt }, { inlineData: { mimeType: pestSelectedImage.type, data: base64Image.split(',')[1] } }] }],
                    generationConfig: { responseMimeType: "application/json" }
                };

                const response = await fetch(GEMINI_API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(requestBody) });
                if (!response.ok) throw new Error(`API Error: ${response.status}`);
                const data = await response.json();
                const analysisText = data.candidates?.[0]?.content?.parts?.[0]?.text;
                if (!analysisText) throw new Error('Invalid API response structure');
                displayAnalysisResults(JSON.parse(analysisText));
            } catch (error) {
                console.error('Analysis error:', error);
                displayErrorMessage('Analysis Failed', error.message);
            } finally {
                loadingSection.classList.add('hidden');
            }
        };
        
        const displayAnalysisResults = (data) => {
            const resultsContainer = document.getElementById('pestAnalysisResults');
            const getSeverityClass = (severity) => (severity?.toLowerCase()?.includes('high') ? 'high-severity' : severity?.toLowerCase()?.includes('low') ? 'low-severity' : 'healthy');
            resultsContainer.innerHTML = `
                <div class="result-summary-card"><h4>Analysis Summary</h4><p>${data.summary || 'Summary not available.'}</p></div>
                <div class="result-card"><h4 class="${getSeverityClass(data.health_status)}">Overall Health: ${data.health_status}</h4><p><strong>Plant Identified as:</strong> ${data.plant_identification || 'Unknown'}</p></div>
                ${data.pest_detection?.has_pests ? `<div class="result-card"><h4 class="high-severity">Pest Detected: ${data.pest_detection.severity} Severity</h4>${data.pest_detection.details.map(p => `<p><strong>${p.name}:</strong> ${p.description}</p>`).join('')}</div>` : ''}
                ${data.disease_detection?.has_diseases ? `<div class="result-card"><h4 class="high-severity">Disease Detected: ${data.disease_detection.severity} Severity</h4>${data.disease_detection.details.map(d => `<p><strong>${d.name}:</strong> ${d.description}</p>`).join('')}</div>` : ''}
                <div class="result-card"><h4>Treatment Plan</h4><div class="section-title">Organic Treatments:</div><ul>${data.treatment_recommendations.organic.map(t => `<li>${t}</li>`).join('')}</ul><div class="section-title">Chemical Treatments:</div><ul>${data.treatment_recommendations.chemical.map(t => `<li>${t}</li>`).join('')}</ul></div>`;
            analysisSection.classList.remove('hidden');
        };
        
        const displayErrorMessage = (title, message) => {
            document.getElementById('pestAnalysisResults').innerHTML = `<div class="error-message"><h4>❌ ${title}</h4><p>${message}</p></div>`;
            analysisSection.classList.remove('hidden');
        };
        
        const resetForNewAnalysis = () => {
            pestSelectedImage = null;
            fileInput.value = '';
            uploadArea.classList.remove('hidden');
            previewContainer.classList.add('hidden');
            analysisSection.classList.add('hidden');
        };

        choosePhotoButton.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', e => handleFile(e.target.files[0]));
        uploadArea.addEventListener('dragover', e => { e.preventDefault(); uploadArea.classList.add('dragover'); });
        uploadArea.addEventListener('dragleave', () => uploadArea.classList.remove('dragover'));
        uploadArea.addEventListener('drop', e => { e.preventDefault(); uploadArea.classList.remove('dragover'); handleFile(e.dataTransfer.files[0]); });
        analysisButton.addEventListener('click', analyzeImage);
        analyzeAnotherButton.addEventListener('click', resetForNewAnalysis);
    };

    // --- CHATBOT LOGIC ---
    const renderChatbot = () => {
        document.getElementById('chatbot-content').innerHTML = `
        <div class="rounded-lg border bg-white shadow-sm h-[70vh] flex flex-col">
            <div class="p-4 border-b">
                <h3 class="text-xl font-bold" data-key="chatbot_title">AI Farming Assistant</h3>
                <p class="text-sm text-gray-500" data-key="chatbot_subtitle">Ask me anything about farming</p>
            </div>
            <div id="chatbot-messages" class="flex-1 p-6 space-y-2 overflow-y-auto">
                <!-- Messages will be injected here -->
            </div>
            <div class="p-4 border-t bg-gray-50">
                <div id="chatbot-input-container" class="flex items-center gap-2">
                    <input type="text" id="chatbot-input" class="flex-1 w-full border-gray-300 rounded-lg shadow-sm focus:ring-primary focus:border-primary" data-key-placeholder="chatbot_placeholder" disabled>
                    <button id="chatbot-send" class="gradient-primary text-white font-medium py-2 px-4 rounded-lg" disabled>Send</button>
                </div>
            </div>
        </div>
        `;
    };

    const initializeChatbot = () => {
        const messagesContainer = document.getElementById('chatbot-messages');
        const inputContainer = document.getElementById('chatbot-input-container');
        const input = document.getElementById('chatbot-input');
        const sendButton = document.getElementById('chatbot-send');
        let chatHistory = [];

        const addMessage = (sender, message, isHtml = false) => {
            const messageWrapper = document.createElement('div');
            messageWrapper.classList.add('chat-message', `chat-message-${sender}`);
            
            const contentElement = document.createElement('div');
            contentElement.classList.add('chat-bubble');
            
            if (isHtml) {
                contentElement.innerHTML = message;
            } else {
                contentElement.textContent = message;
            }

            messageWrapper.appendChild(contentElement);
            messagesContainer.appendChild(messageWrapper);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            return messageWrapper;
        };

        const renderChatOptions = () => {
            const options = [
                { key: 'weather', 'data-key': 'chatbot_option_weather' },
                { key: 'pest', 'data-key': 'chatbot_option_pest' },
                { key: 'crop', 'data-key': 'chatbot_option_crop' },
                { key: 'soil', 'data-key': 'chatbot_option_soil' },
                { key: 'market', 'data-key': 'chatbot_option_market' },
            ];
            const optionsHtml = `
                <div class="chat-options-container flex flex-wrap gap-2 justify-center">
                    ${options.map(opt => `<button class="chat-option-btn" data-option="${opt.key}" data-key="${opt['data-key']}">${translations[opt['data-key']] || opt.key}</button>`).join('')}
                </div>
            `;
            const messageWrapper = addMessage('ai', optionsHtml, true);
            messageWrapper.querySelector('.chat-bubble').style.background = 'transparent';
        };
        
        const displayWelcomeMessage = () => {
            const welcomeKey = 'chatbot_welcome_options';
            const welcomeText = translations[welcomeKey] || "Hello! How can I help you? Please select an option:";
            addMessage('ai', welcomeText);
            renderChatOptions();
        };

        const handleOptionClick = async (e) => {
            if (!e.target.classList.contains('chat-option-btn')) return;

            const optionKey = e.target.dataset.option;
            const optionText = e.target.textContent;
            
            // Remove options
            const optionsContainer = document.querySelector('.chat-options-container');
            if (optionsContainer) {
                optionsContainer.parentElement.parentElement.remove();
            }

            // Show user's choice
            addMessage('user', optionText);
            
            // Enable text input
            input.disabled = false;
            sendButton.disabled = false;
            input.focus();

            // Show typing indicator and get AI response
            const typingIndicator = addMessage('ai', '<div class="typing-indicator"><span></span><span></span><span></span></div>', true);
            const responseKey = `chatbot_response_${optionKey}`;
            const responseText = translations[responseKey] || `You've selected ${optionText}. How can I help with that?`;
            
            setTimeout(() => {
                typingIndicator.remove();
                addMessage('ai', responseText);
                chatHistory.push({ user: optionText, ai: responseText });
            }, 1000);
        };
        
        messagesContainer.addEventListener('click', handleOptionClick);

        const handleSend = async () => {
            const userMessage = input.value.trim();
            if (!userMessage) return;
            
            addMessage('user', userMessage);
            input.value = '';
            input.disabled = true;
            sendButton.disabled = true;

            const typingIndicator = addMessage('ai', '<div class="typing-indicator"><span></span><span></span><span></span></div>', true);

            if (!GEMINI_API_KEY) {
                const errorKey = 'chatbot_error_apikey';
                const errorText = translations[errorKey] || "AI Chatbot is unavailable. Please configure the API Key in script.js.";
                typingIndicator.querySelector('.chat-bubble').innerHTML = errorText;
                input.disabled = false;
                sendButton.disabled = false;
                return;
            }

            try {
                const prompt = `You are "Kisan Saathi," an expert AI agricultural advisor for Indian farmers. Provide concise, helpful, and easy-to-understand advice. Previous conversation: ${JSON.stringify(chatHistory.slice(-2))}. User's new question: "${userMessage}"`;
                
                const geminiApiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${GEMINI_API_KEY}`;
                const requestBody = { contents: [{ parts: [{ text: prompt }] }] };

                const response = await fetch(geminiApiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(requestBody) });

                if (!response.ok) {
                    throw new Error(`API Error: ${response.statusText}`);
                }

                const data = await response.json();
                const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
                
                typingIndicator.remove();
                
                if (aiResponse) {
                    addMessage('ai', aiResponse);
                    chatHistory.push({user: userMessage, ai: aiResponse});
                } else {
                    addMessage('ai', 'Sorry, I could not process your request.');
                }

            } catch (error) {
                 typingIndicator.remove();
                 addMessage('ai', `An error occurred: ${error.message}`);
                 console.error("Chatbot error:", error);
            } finally {
                 input.disabled = false;
                 sendButton.disabled = false;
                 input.focus();
            }
        };

        sendButton.addEventListener('click', handleSend);
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSend();
            }
        });
        
        displayWelcomeMessage();
    };


    // --- UTILITY & HELPER FUNCTIONS ---
    const showMessageModal = (title, message) => {
        const modal = document.getElementById('messageModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalMessage = document.getElementById('modalMessage');
        if(modal && modalTitle && modalMessage) {
            modalTitle.textContent = title;
            modalMessage.textContent = message;
            modal.style.display = 'flex';
        }
    };
    
    const fileToBase64 = (file) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
        reader.readAsDataURL(file);
    });
    
    // --- MULTILINGUAL SUPPORT ---
    const langBtnEn = document.getElementById('lang-btn-en');
    const langBtnHi = document.getElementById('lang-btn-hi');
    const langBtnEnDash = document.getElementById('lang-btn-en-dash');
    const langBtnHiDash = document.getElementById('lang-btn-hi-dash');
    let currentLanguage = 'en';
    let translations = {};

    const fetchTranslations = async (lang) => {
        try {
            const response = await fetch(`./${lang}.json`);
            if (!response.ok) {
                console.error(`Could not load translation file: ${lang}.json`);
                return;
            }
            translations = await response.json();
            translatePage();
        } catch (error) {
            console.error('Error fetching translations:', error);
        }
    };

    const translatePage = () => {
        document.querySelectorAll('[data-key]').forEach(element => {
            const key = element.getAttribute('data-key');
            if (translations[key]) {
                const textSpan = element.querySelector('span.hidden.sm\\:inline');
                if (textSpan) {
                     textSpan.textContent = translations[key];
                } else {
                     element.innerHTML = translations[key];
                }
            }
        });
         document.querySelectorAll('[data-key-placeholder]').forEach(element => {
            const key = element.getAttribute('data-key-placeholder');
            if (translations[key]) {
                element.placeholder = translations[key];
            }
        });
    };
    
    const setLanguage = (lang) => {
        currentLanguage = lang;
        fetchTranslations(lang);

        if (lang === 'hi') {
            langBtnHi.classList.add('active');
            langBtnEn.classList.remove('active');
            langBtnHiDash.classList.add('active');
            langBtnEnDash.classList.remove('active');
        } else {
            langBtnEn.classList.add('active');
            langBtnHi.classList.remove('active');
            langBtnEnDash.classList.add('active');
            langBtnHiDash.classList.remove('active');
        }
    };

    langBtnEn.addEventListener('click', () => setLanguage('en'));
    langBtnHi.addEventListener('click', () => setLanguage('hi'));
    langBtnEnDash.addEventListener('click', () => setLanguage('en'));
    langBtnHiDash.addEventListener('click', () => setLanguage('hi'));

    // --- Initial Setup ---
    const initialize = () => {
        renderFeatures();
        renderOverview();
        renderProfile();
        renderWeather();
        renderMarket();
        renderAdvisory();
        renderPestDetection();
        renderChatbot();
        updateTabs();
        setLanguage('en'); // Set initial language

        openDashboardButtons.forEach(btn => btn.addEventListener('click', showDashboard));
        backToHomeButton.addEventListener('click', showLandingPage);
        tabButtons.forEach(button => button.addEventListener('click', handleTabClick));
        
        const modalCloseButton = document.getElementById('modal-close-btn');
        if(modalCloseButton) {
            modalCloseButton.addEventListener('click', () => {
                document.getElementById('messageModal').style.display = 'none';
            });
        }
    };

    initialize();
});
