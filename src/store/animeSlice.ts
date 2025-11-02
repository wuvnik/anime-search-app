import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { Anime, SearchResponse } from '../types/anime';
import { searchAnime, getAnimeById } from '../api/jikanApi';

export interface AnimeState {
  // Search state
  searchResults: Anime[];
  searchQuery: string;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  isSearching: boolean;
  searchError: string | null;
  
  // Detail state
  selectedAnime: Anime | null;
  isLoadingDetail: boolean;
  detailError: string | null;
}

const initialState: AnimeState = {
  searchResults: [],
  searchQuery: '',
  currentPage: 1,
  totalPages: 1,
  hasNextPage: false,
  isSearching: false,
  searchError: null,
  selectedAnime: null,
  isLoadingDetail: false,
  detailError: null,
};

// Async thunk for searching anime
export const fetchAnimeSearch = createAsyncThunk(
  'anime/search',
  async ({ query, page }: { query: string; page: number }, { rejectWithValue }) => {
    try {
      const response: SearchResponse = await searchAnime(query, page);
      return response;
    } catch (error) {
      if (error instanceof Error) {
        // Don't treat cancelled requests as errors
        if (error.message === 'Request cancelled') {
          throw error;
        }
        return rejectWithValue(error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

// Async thunk for fetching anime details
export const fetchAnimeDetail = createAsyncThunk(
  'anime/detail',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await getAnimeById(id);
      return response.data;
    } catch (error) {
      if (error instanceof Error) {
        // Don't treat cancelled requests as errors
        if (error.message === 'Request cancelled') {
          throw error;
        }
        return rejectWithValue(error.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

const animeSlice = createSlice({
  name: 'anime',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.currentPage = 1;
      state.totalPages = 1;
      state.hasNextPage = false;
      state.searchError = null;
    },
    clearDetailError: (state) => {
      state.detailError = null;
    },
  },
  extraReducers: (builder) => {
    // Search reducers
    builder
      .addCase(fetchAnimeSearch.pending, (state) => {
        state.isSearching = true;
        state.searchError = null;
      })
      .addCase(fetchAnimeSearch.fulfilled, (state, action) => {
        state.isSearching = false;
        state.searchResults = action.payload.data;
        state.currentPage = action.payload.pagination.current_page;
        state.totalPages = action.payload.pagination.last_visible_page;
        state.hasNextPage = action.payload.pagination.has_next_page;
        state.searchError = null;
      })
      .addCase(fetchAnimeSearch.rejected, (state, action) => {
        // Don't update state for cancelled requests
        if (action.error.message === 'Request cancelled') {
          return;
        }
        state.isSearching = false;
        state.searchError = action.payload as string || 'Failed to search anime';
      });
    
    // Detail reducers
    builder
      .addCase(fetchAnimeDetail.pending, (state) => {
        state.isLoadingDetail = true;
        state.detailError = null;
      })
      .addCase(fetchAnimeDetail.fulfilled, (state, action) => {
        state.isLoadingDetail = false;
        state.selectedAnime = action.payload;
        state.detailError = null;
      })
      .addCase(fetchAnimeDetail.rejected, (state, action) => {
        // Don't update state for cancelled requests
        if (action.error.message === 'Request cancelled') {
          return;
        }
        state.isLoadingDetail = false;
        state.detailError = action.payload as string || 'Failed to load anime details';
      });
  },
});

export const { setSearchQuery, clearSearchResults, clearDetailError } = animeSlice.actions;
export default animeSlice.reducer;

