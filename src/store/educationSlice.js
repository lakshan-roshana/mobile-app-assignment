import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// API Action
export const fetchCourses = createAsyncThunk('education/fetchCourses', async () => {
  // Searching for 'computer science' books
  const response = await axios.get('https://openlibrary.org/search.json?q=computer+science&limit=15');
  
  // Formatting data to a clean structure
  return response.data.docs.map((doc) => ({
    id: doc.key,
    title: doc.title,
    author: doc.author_name ? doc.author_name[0] : 'Unknown Author',
    cover: doc.cover_i 
      ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg` 
      : 'https://via.placeholder.com/150',
    status: 'Available', // Dummy status
    year: doc.first_publish_year || 'N/A',
    publisher: doc.publisher ? doc.publisher[0] : 'Unknown Publisher',
    pages: doc.number_of_pages_median || 'N/A'
  }));
});

export const loadFavorites = createAsyncThunk('education/loadFavorites', async () => {
  const favorites = await AsyncStorage.getItem('favorites');
  return favorites ? JSON.parse(favorites) : [];
});

export const toggleFavorite = createAsyncThunk('education/toggleFavorite', async (course, { getState }) => {
  const { favorites } = getState().education;
  const index = favorites.findIndex(c => c.id === course.id);
  let newFavorites;
  if (index >= 0) {
    newFavorites = favorites.filter(c => c.id !== course.id);
  } else {
    newFavorites = [...favorites, course];
  }
  await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
  return newFavorites;
});

const educationSlice = createSlice({
  name: 'education',
  initialState: {
    courses: [],
    favorites: [],
    status: 'idle', // idle | loading | succeeded | failed
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.courses = action.payload;
      })
      .addCase(fetchCourses.rejected, (state) => { state.status = 'failed'; })
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.favorites = action.payload;
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.favorites = action.payload;
      });
  }
});

export default educationSlice.reducer;