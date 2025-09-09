import { Text, View, ImageBackground, StyleSheet, TouchableOpacity, TextInput, Button } from 'react-native';
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { Picker } from '@react-native-picker/picker';  //  Dropdown ke liye

type RootStackParamList = {
  Home: undefined;
  Dashboard: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  return (
    <ImageBackground
      source={require('./assets/ff687b7cad9638dc8964ca3c1089af41.jpg')}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.contentContainer}>
        <Text style={styles.text}>Swift Exchange</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Dashboard')}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
};

const exchangeRates: { [key: string]: number } = {
  USD: 278,   // 1 USD = 278 PKR
  EUR: 300,   // 1 EUR = 300 PKR
  GBP: 350,   // 1 GBP = 350 PKR
  INR: 3.4,   // 1 INR = 3.4 PKR
  JPY: 2.1,   // 1 JPY = 2.1 PKR
  PKR: 1,     // Base
};

const DashboardScreen = () => {
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('PKR');
  const [amount, setAmount] = useState('');
  const [result, setResult] = useState('');

  const handleConvert = () => {
    if (!amount) {
      setResult('Please enter an amount');
      return;
    }

    const fromRate = exchangeRates[fromCurrency];
    const toRate = exchangeRates[toCurrency];

    if (fromRate && toRate) {
      const converted = (parseFloat(amount) * toRate) / fromRate;
      setResult(`${amount} ${fromCurrency} = ${converted.toFixed(2)} ${toCurrency}`);
    } else {
      setResult('Conversion not available');
    }
  };

  return (
    <View style={styles.dashboard}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>Currency Converter</Text>

      {/* From Currency */}
      <Picker
        selectedValue={fromCurrency}
        style={styles.picker}
        onValueChange={(value) => setFromCurrency(value)}
      >
        <Picker.Item label="US Dollar (USD)" value="USD" />
        <Picker.Item label="Euro (EUR)" value="EUR" />
        <Picker.Item label="Pakistani Rupee (PKR)" value="PKR" />
        <Picker.Item label="Indian Rupee (INR)" value="INR" />
        <Picker.Item label="British Pound (GBP)" value="GBP" />
        <Picker.Item label="Japanese Yen (JPY)" value="JPY" />
      </Picker>

      {/* Amount Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter Amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      {/* To Currency */}
      <Picker
        selectedValue={toCurrency}
        style={styles.picker}
        onValueChange={(value) => setToCurrency(value)}
      >
        <Picker.Item label="US Dollar (USD)" value="USD" />
        <Picker.Item label="Euro (EUR)" value="EUR" />
        <Picker.Item label="Pakistani Rupee (PKR)" value="PKR" />
        <Picker.Item label="Indian Rupee (INR)" value="INR" />
        <Picker.Item label="British Pound (GBP)" value="GBP" />
        <Picker.Item label="Japanese Yen (JPY)" value="JPY" />
      </Picker>

      <Button title="Convert" onPress={handleConvert} />

      {result ? <Text style={styles.result}>{result}</Text> : null}
    </View>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    justifyContent: 'center',
  },
  contentContainer: {
    alignItems: 'center',
    marginTop: 100,
  },
  text: {
    fontSize: 50,
    color: '#a9567bff',
    fontWeight: 'bold',
  },
  button: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: '#002147',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  dashboard: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  picker: {
    height: 50,
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    marginVertical: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
    width: '100%',
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
  },
});
