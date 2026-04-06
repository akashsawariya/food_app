import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@states/store';

interface User {
  id?: string;
  name?: string;
}

interface UserState {
  user: User | null;
  isVegMode: boolean;
}

const initialState: UserState = {
  user: null,
  isVegMode: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
    setVegMode: (state, action: PayloadAction<boolean>) => {
      state.isVegMode = action.payload;
    },
  },
});

export const { setUser, setVegMode } = userSlice.actions;

export const selectUser = (state: RootState) => state.user.user;
export const selectVegMode = (state: RootState) => state.user.isVegMode;

export default userSlice.reducer;

// import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { RootState } from '@states/store';

// interface UserState {
//   user: any;
//   isVegMode: boolean;
// }

// const initialState: UserState = {
//   user: {},
//   isVegMode: false,
// };

// export const userSlice = createSlice({
//   name: 'user',
//   initialState,
//   reducers: {
//     setUser: (state, action: PayloadAction<object>) => {
//       state.user = action.payload;
//     },
//     setVegMode: (state, action: PayloadAction<boolean>) => {
//       state.isVegMode = action.payload;
//     },
//   },
// });

// export const { setUser, setVegMode } = userSlice.actions;
// export const selectUser = (state: RootState) => state.user?.user;

// export default userSlice.reducer;
