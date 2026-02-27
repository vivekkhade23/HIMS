import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { createServiceRecord, fetchServiceData } from '../../services/api';

export const loadServiceRecords = createAsyncThunk(
  'services/loadServiceRecords',
  async (serviceName) => {
    const data = await fetchServiceData(serviceName);
    return { serviceName, data };
  }
);

export const addServiceRecord = createAsyncThunk(
  'services/addServiceRecord',
  async ({ serviceName, payload }) => {
    const data = await createServiceRecord(serviceName, payload);
    return { serviceName, data };
  }
);

const servicesSlice = createSlice({
  name: 'services',
  initialState: {
    entities: {},
    loadingByService: {},
    errorByService: {}
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadServiceRecords.pending, (state, action) => {
        state.loadingByService[action.meta.arg] = true;
        state.errorByService[action.meta.arg] = null;
      })
      .addCase(loadServiceRecords.fulfilled, (state, action) => {
        const { serviceName, data } = action.payload;
        state.loadingByService[serviceName] = false;
        state.entities[serviceName] = data;
      })
      .addCase(loadServiceRecords.rejected, (state, action) => {
        state.loadingByService[action.meta.arg] = false;
        state.errorByService[action.meta.arg] = action.error.message;
      })
      .addCase(addServiceRecord.fulfilled, (state, action) => {
        const { serviceName, data } = action.payload;
        if (!state.entities[serviceName]) {
          state.entities[serviceName] = [];
        }
        state.entities[serviceName].push(data);
      });
  }
});

export default servicesSlice.reducer;
