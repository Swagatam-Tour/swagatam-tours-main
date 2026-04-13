import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: boolean = false;

const formSuccess = createSlice({
  name: 'isSuccessTour',
  initialState: initialState,
  reducers: {
    setTourSuccess: (_, action: PayloadAction<boolean>) => {
      return action.payload;
    },
  },
});
export const { setTourSuccess } = formSuccess.actions;

export default formSuccess.reducer;
