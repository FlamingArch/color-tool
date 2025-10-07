import IonIcon from "@expo/vector-icons/IonIcons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({}) => <IonIcon name="refresh-circle-outline" />,
          title: "Wheel",
        }}
      />
      <Tabs.Screen
        name="mixer"
        options={{
          title: "Mixer",
        }}
      />
      <Tabs.Screen
        name="stack"
        options={{
          title: "Stack",
        }}
      />
    </Tabs>
  );
}

