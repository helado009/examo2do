import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import CustomButton from '../components/CustomButton';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Screen1'>;
};

const Screen1 = ({ navigation }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>BIENVENIDO</Text>

      <CustomButton
        title="Imagen 1"
        onPress={() => navigation.navigate('Screen2')}
      />

      <CustomButton
        title="Imagen 2"
        onPress={() => navigation.navigate('Screen3')}
      />

      <CustomButton
        title="Mayor o Igual >="
        onPress={() => navigation.navigate('Screen4')}
      />

      <CustomButton
        title="Menor o Igual <="
        onPress={() => navigation.navigate('Screen5')}
      />
    </View>
  );
};

export default Screen1;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 20,
  },
});