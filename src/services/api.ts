import type { Country } from '../types/country';

const BASE_URL = 'https://restcountries.com/v3.1';

export class CountriesAPI {
  private static async fetchWithErrorHandling<T>(url: string): Promise<T> {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API fetch error:', error);
      throw error;
    }
  }

  static async getAllCountries(): Promise<Country[]> {
    // Fetch all countries - the API doesn't consistently support fields parameter
    return this.fetchWithErrorHandling<Country[]>(
      `${BASE_URL}/independent?status=true`
    );
  }

  static async getCountryByCode(code: string): Promise<Country> {
    const countries = await this.fetchWithErrorHandling<Country[]>(
      `${BASE_URL}/alpha/${code}`
    );
    if (!countries[0]) {
      throw new Error('Country not found');
    }
    return countries[0];
  }

  static async getCountriesByCodes(codes: string[]): Promise<Country[]> {
    if (codes.length === 0) return [];

    return this.fetchWithErrorHandling<Country[]>(
      `${BASE_URL}/alpha?codes=${codes.join(',')}`
    );
  }

  static async searchCountries(query: string): Promise<Country[]> {
    return this.fetchWithErrorHandling<Country[]>(
      `${BASE_URL}/name/${query}`
    );
  }

  static async getCountriesByRegion(region: string): Promise<Country[]> {
    return this.fetchWithErrorHandling<Country[]>(
      `${BASE_URL}/region/${region}`
    );
  }
}
