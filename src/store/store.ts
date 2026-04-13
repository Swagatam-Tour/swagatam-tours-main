import { configureStore } from '@reduxjs/toolkit';
import errorReducer from './slices/errorSlice';
import craftTripReducer from './slices/craftTripSlice';
import trustpilotReducer from './slices/trustpilotSlice';
import formSuccess from './slices/successOfFormSlice';
import isSuccessTour from './slices/successOfTour';
import isSuccessCraft from './slices/successOfCraft';

const store = configureStore({
  reducer: {
    error: errorReducer,
    isCraftTripVisible: craftTripReducer,
    trustpilot: trustpilotReducer,
    isFormSuccess: formSuccess,
    isSuccessCraft: isSuccessCraft,
    isSuccessTour: isSuccessTour,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export default store;
