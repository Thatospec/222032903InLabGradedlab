import { Stack } from 'expo-router';

export default function Layout(){
  return(
    <Stack>
      <Stack.Screen name = "index" options = {{title: "Login"}} />
      <Stack.Screen name = "redgister" options = {{title: "Register"}} />
      <Stack.Screen name = "options" options = {{title: "Home"}} />
    </Stack>
  )
}