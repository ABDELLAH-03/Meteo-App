import { useState, useEffect } from 'react';
import"./index.css"
import {
  Search,
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  Wind,
  Droplets,
  Thermometer,
  Gauge,
  Eye,
  MapPin,
  Calendar,
  RefreshCw,
  Menu,
  X,
  CloudSun,
  CloudLightning,
  Sunrise,
  Sunset,
  Navigation,
  ThermometerSun,
  ChevronRight,
  Star,
  History
} from 'lucide-react';

function App() {
  // States
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState('metric');
  const [recentCities, setRecentCities] = useState(['London', 'Paris', 'Tokyo', 'New York']);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('current');
  const [favorites, setFavorites] = useState(['Paris', 'Tokyo']);

  // Popular cities
  const popularCities = [
    'London', 'Paris', 'New York', 'Tokyo',
    'Dubai', 'Sydney', 'Berlin', 'Madrid',
    'Rome', 'Moscow', 'Cairo', 'Mumbai'
  ];

  // Fetch weather data
  const fetchWeather = async (cityName) => {
    if (!cityName.trim()) return;

    setLoading(true);
    setError('');

    try {
      // Fetch current weather
      const weatherResponse = await fetch(
        `http://localhost:3001/api/weather/current?city=${cityName}&units=${unit}`
      );

      if (!weatherResponse.ok) {
        throw new Error('City not found or server error');
      }

      const weatherResult = await weatherResponse.json();

      if (weatherResult.success) {
        setWeatherData(weatherResult.data);

        // Update recent cities
        if (!recentCities.includes(cityName)) {
          setRecentCities(prev => [cityName, ...prev.slice(0, 4)]);
        }

        // Fetch forecast data
        const forecastResponse = await fetch(
          `http://localhost:3001/api/weather/forecast?city=${cityName}&units=${unit}`
        );

        if (forecastResponse.ok) {
          const forecastResult = await forecastResponse.json();
          if (forecastResult.success) {
            setForecastData(forecastResult.data);
          }
        }
      } else {
        throw new Error(weatherResult.error || 'Failed to fetch weather data');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching weather:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
    }
  };

  // Handle city click
  const handleCityClick = (cityName) => {
    setCity(cityName);
    fetchWeather(cityName);
    setSidebarOpen(false);
  };

  // Handle unit change
  const handleUnitChange = (newUnit) => {
    setUnit(newUnit);
    if (weatherData) {
      fetchWeather(weatherData.city.name);
    }
  };

  // Refresh weather
  const handleRefresh = () => {
    if (weatherData) {
      fetchWeather(weatherData.city.name);
    }
  };

  // Toggle favorite
  const toggleFavorite = (cityName) => {
    setFavorites(prev =>
      prev.includes(cityName)
        ? prev.filter(c => c !== cityName)
        : [...prev, cityName]
    );
  };

  // Get weather icon
  const getWeatherIcon = (condition, size = "h-12 w-12") => {
    const conditionLower = condition.toLowerCase();

    const iconClasses = `${size} transition-all duration-300`;

    if (conditionLower.includes('clear'))
      return <Sun className={`${iconClasses} text-pink-300 drop-shadow-lg`} />;
    if (conditionLower.includes('cloud'))
      return <Cloud className={`${iconClasses} text-gray-400 drop-shadow-lg`} />;
    if (conditionLower.includes('rain'))
      return <CloudRain className={`${iconClasses} text-pink-400 drop-shadow-lg`} />;
    if (conditionLower.includes('snow'))
      return <CloudSnow className={`${iconClasses} text-gray-300 drop-shadow-lg`} />;
    if (conditionLower.includes('thunder'))
      return <CloudLightning className={`${iconClasses} text-pink-500 drop-shadow-lg`} />;
    if (conditionLower.includes('drizzle'))
      return <CloudRain className={`${iconClasses} text-pink-300 drop-shadow-lg`} />;

    return <CloudSun className={`${iconClasses} text-gray-300 drop-shadow-lg`} />;
  };

  // Format date
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Format time
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get temperature unit
  const getTempUnit = () => {
    return unit === 'metric' ? '°C' : unit === 'imperial' ? '°F' : 'K';
  };

  // Get wind unit
  const getWindUnit = () => {
    return unit === 'metric' ? 'm/s' : unit === 'imperial' ? 'mph' : 'm/s';
  };

  // Initial load
  useEffect(() => {
    fetchWeather('London');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-gradient-to-b from-gray-900 to-pink-900 text-white transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full p-6">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-pink-500 rounded-lg">
                <Cloud className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold">METEO Menu</h2>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Favorites Section */}
          <div className="mb-8">
            <h3 className="flex items-center text-sm font-semibold text-pink-300 mb-4">
              <Star className="h-4 w-4 mr-2" />
              FAVORITE CITIES
            </h3>
            <div className="space-y-2">
              {favorites.map((cityName, index) => (
                <button
                  key={index}
                  onClick={() => handleCityClick(cityName)}
                  className="flex items-center justify-between w-full p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-all group"
                >
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-3 text-pink-400" />
                    <span className="font-medium">{cityName}</span>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          {/* Recent Cities */}
          <div className="mb-8">
            <h3 className="flex items-center text-sm font-semibold text-pink-300 mb-4">
              <History className="h-4 w-4 mr-2" />
              RECENT CITIES
            </h3>
            <div className="space-y-2">
              {recentCities.map((cityName, index) => (
                <button
                  key={index}
                  onClick={() => handleCityClick(cityName)}
                  className="flex items-center justify-between w-full p-3 rounded-lg bg-gray-800/30 hover:bg-gray-800/70 transition-all group"
                >
                  <span className="font-medium">{cityName}</span>
                  <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          {/* Units */}
          <div className="mb-8">
            <h3 className="flex items-center text-sm font-semibold text-pink-300 mb-4">
              <Thermometer className="h-4 w-4 mr-2" />
              TEMPERATURE UNIT
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleUnitChange('metric')}
                className={`p-3 rounded-lg text-center transition-all ${unit === 'metric' ? 'bg-pink-600 text-white' : 'bg-gray-800/50 hover:bg-gray-800'}`}
              >
                °C
              </button>
              <button
                onClick={() => handleUnitChange('imperial')}
                className={`p-3 rounded-lg text-center transition-all ${unit === 'imperial' ? 'bg-pink-600 text-white' : 'bg-gray-800/50 hover:bg-gray-800'}`}
              >
                °F
              </button>
              <button
                onClick={() => handleUnitChange('standard')}
                className={`p-3 rounded-lg text-center transition-all ${unit === 'standard' ? 'bg-pink-600 text-white' : 'bg-gray-800/50 hover:bg-gray-800'}`}
              >
                K
              </button>
            </div>
          </div>

          {/* Popular Cities */}
          <div className="flex-1">
            <h3 className="flex items-center text-sm font-semibold text-pink-300 mb-4">
              <MapPin className="h-4 w-4 mr-2" />
              POPULAR CITIES
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {popularCities.map((cityName, index) => (
                <button
                  key={index}
                  onClick={() => handleCityClick(cityName)}
                  className="p-3 rounded-lg bg-gray-800/30 hover:bg-pink-700/30 hover:scale-105 transition-all text-center text-sm"
                >
                  {cityName}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-80' : 'ml-0'}`}>
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-gray-200">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-3 rounded-xl bg-gradient-to-r from-pink-500 to-pink-600 text-white hover:from-pink-600 hover:to-pink-700 transition-all shadow-lg"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div className="text-center">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-gray-600 bg-clip-text text-transparent">
                  🌤️ METEO Weather
                </h1>
                <p className="text-gray-500 text-sm mt-1">Real-time weather updates</p>
              </div>

              <button
                onClick={handleRefresh}
                disabled={loading}
                className={`p-3 rounded-xl ${loading ? 'bg-gray-300' : 'bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700'} text-white transition-all shadow-lg ${loading ? 'animate-spin' : ''}`}
              >
                <RefreshCw className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-8">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-10">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Search for a city (e.g., London, Tokyo, Paris)..."
                  className="w-full pl-14 pr-32 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:border-pink-400 focus:ring-4 focus:ring-pink-100 outline-none transition-all shadow-lg"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2.5 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-xl hover:from-pink-600 hover:to-pink-700 disabled:opacity-50 transition-all font-semibold shadow-lg"
                >
                  {loading ? 'Searching...' : 'Search'}
                </button>
              </div>
            </form>

            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 flex items-center">
                <div className="mr-3">⚠️</div>
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Tabs */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="inline-flex rounded-2xl bg-gray-100 p-1">
              <button
                onClick={() => setActiveTab('current')}
                className={`px-8 py-3 rounded-xl font-semibold transition-all flex items-center ${activeTab === 'current' ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg' : 'text-gray-600 hover:text-pink-600'}`}
              >
                <Sun className={`h-5 w-5 mr-2 ${activeTab === 'current' ? 'text-white' : 'text-gray-500'}`} />
                Current Weather
              </button>
              <button
                onClick={() => setActiveTab('forecast')}
                className={`px-8 py-3 rounded-xl font-semibold transition-all flex items-center ${activeTab === 'forecast' ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg' : 'text-gray-600 hover:text-pink-600'}`}
              >
                <Calendar className={`h-5 w-5 mr-2 ${activeTab === 'forecast' ? 'text-white' : 'text-gray-500'}`} />
                5-Day Forecast
              </button>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-pink-500 mb-4"></div>
              <p className="text-gray-600 font-medium">Loading weather data...</p>
            </div>
          )}

          {/* Current Weather */}
          {!loading && weatherData && activeTab === 'current' && (
            <div className="max-w-6xl mx-auto">
              {/* Location and Favorite */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="flex items-center mb-2">
                    <MapPin className="h-6 w-6 text-pink-500 mr-3" />
                    <h2 className="text-3xl font-bold text-gray-800">
                      {weatherData.city.name}, {weatherData.city.country}
                    </h2>
                  </div>
                  <p className="text-gray-500">{formatDate(weatherData.timestamp)}</p>
                </div>
                <button
                  onClick={() => toggleFavorite(weatherData.city.name)}
                  className="p-3 rounded-xl bg-gradient-to-r from-gray-100 to-gray-200 hover:from-pink-50 hover:to-pink-100 transition-all"
                >
                  <Star className={`h-6 w-6 ${favorites.includes(weatherData.city.name) ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`} />
                </button>
              </div>

              {/* Main Weather Card */}
              <div className="grid lg:grid-cols-3 gap-8 mb-8">
                {/* Temperature Card */}
                <div className="lg:col-span-2 bg-gradient-to-br from-pink-500 to-pink-600 rounded-3xl p-8 text-white shadow-2xl">
                  <div className="flex flex-col md:flex-row items-center justify-between">
                    <div className="text-center md:text-left mb-6 md:mb-0">
                      <div className="flex items-center justify-center md:justify-start mb-4">
                        {getWeatherIcon(weatherData.weather.main, "h-20 w-20")}
                        <span className="ml-4 text-2xl font-semibold capitalize">
                          {weatherData.weather.description}
                        </span>
                      </div>
                      <div className="flex items-baseline mb-2">
                        <span className="text-7xl font-bold">
                          {weatherData.weather.temperature.current}
                        </span>
                        <span className="text-3xl ml-2">{getTempUnit()}</span>
                      </div>
                      <p className="text-xl opacity-90">
                        Feels like {weatherData.weather.temperature.feels_like}{getTempUnit()}
                      </p>
                    </div>

                    <div className="text-center md:text-right">
                      <div className="flex items-center justify-center md:justify-end mb-4 space-x-6">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-pink-200">↓</div>
                          <div className="text-xl font-semibold">{weatherData.weather.temperature.min}{getTempUnit()}</div>
                          <div className="text-sm opacity-80">Min</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-pink-200">↑</div>
                          <div className="text-xl font-semibold">{weatherData.weather.temperature.max}{getTempUnit()}</div>
                          <div className="text-sm opacity-80">Max</div>
                        </div>
                      </div>
                      <div className="text-sm opacity-90">
                        Updated: {formatTime(weatherData.timestamp)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sunrise/Sunset Card */}
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-3xl p-8 text-white shadow-2xl">
                  <h3 className="text-xl font-semibold mb-6 flex items-center">
                    <Sunrise className="h-5 w-5 mr-2 text-pink-300" />
                    Sun Times
                  </h3>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl">
                      <div className="flex items-center">
                        <Sunrise className="h-6 w-6 mr-4 text-pink-300" />
                        <div>
                          <div className="text-sm text-gray-300">Sunrise</div>
                          <div className="text-xl font-bold">
                            {formatTime(weatherData.weather.sunrise * 1000)}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl">
                      <div className="flex items-center">
                        <Sunset className="h-6 w-6 mr-4 text-pink-300" />
                        <div>
                          <div className="text-sm text-gray-300">Sunset</div>
                          <div className="text-xl font-bold">
                            {formatTime(weatherData.weather.sunset * 1000)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Weather Details Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Wind */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-pink-50 rounded-xl mr-4">
                      <Wind className="h-6 w-6 text-pink-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-700">Wind</h4>
                      <p className="text-2xl font-bold text-gray-800">
                        {weatherData.weather.wind.speed} <span className="text-lg">{getWindUnit()}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Direction</span>
                    <div className="flex items-center">
                      <Navigation className="h-4 w-4 mr-2 text-gray-400" />
                      <span className="font-medium">{weatherData.weather.wind.direction}°</span>
                    </div>
                  </div>
                </div>

                {/* Humidity */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-pink-50 rounded-xl mr-4">
                      <Droplets className="h-6 w-6 text-pink-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-700">Humidity</h4>
                      <p className="text-2xl font-bold text-gray-800">
                        {weatherData.weather.humidity}<span className="text-lg">%</span>
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-pink-400 to-pink-500 h-2 rounded-full"
                      style={{ width: `${Math.min(weatherData.weather.humidity, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Pressure */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-pink-50 rounded-xl mr-4">
                      <Gauge className="h-6 w-6 text-pink-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-700">Pressure</h4>
                      <p className="text-2xl font-bold text-gray-800">
                        {weatherData.weather.pressure}<span className="text-lg"> hPa</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">Atmospheric pressure</div>
                </div>

                {/* Visibility */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-pink-50 rounded-xl mr-4">
                      <Eye className="h-6 w-6 text-pink-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-700">Visibility</h4>
                      <p className="text-2xl font-bold text-gray-800">
                        {(weatherData.weather.visibility / 1000).toFixed(1)}<span className="text-lg"> km</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">Clear visibility range</div>
                </div>

                {/* Cloudiness */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-pink-50 rounded-xl mr-4">
                      <Cloud className="h-6 w-6 text-pink-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-700">Cloudiness</h4>
                      <p className="text-2xl font-bold text-gray-800">
                        {weatherData.weather.clouds}<span className="text-lg">%</span>
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-gray-400 to-gray-500 h-2 rounded-full"
                      style={{ width: `${weatherData.weather.clouds}%` }}
                    ></div>
                  </div>
                </div>

                {/* Feels Like */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-pink-50 rounded-xl mr-4">
                      <ThermometerSun className="h-6 w-6 text-pink-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-700">Feels Like</h4>
                      <p className="text-2xl font-bold text-gray-800">
                        {weatherData.weather.temperature.feels_like}{getTempUnit()}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">Perceived temperature</div>
                </div>
              </div>
            </div>
          )}

          {/* Forecast Tab */}
          {!loading && forecastData && activeTab === 'forecast' && (
            <div className="max-w-6xl mx-auto">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  5-Day Forecast for {forecastData.city.name}
                </h2>
                <p className="text-gray-500">Updated hourly forecasts for the next 5 days</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
                {forecastData.forecast.map((day, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-b from-white to-gray-50 rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all transform hover:-translate-y-1"
                  >
                    <h3 className="font-bold text-gray-700 mb-4 text-center">
                      {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                    </h3>
                    <div className="text-center mb-4">
                      <div className="inline-block">
                        {getWeatherIcon(day.mainWeather.main, "h-16 w-16")}
                      </div>
                      <p className="text-gray-600 text-sm capitalize mt-2">
                        {day.mainWeather.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gradient-to-r from-pink-50 to-pink-100 rounded-xl">
                        <span className="text-gray-600 font-medium">High</span>
                        <span className="text-xl font-bold text-pink-600">
                          {day.temperature.max}{getTempUnit()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                        <span className="text-gray-600 font-medium">Low</span>
                        <span className="text-xl font-bold text-gray-600">
                          {day.temperature.min}{getTempUnit()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-600 text-sm">Humidity</span>
                        <span className="font-semibold text-gray-700">{day.humidity}%</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-600 text-sm">Wind</span>
                        <span className="font-semibold text-gray-700">{day.windSpeed} {getWindUnit()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No Data State */}
          {!loading && !weatherData && !error && (
            <div className="max-w-2xl mx-auto text-center py-20">
              <div className="inline-block p-8 bg-gradient-to-br from-pink-50 to-pink-100 rounded-3xl mb-8">
                <CloudSun className="h-24 w-24 text-pink-400 mx-auto" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Welcome to METEO Weather
              </h2>
              <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
                Search for any city to get real-time weather updates and 5-day forecasts
              </p>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="font-semibold text-gray-700 mb-6">Try these popular cities:</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                  {popularCities.slice(0, 6).map((cityName, index) => (
                    <button
                      key={index}
                      onClick={() => handleCityClick(cityName)}
                      className="py-3 px-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-xl hover:from-pink-600 hover:to-pink-700 transition-all font-medium shadow-lg"
                    >
                      {cityName}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="mt-12 py-6 border-t border-gray-200">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-4 md:mb-0">
                <div className="flex items-center">
                  <div className="p-2 bg-gradient-to-r from-pink-500 to-pink-600 rounded-lg mr-3">
                    <Cloud className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-bold text-gray-800">METEO Weather</span>
                </div>
                <p className="text-gray-500 text-sm mt-1">Real-time weather data powered by OpenWeatherMap</p>
              </div>
              <div className="text-gray-500 text-sm">
                © {new Date().getFullYear()} METEO App. All weather data is for demonstration purposes.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;