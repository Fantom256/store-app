import { useCart } from "../context/CartContext";
import { View, Text, Button, FlatList } from "react-native";

export default function CartScreen({ navigation }) {
  const { cartItems, removeOne, removeFromCart, total } = useCart();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.product.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 15, padding: 10, borderWidth: 1 }}>
            <Text>{item.product.title}</Text>
            <Text>Цена: {item.product.price} ₽</Text>
            <Text>Количество: {item.quantity}</Text>

            <Button title="Удалить 1 шт" onPress={() => removeOne(item.product.id)} />
            <Button title="Удалить полностью" onPress={() => removeFromCart(item.product.id)} />
          </View>
        )}
      />

      <Text style={{ fontSize: 18, marginTop: 20 }}>
        Итоговая сумма: {total} ₽
      </Text>

      <Button title="Оформить заказ" onPress={() => navigation.navigate("Checkout")} />
    </View>
  );
}
