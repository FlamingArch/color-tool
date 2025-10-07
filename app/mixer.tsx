import Slider from "@react-native-community/slider";
import { useState } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { rgbToHex } from "../functions";

export default function Page() {
  const [r, setR] = useState(Math.round(Math.random() * 255));
  const [g, setG] = useState(Math.round(Math.random() * 255));
  const [b, setB] = useState(Math.round(Math.random() * 255));

  return (
    <SafeAreaView style={{ padding: 20, flex: 1, gap: 20 }}>
      <Text style={{ fontSize: 28 }}>Mixer</Text>
      <View
        style={{
          width: "100%",
          height: "auto",
          aspectRatio: 12 / 9,
          backgroundColor: rgbToHex(r, g, b),
          borderWidth: 8,
          borderColor: "white",
          borderRadius: 24,
          boxShadow: "0px 6px 20px #0003",
        }}
      />
      <Text style={{ fontWeight: "bold", textTransform: "uppercase", color: "#F00"}}>
        Red
      </Text>
      <Slider
        style={{ width: "100%", height: 40 }}
        minimumValue={0}
        maximumValue={255}
        minimumTrackTintColor="#F00"
        maximumTrackTintColor="#000000"
        thumbTintColor="#04F"
        step={1}
        value={r}
        onValueChange={setR}
      />
      <Text style={{ fontWeight: "bold", textTransform: "uppercase", color: "#0F0"}}>
        Green
      </Text>
      <Slider
        style={{ width: "100%", height: 40 }}
        minimumValue={0}
        maximumValue={255}
        minimumTrackTintColor="#0F0"
        maximumTrackTintColor="#000000"
        thumbTintColor="#04F"
        step={1}
        value={g}
        onValueChange={setG}
      />
      <Text style={{ fontWeight: "bold", textTransform: "uppercase", color: "#00F"}}>
        Blue
      </Text>
      <Slider
        style={{ width: "100%", height: 40 }}
        minimumValue={0}
        maximumValue={255}
        minimumTrackTintColor="#00F"
        maximumTrackTintColor="#0f0d0dff"
        thumbTintColor="#04F"
        step={1}
        value={b}
        onValueChange={setB}
      />
    </SafeAreaView>
  );
}
