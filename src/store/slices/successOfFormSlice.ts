import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: boolean = false;

const formSuccess = createSlice({
  name: 'isFormSuccess',
  initialState: initialState,
  reducers: {
    setIsFormSuccess: (_, action: PayloadAction<boolean>) => {
      return action.payload;
    },
  },
});
export const { setIsFormSuccess } = formSuccess.actions;

export default formSuccess.reducer;
