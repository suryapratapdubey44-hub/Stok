import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchStocks = createAsyncThunk('stocks/fetchStocks', async () => {
  const { data } = await api.get('/stocks');
  return data.data;
});

const stockSlice = createSlice({
  name: 'stocks',
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStocks.pending, (state) => { state.loading = true; })
      .addCase(fetchStocks.fulfilled, (state, action) => { state.loading = false; state.list = action.payload; });
  }
});

export default stockSlice.reducer;
