import { View, Text, Button } from "react-native";

export default function HomeScreen({ navigation }) {

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Tela Inicial</Text>

      <Button title="Ir para Perfil" onPress={() => navigation.navigate("Perfil")} />
    </View>
  );
}