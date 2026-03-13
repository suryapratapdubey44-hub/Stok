import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchPortfolio = createAsyncThunk('portfolio/fetch', async () => {
  const { data } = await api.get('/portfolio');
  return data;
});

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState: { holdings: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPortfolio.pending, (state) => { state.loading = true; })
      .addCase(fetchPortfolio.fulfilled, (state, action) => { state.loading = false; state.holdings = action.payload; });
  }
});

export default portfolioSlice.reducer;
