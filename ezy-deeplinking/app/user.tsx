import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";

export default function DeepLinkRedirect() {
  useEffect(() => {
    // Read query params directly (most reliable for static web)
    const params = new URLSearchParams(window.location.search);
    const refId = params.get("refId");
    console.log("refId", refId)

    const scheme = `ezy-dev://typeoflogin?refId=${refId ?? ""}`;

    const playStoreUrl =
      "https://play.google.com/store/apps/details" +
      "?id=com.aits.ezy.dev" +
      `&referrer=${encodeURIComponent(`refId=${refId}`)}`;

    // Attempt to open the app
    window.location.href = scheme;

    // Fallback if app not installed
    // const timer = setTimeout(() => {
    //   window.location.href = playStoreUrl;
    // }, 1500);

    // return () => clearTimeout(timer);
  }, []);

  return (
    <View style={{
      flex:1,
      justifyContent:"center",
      alignItems:"center"
    }}>
      <ActivityIndicator size={"large"} color={"#0096B1"}/>
      <Text style={{
        marginVertical:20
      }}>Redirecting to app...</Text>
    </View>
  );
}
