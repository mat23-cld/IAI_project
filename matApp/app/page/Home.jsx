import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, useColorScheme, I18nManager } from 'react-native';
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
      height: '80%',
      backgroundColor: isDarkMode ? '#1b1b1b' : '#f5f5f5',
    },
    icon: {
      width: 300,
      height: 400,
      marginTop: 90,
    },
    subtitle: {
      fontSize: 15,
      color: isDarkMode ? '#cccccc' : '#333',
      textAlign: 'center',
      marginBottom: 40,
      paddingHorizontal: 10,
    },
    button: {
      backgroundColor: '#00BFFF',
      paddingVertical: 15,
      paddingHorizontal: 50,
      borderRadius: 30,
    },
    buttonText: {
      color: '#fff',
      fontWeight: '600',
      fontSize: 16,
    },
  });

  const subtitleText = language === 'fr'
    ? "Protégez votre vie privée grâce à notre technologie de verrouillage par empreinte digitale, mot de passe ou code PIN."
    : "Protect your privacy with our fingerprint lock, password, or PIN technology.";

  const startText = language === 'fr' ? 'Commencer' : 'Start';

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

      {/* Contenu principal */}
      <View style={styles.content}>
        <View style={{ alignItems: 'center',}}>
          <Image
          source={require('../../assets/images/phone2.png')}
          style={styles.icon}
        />
        <Text style={styles.subtitle}>{subtitleText}</Text>
        </View>
        


        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/page/FinalStep')}
        >
          <Text style={styles.buttonText}>{startText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
