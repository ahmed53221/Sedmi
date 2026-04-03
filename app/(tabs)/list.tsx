import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Listscreen() {
  const router = useRouter()

  return (
    <View style={Styles.container}>
      <text style={Styles.text}>Welcome to List</text>
      <Button title="Go back"
      onPress={() => router.push('/list')}/>
    
    </View>
  );
}

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  text: {
    fontSize: 20,
    marginBottom: 20
  }
});