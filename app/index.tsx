import PostImage from '@/assets/images/react-logo.png';
import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";


const Index = () => {

  const router = useRouter()

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image source={PostImage} />
      <Text style={styles.title}>Welcome to Notes App</Text>
      <Text style={styles.subtitle}>Post yout toughts any time, anywhere</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("./notes")}>
        <Text>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom: 10,
      color: '#333'
    },
    subtitle: {
      fontSize: 18,
      color: '#666',
      textAlign: 'center',
      marginBottom: 20
    },
    button: {
      backgroundColor: '#007bff',
      paddingVertical: 12,
      paddingHorizontal: 12,
      borderRadius: 8,
      alignItems: 'center'
    }
  })

export default Index
