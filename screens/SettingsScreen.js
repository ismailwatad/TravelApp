// Basit ayarlar ekranı: Versiyon bilgisi gibi statik bilgiler gösterir.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      {/* Uygulama adı */}
      <Text style={styles.title}>Ayarlar</Text>

      {/* Versiyon bilgisi */}
      <Text style={styles.text}>App Version 1.0</Text>

      {/* Öğrenci bilgilerini istersen buraya yazabilirsin */}
      {/* Örn: <Text style={styles.text}>Öğrenci No: 123456 - Ad Soyad</Text> */}
    </View>
  );
}

// Stil tanımları
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eef2f7',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
  },
});
