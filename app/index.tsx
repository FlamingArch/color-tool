import { Image } from "expo-image";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SVGColorWheel from "../assets/svg/wheel.svg";

export default function Page() {
  return (
    <SafeAreaView style={{ padding: 20, flex: 1 }}>
      <Text style={{ fontSize: 28 }}>Wheel</Text>
      <View
        style={{
          width: "100%",
          height: "auto",
          flex: 1,
          alignItems: "center",
          padding: 20,
        }}
      >
        <Image
          source={SVGColorWheel}
          contentFit="contain"
          style={{
            flex: 1,
            width: "100%",
            maxWidth: 400
          }}
        />
      </View>
    </SafeAreaView>
  );
}
