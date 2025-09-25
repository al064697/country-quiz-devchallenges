/**
 * Servicio para manejar las llamadas a la API de países REST Countries
 * 
 * API Documentation: https://restcountries.com/
 * Rate Limiting: No específico, uso responsable recomendado
 * CORS: Habilitado para uso desde navegador
 */

const API_BASE_URL = 'https://restcountries.com/v3.1';

/**
 * Fallback con países básicos si la API falla
 */
const getBasicCountries = () => {
  return [
    { name: { common: "Brazil" }, capital: ["Brasília"], population: 215313498, region: "Americas", flags: { png: "https://flagcdn.com/w320/br.png" } },
    { name: { common: "United States" }, capital: ["Washington, D.C."], population: 331002651, region: "Americas", flags: { png: "https://flagcdn.com/w320/us.png" } },
    { name: { common: "China" }, capital: ["Beijing"], population: 1439323776, region: "Asia", flags: { png: "https://flagcdn.com/w320/cn.png" } },
    { name: { common: "Japan" }, capital: ["Tokyo"], population: 125836021, region: "Asia", flags: { png: "https://flagcdn.com/w320/jp.png" } },
    { name: { common: "Germany" }, capital: ["Berlin"], population: 83783942, region: "Europe", flags: { png: "https://flagcdn.com/w320/de.png" } },
    { name: { common: "France" }, capital: ["Paris"], population: 65273511, region: "Europe", flags: { png: "https://flagcdn.com/w320/fr.png" } },
    { name: { common: "United Kingdom" }, capital: ["London"], population: 67886011, region: "Europe", flags: { png: "https://flagcdn.com/w320/gb.png" } },
    { name: { common: "Italy" }, capital: ["Rome"], population: 60461826, region: "Europe", flags: { png: "https://flagcdn.com/w320/it.png" } },
    { name: { common: "Canada" }, capital: ["Ottawa"], population: 38005238, region: "Americas", flags: { png: "https://flagcdn.com/w320/ca.png" } },
    { name: { common: "Australia" }, capital: ["Canberra"], population: 25499884, region: "Oceania", flags: { png: "https://flagcdn.com/w320/au.png" } },
    { name: { common: "India" }, capital: ["New Delhi"], population: 1380004385, region: "Asia", flags: { png: "https://flagcdn.com/w320/in.png" } },
    { name: { common: "Russia" }, capital: ["Moscow"], population: 145934462, region: "Europe", flags: { png: "https://flagcdn.com/w320/ru.png" } },
    { name: { common: "Mexico" }, capital: ["Mexico City"], population: 128932753, region: "Americas", flags: { png: "https://flagcdn.com/w320/mx.png" } },
    { name: { common: "Argentina" }, capital: ["Buenos Aires"], population: 45195774, region: "Americas", flags: { png: "https://flagcdn.com/w320/ar.png" } },
    { name: { common: "South Africa" }, capital: ["Cape Town"], population: 59308690, region: "Africa", flags: { png: "https://flagcdn.com/w320/za.png" } },
    { name: { common: "Egypt" }, capital: ["Cairo"], population: 102334404, region: "Africa", flags: { png: "https://flagcdn.com/w320/eg.png" } },
    { name: { common: "Spain" }, capital: ["Madrid"], population: 47351567, region: "Europe", flags: { png: "https://flagcdn.com/w320/es.png" } },
    { name: { common: "Thailand" }, capital: ["Bangkok"], population: 69799978, region: "Asia", flags: { png: "https://flagcdn.com/w320/th.png" } },
    { name: { common: "Turkey" }, capital: ["Ankara"], population: 84339067, region: "Asia", flags: { png: "https://flagcdn.com/w320/tr.png" } },
    { name: { common: "Colombia" }, capital: ["Bogotá"], population: 50882891, region: "Americas", flags: { png: "https://flagcdn.com/w320/co.png" } }
  ];
};

/**
 * Obtiene todos los países con los campos necesarios
 * @returns {Promise<Array>} Lista de países
 */
export const fetchAllCountries = async () => {
  try {
    // Crear una promesa con timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 segundos timeout
    
    const response = await fetch(
      `${API_BASE_URL}/all?fields=name,capital,population,region,flags`,
      { signal: controller.signal }
    );
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const countries = await response.json();
    
    // Filtrar países sin datos esenciales (filtro más permisivo)
    const validCountries = countries.filter(country => 
      country.name?.common && 
      country.flags?.png
    );
    
    console.log(`Países cargados: ${validCountries.length}`);
    return validCountries;
  } catch (error) {
    console.error('Error al cargar países desde API:', error);
    
    // Usar fallback con países básicos
    console.log('Usando datos de respaldo...');
    const fallbackCountries = getBasicCountries();
    return fallbackCountries;
  }
};

/**
 * Obtiene información detallada de un país específico
 * @param {string} countryCode - Código del país
 * @returns {Promise<Object>} Información del país
 */
export const fetchCountryByCode = async (countryCode) => {
  try {
    const response = await fetch(`${API_BASE_URL}/alpha/${countryCode}`);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error al cargar país ${countryCode}:`, error);
    throw error;
  }
};

/**
 * Obtiene países de una región específica
 * @param {string} region - Nombre de la región
 * @returns {Promise<Array>} Países de la región
 */
export const fetchCountriesByRegion = async (region) => {
  try {
    const response = await fetch(`${API_BASE_URL}/region/${region}`);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error al cargar región ${region}:`, error);
    throw error;
  }
};