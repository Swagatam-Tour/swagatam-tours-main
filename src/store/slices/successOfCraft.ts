import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: boolean = false;

const formSuccess = createSlice({
  name: 'isSuccessCraft',
  initialState: initialState,
  reducers: {
    setCraftSuccess: (_, action: PayloadAction<boolean>) => {
      return action.payload;
    },
  },
});
export const { setCraftSuccess } = formSuccess.actions;

export default formSuccess.reducer;
