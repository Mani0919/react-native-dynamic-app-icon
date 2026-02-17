import { Alert, NativeModules, Pressable, Text, View } from "react-native";

const IconChanger = NativeModules.IconChanger;

export default function Index() {

  const changeIcon = (type: "default" | "festival" | "diwali") => {
    if (!IconChanger) {
      Alert.alert("Error", "Native module not found. Rebuild app.");
      return;
    }

    console.log("Switching icon to:", type);
    IconChanger.setIcon(type);
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
      }}
    >
      <Text style={{ fontSize: 18, marginBottom: 20 }}>
        Dynamic App Icon Test
      </Text>

      <Pressable
        style={{ padding: 12, backgroundColor: "#FF9800", borderRadius: 10 }}
        onPress={() => changeIcon("diwali")}
      >
        <Text style={{ color: "white" }}>Icon 1</Text>
      </Pressable>

      <Pressable
        style={{ padding: 12, backgroundColor: "#4CAF50", borderRadius: 10 }}
        onPress={() => changeIcon("festival")}
      >
        <Text style={{ color: "white" }}>Icon 2</Text>
      </Pressable>

      <Pressable
        style={{ padding: 12, backgroundColor: "#F44336", borderRadius: 10 }}
        onPress={() => changeIcon("default")}
      >
        <Text style={{ color: "white" }}>Default Icon</Text>
      </Pressable>
    </View>
  );
}
