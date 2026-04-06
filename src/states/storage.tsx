import { createMMKV } from 'react-native-mmkv';
import type { Storage } from 'redux-persist';

const mmkv = createMMKV({
  id: 'redux-storage',
  // encryptionKey: 'secret-key', // optional
});

const reduxStorage: Storage = {
  setItem: (key, value) => {
    mmkv.set(key, value);
    return Promise.resolve(true);
  },

  getItem: key => {
    const value = mmkv.getString(key);
    return Promise.resolve(value ?? null);
  },

  removeItem: key => {
    mmkv.remove(key);
    return Promise.resolve();
  },
};

export default reduxStorage;

// import MMKV from 'react-native-mmkv';
// import { Storage } from 'redux-persist';

// const storage = new MMKV();

// const reduxStorage: Storage = {
//   setItem: (key, val) => {
//     storage.set(key, val);
//     return Promise.resolve(true);
//   },
//   getItem: key => {
//     const value = storage.getString(key);
//     return Promise.resolve(value);
//   },
//   removeItem: key => {
//     storage.delete(key);
//     return Promise.resolve();
//   },
// };

// export default reduxStorage;
