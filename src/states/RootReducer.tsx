import { combineReducers } from '@reduxjs/toolkit';
import userReducer from './reducers/userSlice';
import cartReducer from './reducers/CartSlice';

const rootReducer = combineReducers({
  user: userReducer,
  cart: cartReducer
});

export default rootReducer;

// import { combineReducers } from '@reduxjs/toolkit';
// import { userSlice } from './reducers/userSlice';

// const rootReducer = combineReducers({
//   user: userSlice,
// });

// export default rootReducer;
