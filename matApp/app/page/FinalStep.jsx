import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';

export default function Welcome() {
  const router = useRouter();
  const [language, setLanguage] = useState('fr');
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'fr' ? 'en' : 'fr'));
  };

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? '#1b1b1b' : '#f5f5f5',
      alignItems: 'center',
      justifyContent: 'center',
    },
    topRightButtons: {
      position: 'absolute',
      top: 40,
      right: 20,
      flexDirection: 'row',
      gap: 10,
    },
    topButton: {
      backgroundColor: isDarkMode ? '#333' : '#ddd',
      paddingVertical: 6,
      paddingHorizontal: 12,
      borderRadius: 20,
    },
    topButtonText: {
      color: isDarkMode ? '#fff' : '#000',
      fontSize: 12,
    },
    content: {
      alignItems: 'center',
    },
    icon: {
      width: 300,
      height: 400,
      marginTop: 90,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      color: isDarkMode ? '#ffffff' : '#222222',
      textAlign: 'center',
      marginBottom: 15,
    },
    button: {
      backgroundColor: '#00BFFF',
      paddingVertical: 15,
      paddingHorizontal: 50,
      borderRadius: 30,
      marginTop: 10,
    },
    buttonText: {
      color: '#fff',
      fontWeight: '600',
      fontSize: 16,
    },
  });

  const titleText =
    language === 'fr'
      ? 'Dernière étape pour sécuriser votre domicile'
      : 'Final step to secure your home';

  const loginText = language === 'fr' ? 'connexion' : 'log in';
  const registerText = language === 'fr' ? 'inscription' : 'register';

  return (
    <View style={styles.container}>
      {/* Boutons en haut à droite */}
      <View style={styles.topRightButtons}>
        <TouchableOpacity style={styles.topButton} onPress={toggleLanguage}>
          <Text style={styles.topButtonText}>{language === 'fr' ? 'EN' : 'FR'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.topButton} onPress={toggleTheme}>
          <Text style={styles.topButtonText}>{isDarkMode ? 'Light' : 'Dark'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Image
          source={require('../../assets/images/mylogo1.png')}
          style={styles.icon}
        />
        <Text style={styles.title}>{titleText}</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/page/Connexion')}
        >
          <Text style={styles.buttonText}>{loginText}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/page/Register')}
        >
          <Text style={styles.buttonText}>{registerText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
