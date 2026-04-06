import { View, Text } from 'react-native';
import React from 'react';
import '@unistyles/unistyles';
import Navigation from '@navigation/Navigation';
import { Provider } from 'react-redux';
import { persistor, store } from '@states/store';
import { PersistGate } from 'redux-persist/integration/react';

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Navigation />
      </PersistGate>
    </Provider>
  );
};

export default App;


// // App.js
// import { View, StyleSheet, Text } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>If you see this, it's working!</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1, // <--- CRITICAL: Without this, you get a white screen
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });