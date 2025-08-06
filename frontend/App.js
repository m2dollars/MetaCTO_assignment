import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import FeaturesScreen from './src/screens/FeaturesScreen';
import AddFeatureScreen from './src/screens/AddFeatureScreen';
import FeatureDetailScreen from './src/screens/FeatureDetailScreen';
import { theme } from './src/theme';

const Stack = createStackNavigator();

const App = () => {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Features"
            screenOptions={{
              headerStyle: {
                backgroundColor: theme.colors.primary,
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}>
            <Stack.Screen 
              name="Features" 
              component={FeaturesScreen}
              options={{ title: 'Feature Requests' }}
            />
            <Stack.Screen 
              name="AddFeature" 
              component={AddFeatureScreen}
              options={{ title: 'Add Feature' }}
            />
            <Stack.Screen 
              name="FeatureDetail" 
              component={FeatureDetailScreen}
              options={{ title: 'Feature Details' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
};

export default App; 