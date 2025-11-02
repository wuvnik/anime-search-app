import type { SearchResponse, AnimeDetailResponse } from '../types/anime';

const BASE_URL = 'https://api.jikan.moe/v4';

// AbortController map to track and cancel in-flight requests
const abortControllers = new Map<string, AbortController>();

/**
 * Cancel any in-flight request for the given key
 */
const cancelRequest = (key: string) => {
  const controller = abortControllers.get(key);
  if (controller) {
    controller.abort();
    abortControllers.delete(key);
  }
};

/**
 * Search for anime with pagination
 * @param query - Search query string
 * @param page - Page number (1-indexed)
 * @returns Promise with search results
 */
export const searchAnime = async (
  query: string,
  page: number = 1
): Promise<SearchResponse> => {
  const requestKey = 'search';
  
  // Cancel any previous search request
  cancelRequest(requestKey);
  
  // Create new AbortController for this request
  const controller = new AbortController();
  abortControllers.set(requestKey, controller);
  
  try {
    const params = new URLSearchParams({
      q: query,
      page: page.toString(),
      limit: '24',
    });
    
    const response = await fetch(`${BASE_URL}/anime?${params}`, {
      signal: controller.signal,
    });
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    
    const data: SearchResponse = await response.json();
    
    // Clean up the controller after successful request
    abortControllers.delete(requestKey);
    
    return data;
  } catch (error) {
    // Clean up the controller
    abortControllers.delete(requestKey);
    
    // Re-throw if it's not an abort error
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request cancelled');
    }
    throw error;
  }
};

/**
 * Get anime details by ID
 * @param id - Anime MAL ID
 * @returns Promise with anime details
 */
export const getAnimeById = async (id: number): Promise<AnimeDetailResponse> => {
  const requestKey = `detail-${id}`;
  
  // Cancel any previous detail request for this ID
  cancelRequest(requestKey);
  
  // Create new AbortController for this request
  const controller = new AbortController();
  abortControllers.set(requestKey, controller);
  
  try {
    const response = await fetch(`${BASE_URL}/anime/${id}`, {
      signal: controller.signal,
    });
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    
    const data: AnimeDetailResponse = await response.json();
    
    // Clean up the controller after successful request
    abortControllers.delete(requestKey);
    
    return data;
  } catch (error) {
    // Clean up the controller
    abortControllers.delete(requestKey);

    // Re-throw if it's not an abort error
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request cancelled');
    }
    throw error;
  }
};
