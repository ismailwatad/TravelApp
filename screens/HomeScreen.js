// Ana ekran: Farklı şehirler için butonlar gösterir ve tıklanınca Details ekranına veri gönderir.

import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

// navigation prop'u, Stack Navigator tarafından bu bileşene otomatik olarak gönderilir
export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Başlık metni */}
      <Text style={styles.title}>Seyahat Rehberi</Text>
      <Text style={styles.subtitle}>Gitmek istediğiniz yeri seçin:</Text>

      {/* Paris butonu */}
      <View style={styles.buttonContainer}>
        <Button
          title="Go to Paris"
          // navigation.navigate:
          // 1. parametre: gitmek istediğimiz ekranın adı (Details)
          // 2. parametre: route params (DetailsScreen'e gönderilecek veri)
          onPress={() =>
            navigation.navigate('Details', {
              place: 'Paris',
              rating: 5,
              description: 'Aşıklar şehri, Eyfel Kulesi ile ünlü.',
            })
          }
        />
      </View>

      {/* Londra butonu */}
      <View style={styles.buttonContainer}>
        <Button
          title="Go to London"
          onPress={() =>
            navigation.navigate('Details', {
              place: 'London',
              rating: 4,
              description: 'Sisli hava, Big Ben ve Thames Nehri ile bilinir.',
            })
          }
        />
      </View>

      {/* İstanbul butonu - ek bir örnek */}
      <View style={styles.buttonContainer}>
        <Button
          title="Go to Istanbul"
          onPress={() =>
            navigation.navigate('Details', {
              place: 'Istanbul',
              rating: 5,
              description: 'Boğaz manzarası ve tarihi yarımada ile büyüleyici.',
            })
          }
        />
      </View>
    </View>
  );
}

// Stil tanımları
const styles = StyleSheet.create({
  container: {
    flex: 1, // Tüm ekranı kapla
    justifyContent: 'center', // Dikeyde ortala
    alignItems: 'center', // Yatayda ortala
    padding: 16,
    backgroundColor: '#f2f2f2',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
  },
  buttonContainer: {
    width: '80%',
    marginVertical: 8,
  },
});
