import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const city = "yaoundé"; // Remplace par ta ville
    const apiKey = "30d54fd32cd544021e166d611b2d0ef1"; // ⚠️ Mets ta clé API OpenWeatherMap ici
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`)
      .then(res => res.json())
      .then(data => {
        if (data.main) {
          setWeather({
            temp: Math.round(data.main.temp),
            description: data.weather[0].description,
            city: data.name
          });
        } else {
          console.log("Erreur météo:", data);
        }
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My House</Text>

      <View style={styles.statusContainer}>
        <Image source={require('../../assets/images/mylogo.png')} style={styles.Icon} width={35} height={35}/>
        <Text style={styles.statusText}>
          Activé avec porte/fenêtre ouverte aujourd'hui, 
          <Text style={{ color: 'red' }}> 02:59</Text>
        </Text>
      </View>

      <View style={styles.infoRow}>
        <View style={styles.infoCard}>
          <Text style={styles.infoValue}>
            {weather ? `${weather.temp}°` : '...'}
          </Text>
          <Ionicons name="thermometer" size={20} color="#ccc" /><Ionicons name="cloud" size={20} color="#ccc" />
          <Text style={styles.infoTitle}>
            {weather ? weather.city : 'Chargement...'}
          </Text>
          <Text style={styles.infoDesc}>
            {weather ? weather.description : 'Température en cours...'}
          </Text>
        </View>
      </View>

      <View style={styles.grid}>
        <IconButton label="Alerte" icon={<MaterialCommunityIcons name="bell" size={24} color="#fff" />} notification />
        <IconButton label="Utilisateurs" icon={<Ionicons name="people" size={24} color="#fff" />} />
        <IconButton label="Photos" icon={<Ionicons name="camera" size={24} color="#fff" />} />
        <IconButton label="Vidéo" icon={<Ionicons name="videocam" size={24} color="#fff" />} />
        <IconButton label="Historique" icon={<Feather name="rotate-ccw" size={24} color="#fff" />} />

        <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/page/Settings')}>
          <View style={styles.iconWrapper}>
            <Ionicons name="settings" size={24} color="#fff" />
          </View>
          <Text style={styles.iconLabel}>Réglage</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.exitButton}>
        <Text style={styles.exitText}>Déconnexion</Text>
      </TouchableOpacity>

      <View style={styles.navbar}>
        <NavItem label="Accueil" icon="home" active />
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/page/compte')}> 
          <NavItem label="Compte" icon="person" />
        </TouchableOpacity>
        <NavItem label="Avis" icon="chatbubbles" />
      </View>
    </View>
  );
}

function IconButton({ label, icon, notification }) {
  return (
    <View style={styles.iconButton}>
      <View style={styles.iconWrapper}>
        {icon}
        {notification && <View style={styles.badge}><Text style={styles.badgeText}>4</Text></View>}
      </View>
      <Text style={styles.iconLabel}>{label}</Text>
    </View>
  );
}

function NavItem({ label, icon, active }) {
  return (
    <View style={styles.navItem}>
      <Ionicons name={icon} size={24} color={active ? '#fff' : '#aaa'} />
      <Text style={[styles.navLabel, active && { color: '#fff' }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  header: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  statusContainer: {
    backgroundColor: '#1f1f1f',
    padding: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  statusText: {
    color: '#ccc',
    fontSize: 13,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: '#1f1f1f',
    padding: 10,
    borderRadius: 15,
    width: '100%',
    alignItems: 'left'
  },
  infoValue: {
    fontSize: 29,
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 10,
  },
  infoTitle: {
    fontSize: 16,
    color: '#fff',
    marginTop: 5,
    marginLeft: 10,
  },
  infoDesc: {
    fontSize: 12,
    color: '#aaa',
    textTransform: 'capitalize',
    marginLeft: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: '30%',
    alignItems: 'center',
    marginVertical: 15,
  },
  iconWrapper: {
    width: 60,
    height: 60,
    backgroundColor: '#2c2c2c',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 5,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  iconLabel: {
    marginTop: 5,
    color: '#ccc',
    fontSize: 12,
    textAlign: 'center',
  },
  exitButton: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 20,
    alignSelf: 'center',
    marginTop: 10,
  },
  exitText: {
    color: '#fff',
    fontWeight: '600',
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1f1f1f',
    paddingVertical: 20,
    position: 'absolute',
    bottom: 0,
    width: '111%',
  },
  navItem: {
    alignItems: 'center',
  },
  navLabel: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 2,
  },
});
