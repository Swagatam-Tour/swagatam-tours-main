import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: boolean = false;

const craftTrip = createSlice({
  name: 'isCraftTripVisible',
  initialState: initialState,
  reducers: {
    setIsCraftTripVisible: (_, action: PayloadAction<boolean>) => {
      return action.payload;
    },
  },
});
export const { setIsCraftTripVisible } = craftTrip.actions;

export default craftTrip.reducer;
