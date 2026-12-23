import AsyncStorage from "@react-native-async-storage/async-storage";
import { attachLifecycle, Bivrotha, type LinkingLike } from "@bivrotha/react-native";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { AppState, Button, Linking, StyleSheet, Text, View } from "react-native";

// The property's public key (bvp_...). The property must list the `native` origin.
const bv = new Bivrotha({ propertyKey: "bvp_...", storage: AsyncStorage });

export default function App() {
  const [consent, setConsent] = useState<"unknown" | "granted" | "denied">("unknown");

  // app_opened, app_backgrounded (and a flush on the way), deep_link_opened
  // @bivrotha/react-native 0.5.0 types getInitialURL without the `undefined` React Native 0.88 declares.
  useEffect(() => attachLifecycle(bv, { AppState, Linking: Linking as LinkingLike }), []);

  // Events are held in memory until the person answers; nothing is stored or sent before.
  const answer = async (grant: boolean) => {
    await bv.setConsent(grant ? ["analytics"] : []);
    setConsent(grant ? "granted" : "denied");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Consent: {consent}</Text>
      {consent === "unknown" && (
        <>
          <Button title="Accept analytics" onPress={() => void answer(true)} />
          <Button title="Decline" onPress={() => void answer(false)} />
        </>
      )}
      <Button title="Track cta_clicked" onPress={() => void bv.track("cta_clicked", { place: "home" })} />
      <Text style={styles.small}>Session: {bv.sessionId() || "none yet"}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  title: { fontSize: 18 },
  small: { fontSize: 12, color: "#666" },
});
