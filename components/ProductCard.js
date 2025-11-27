import { View, Text, Image, Button, StyleSheet } from 'react-native';

export default function ProductCard({ product, onPress }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>{product.price} ₽</Text>
      <Button title="Подробнее" onPress={() => onPress(product)} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 10, margin: 10, backgroundColor: '#fff', borderRadius: 12, elevation: 3 },
  image: { width: '100%', height: 150, marginBottom: 10 },
  title: { fontSize: 18, fontWeight: 'bold' },
  price: { fontSize: 16, color: '#4CAF50', marginBottom: 5 },
});
