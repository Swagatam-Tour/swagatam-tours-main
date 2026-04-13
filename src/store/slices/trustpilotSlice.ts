import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: boolean = false;

const trustPilot = createSlice({
  name: 'trustpilot',
  initialState: initialState,
  reducers: {
    setOpenTrustpilotModal: (_, action: PayloadAction<boolean>) => {
      return action.payload;
    },
  },
});
export const { setOpenTrustpilotModal } = trustPilot.actions;

export default trustPilot.reducer;
