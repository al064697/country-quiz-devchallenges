/**
 * Servicio para manejar las llamadas a la API de países REST Countries
 * 
 * API Documentation: https://restcountries.com/
 * Rate Limiting: No específico, uso responsable recomendado
 * CORS: Habilitado para uso desde navegador
 */

const API_BASE_URL = 'https://restcountries.com/v3.1';

/**
 * Obtiene todos los países con los campos necesarios
 * @returns {Promise<Array>} Lista de países
 */
export const fetchAllCountries = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/all?fields=name,capital,population,region,subregion,flags,currencies,languages,area,borders`
    );
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const countries = await response.json();
    
    // Filtrar países sin datos esenciales
    const validCountries = countries.filter(country => 
      country.name?.common && 
      country.flags?.png && 
      country.capital?.[0] &&
      country.population &&
      country.region
    );
    
    return validCountries;
  } catch (error) {
    console.error('Error al cargar países:', error);
    throw new Error('No se pudieron cargar los datos de los países. Por favor, revisa tu conexión a internet.');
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