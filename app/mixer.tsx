import Slider from "@react-native-community/slider";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { rgbToHex, rybToRgb } from "../functions";

export default function Page() {
  const tabs = ["Additive", "Subtractive"];
  const [selectedTab, setSelectedTab] = useState(0);

  return (
    <SafeAreaView style={{ padding: 20, flex: 1, gap: 20 }}>
      <Text style={{ fontSize: 28 }}>Mixer</Text>
      <View
        style={{
          height: 40,
          flexDirection: "row",
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#04F4",
        }}
      >
        {tabs.map((tab, index) => (
          <Pressable
            key={index}
            style={{
              width: "50%",
              height: "100%",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 12,
              backgroundColor: index == selectedTab ? "#04f" : "#0000",
            }}
            onPress={() => setSelectedTab(index)}
          >
            <Text style={{ color: selectedTab == index ? "white" : "#04F" }}>
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>
      {selectedTab == 0 ? <PageRGB /> : <PageRYB />}
    </SafeAreaView>
  );
}

function PageRGB() {
  const [rgbR, setRgbR] = useState(Math.round(Math.random() * 255));
  const [rgbG, setRgbG] = useState(Math.round(Math.random() * 255));
  const [rgbB, setRgbB] = useState(Math.round(Math.random() * 255));

  return (
    <>
      <View
        style={{
          width: "100%",
          height: "auto",
          aspectRatio: 12 / 9,
          backgroundColor: rgbToHex(rgbR, rgbG, rgbB),
          borderWidth: 8,
          borderColor: "white",
          borderRadius: 24,
          boxShadow: "0px 6px 20px #0003",
        }}
      />
      <Text
        style={{
          fontWeight: "bold",
          textTransform: "uppercase",
          color: "#F00",
        }}
      >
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
        value={rgbR}
        onValueChange={setRgbR}
      />
      <Text
        style={{
          fontWeight: "bold",
          textTransform: "uppercase",
          color: "#0B0",
        }}
      >
        Green
      </Text>
      <Slider
        style={{ width: "100%", height: 40 }}
        minimumValue={0}
        maximumValue={255}
        minimumTrackTintColor="#0B0"
        maximumTrackTintColor="#000000"
        thumbTintColor="#04F"
        step={1}
        value={rgbG}
        onValueChange={setRgbG}
      />
      <Text
        style={{
          fontWeight: "bold",
          textTransform: "uppercase",
          color: "#00F",
        }}
      >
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
        value={rgbB}
        onValueChange={setRgbB}
      />
    </>
  );
}

function PageRYB() {
  const [rybR, setRybR] = useState(Math.round(Math.random() * 255));
  const [rybY, setRybY] = useState(Math.round(Math.random() * 255));
  const [rybB, setRybB] = useState(Math.round(Math.random() * 255));

  function calculateColor(r: number, y: number, b: number) {
    const rgb = rybToRgb(r, y, b);
    const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
    return hex;
  }

  return (
    <>
      <View
        style={{
          width: "100%",
          height: "auto",
          aspectRatio: 12 / 9,
          backgroundColor: calculateColor(rybR, rybY, rybB),
          borderWidth: 8,
          borderColor: "white",
          borderRadius: 24,
          boxShadow: "0px 6px 20px #0003",
        }}
      />
      <Text
        style={{
          fontWeight: "bold",
          textTransform: "uppercase",
          color: "#F00",
        }}
      >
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
        value={rybR}
        onValueChange={setRybR}
      />
      <Text
        style={{
          fontWeight: "bold",
          textTransform: "uppercase",
          color: "#FB0",
        }}
      >
        Yellow
      </Text>
      <Slider
        style={{ width: "100%", height: 40 }}
        minimumValue={0}
        maximumValue={255}
        minimumTrackTintColor="#FB0"
        maximumTrackTintColor="#000000"
        thumbTintColor="#04F"
        step={1}
        value={rybY}
        onValueChange={setRybY}
      />
      <Text
        style={{
          fontWeight: "bold",
          textTransform: "uppercase",
          color: "#00F",
        }}
      >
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
        value={rybB}
        onValueChange={setRybB}
      />
    </>
  );
}
