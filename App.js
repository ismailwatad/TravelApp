// Uygulamanın ana dosyası. NavigationContainer, Stack ve Tab yapılarını burada birleştiriyoruz.

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Ekran bileşenlerini içe aktarıyoruz
import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/DetailsScreen';
import SettingsScreen from './screens/SettingsScreen';

// Stack ve Tab navigatorlarını oluşturuyoruz
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * HomeStack:
 * - Home ve Details ekranlarını içeren Stack Navigator
 * - Bu stack'i Explore tab'inin içerisinde kullanacağız
 */
function HomeStack() {
  return (
    <Stack.Navigator
      // Tüm Stack ekranları için varsayılan header stilleri
      screenOptions={{
        // Header arka plan rengi
        headerStyle: { backgroundColor: 'tomato' },
        // Header başlık ve geri butonu yazı rengi
        headerTintColor: '#fff',
        // Header başlık (title) yazı stilleri
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      {/* Home ekranı - varsayılan ekran */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Gezilecek Yerler', // Header başlığı
        }}
      />

      {/* Details ekranı */}
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{
          title: 'Detaylar',
        }}
      />
    </Stack.Navigator>
  );
}

/**
 * App:
 * - NavigationContainer içinde Tab Navigator kullanıyoruz
 * - Explore tab'i: HomeStack içerir
 * - Settings tab'i: SettingsScreen içerir
 */
export default function App() {
  return (
    // NavigationContainer: Tüm navigasyon yapısının "beyni"
    <NavigationContainer>
      {/* Bottom Tab Navigator */}
      <Tab.Navigator
        // screenOptions: Tüm tab ekranları için ortak ayarlar
        screenOptions={({ route }) => ({
          // Tab içindeki Stack header'larını göstermek istemediğimiz için false
          headerShown: false,

          // Her tab için icon belirlemek
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            // route.name => Tab.Screen name prop'u
            if (route.name === 'Explore') {
              // Explore tab'i aktif/pasif durumuna göre icon
              iconName = focused ? 'map' : 'map-outline';
            } else if (route.name === 'Settings') {
              // Settings tab'i aktif/pasif durumuna göre icon
              iconName = focused ? 'settings' : 'settings-outline';
            }

            // Ionicons bileşenini döndürüyoruz
            return <Ionicons name={iconName} size={size} color={color} />;
          },

          // Aktif tab icon rengi
          tabBarActiveTintColor: 'tomato',
          // Pasif tab icon rengi
          tabBarInactiveTintColor: 'gray',
        })}
      >
        {/* Explore tab'i: HomeStack'i içerir */}
        <Tab.Screen
          name="Explore"
          component={HomeStack}
          options={{
            tabBarLabel: 'Keşfet', // Tab altındaki yazı
          }}
        />

        {/* Settings tab'i: SettingsScreen'i içerir */}
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            tabBarLabel: 'Ayarlar',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
