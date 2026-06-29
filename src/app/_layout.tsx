import { Stack, router } from "expo-router";
import { Image } from "expo-image";
import {Button, Pressable} from "react-native";
import {Settings2} from "lucide-react-native";

export default function RootLayout() {
  return (
      <Stack>
        <Stack.Screen
            name="index"
            options={{
              title: "Home",
              headerRight: () => (
                  <Pressable style={{marginRight:20}} onPress={() => router.push("/settings")}>
                      <Settings2></Settings2>
                  </Pressable>
              ),
            }}
        />

        <Stack.Screen
            name="settings"
            options={{
              title: "Settings",
            }}
        />
      </Stack>
  );
}