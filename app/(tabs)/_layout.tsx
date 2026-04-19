import { Tabs } from "expo-router";

export default function RootLayout() {
  return(
    <Tabs screenOptions={{ headerShown:false}}>
      <Tabs.Screen name="home" options={{title:'Home'}}/>
      <Tabs.Screen name="library" options={{title:'Library'}}/>
      <Tabs.Screen name="Stats" options={{title:'Stats'}}/>
      <Tabs.Screen name="Settings" options={{title:'Settings'}} />
      <Tabs.Screen name="test" options={{title:'🧪 Test'}} />
    </Tabs>); 
}
