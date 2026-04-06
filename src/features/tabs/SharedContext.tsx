import { createContext, useContext } from 'react';
import Animated, {
  SharedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface SharedContextType {
  scrollY: SharedValue<number>;
  scrollYGlobal: SharedValue<number>;
  scrollToTop: () => void;
}

const SharedStateContext = createContext<SharedContextType | null>(null);

export const SharedStateProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const scrollY = useSharedValue(0);
  const scrollYGlobal = useSharedValue(0);
  const scrollToTop = () => {
    scrollY.value = withTiming(0, { duration: 300 });
    scrollYGlobal.value = withTiming(0, { duration: 300 });
  };

  return (
    <SharedStateContext.Provider
      value={{
        scrollToTop,
        scrollY,
        scrollYGlobal,
      }}
    >
      {children}
    </SharedStateContext.Provider>
  );
};

// export const useSharedState = () => {
//   const conext = useContext(SharedStateContext);

//   if (conext === undefined) {
//     throw new Error('useSharedState must be used within a SharedStateProvider');
//   }

//   return conext;
// };

export const useSharedState = () => {
  const context = useContext(SharedStateContext);

  if (context === null) {
    throw new Error('useSharedState must be used within a SharedStateProvider');
  }

  return context;
};
