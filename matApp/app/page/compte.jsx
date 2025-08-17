// app/page/Account.jsx
import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons, MaterialIcons, Entypo } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Account() {
  const router = useRouter();

  // données exemples — à remplacer par tes vraies données
  const user = {
    name: 'Mat piassi',
    phone: '+4776543210',
    email: 'mat@sectoralarm.com',
    id: '123456789',
  };

  const handleLogout = () => {
    Alert.alert(
      "Déconnexion",
      "Voulez-vous vraiment vous déconnecter ?",
      [
        { text: "Annuler", style: "cancel" },
        { text: "Oui", onPress: () => router.replace('/login') }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Compte</Text>
      </View>

      {/* CONTENU */}
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.pageTitle}>Informations sur le compte</Text>

        <View style={styles.card}>
          <Row icon={<Ionicons name="person-outline" size={20} color="#cfcfcf" />} text={user.name} />
          <Divider />
          <Row icon={<Ionicons name="call-outline" size={20} color="#cfcfcf" />} text={user.phone} />
          <Divider />
          <Row icon={<MaterialIcons name="email" size={20} color="#cfcfcf" />} text={user.email} />
          <Divider />
          <Row icon={<Entypo name="document" size={20} color="#cfcfcf" />} text={user.id} />
        </View>

        {/* BOUTON DECONNEXION */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.navbar}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/page/Accueil')}>
              <NavItem label="Accueil" icon="home" />
              </TouchableOpacity>
      
              <TouchableOpacity style={styles.navItem} onPress={() => router.push('/page/compte')}> 
              <NavItem label="Compte" icon="person" active/>
              </TouchableOpacity>
      
              <NavItem label="Avis" icon="chatbubbles" />
            </View>
    </SafeAreaView>

    
  );
}

function Row({ icon, text }) {
  return (
    <View style={styles.row}>
      <View style={styles.iconBox}>{icon}</View>
      <Text style={styles.rowText}>{text}</Text>
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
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
  safe: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#0f0f0f',
  },
  backBtn: {
    padding: 6,
    marginRight: 6,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  container: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 40,
  },
  pageTitle: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 18,
    overflow: 'hidden',
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 16,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.03)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  rowText: {
    color: '#ddd',
    fontSize: 16,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.03)',
    marginLeft: 16,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 28,
    backgroundColor: '#e63946',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    justifyContent: 'center',
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1f1f1f',
    paddingVertical: 20,
    paddingRight: 29,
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
