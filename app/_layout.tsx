import Feather from "@expo/vector-icons/Feather";
import IonIcon from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: {
            backgroundColor: "white",
          },
          tabBarInactiveTintColor: "black",
          tabBarActiveTintColor: "#04F",
          tabBarVariant: "material",
          tabBarShowLabel: true,
          tabBarPosition: "left",
          tabBarStyle: {
            borderWidth: 0,
            borderColor: "#fff",
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Wheel",
            tabBarIcon: ({ size, color, focused }) => (
              <MaterialCommunityIcons
                name={focused ? "pinwheel" : "pinwheel-outline"}
                size={size}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="mixer"
          options={{
            title: "Mixer",
            tabBarIcon: ({ size, color, focused }) => (
              <Feather
                name={focused ? "sliders" : "sliders"}
                size={size}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="stack"
          options={{
            title: "Stack",
            tabBarIcon: ({ size, color, focused }) => (
              <IonIcon
                name={focused ? "color-filter" : "color-filter-outline"}
                size={size}
                color={color}
              />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
