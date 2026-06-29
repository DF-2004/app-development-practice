import { Stack, router } from "expo-router";
import { Image } from "expo-image";
import {Button} from "react-native";

export default function RootLayout() {
  return (
      <Stack>
        <Stack.Screen
            name="index"
            options={{
              title: "Home",
              headerRight: () => (
                  <Button
                      title="Settings"
                      onPress={() => router.push("/settings")}
                  />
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