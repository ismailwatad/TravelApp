// Bu ekran, HomeScreen'den gönderilen verileri (place, rating, description)
// route.params aracılığıyla alır ve dinamik olarak gösterir.

import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

// route: navigate ile gönderilen parametreleri içerir
// navigation: geri dönmek veya başka ekrana gitmek için kullanılır
export default function DetailsScreen({ route, navigation }) {
  // route.params içinden değerleri çıkartıyoruz (destructuring)
  const { place, rating, description } = route.params;

  // Rating'e göre farklı mesaj belirleyen yardımcı fonksiyon
  const getRatingMessage = () => {
    if (rating === 5) {
      return 'Bu lokasyon harika bir seçim! ⭐⭐⭐⭐⭐';
    } else if (rating === 4) {
      return 'Çok güzel bir yer, kesinlikle görülmeli. ⭐⭐⭐⭐';
    } else {
      return `Bu lokasyonun puanı: ${rating}`;
    }
  };

  return (
    <View style={styles.container}>
      {/* Lokasyon adı */}
      <Text style={styles.placeText}>Welcome to {place}</Text>

      {/* Açıklama metni */}
      <Text style={styles.descriptionText}>{description}</Text>

      {/* Rating'e göre mesaj */}
      <Text style={styles.ratingText}>{getRatingMessage()}</Text>

      {/* Geri dön butonu */}
      <View style={styles.buttonContainer}>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

// Stil tanımları
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#ffffff',
  },
  placeText: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 24,
  },
  buttonContainer: {
    width: '60%',
  },
});
