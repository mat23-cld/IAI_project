import React, { useState } from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons, MaterialIcons, Entypo } from '@expo/vector-icons';

export default function Settings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [locationAccess, setLocationAccess] = useState(true);
  const [systemActive, setSystemActive] = useState(false);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Settings</Text>

      {/* Enable Notifications */}
      <View style={styles.settingRow}>
        <Ionicons name="notifications-outline" size={24} color="green" />
        <Text style={styles.label}>Enable Notifications</Text>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
        />
      </View>

      {/* Dark Mode */}
      <View style={styles.settingRow}>
        <Ionicons name="moon-outline" size={24} color="green" />
        <Text style={styles.label}>Dark Mode</Text>
        <Switch
          value={darkModeEnabled}
          onValueChange={setDarkModeEnabled}
        />
      </View>

      {/* Location Access */}
      <View style={styles.settingRow}>
        <Ionicons name="location-outline" size={24} color="green" />
        <Text style={styles.label}>Location Access</Text>
        <Switch
          value={locationAccess}
          onValueChange={setLocationAccess}
        />
      </View>

      {/* Activate/Deactivate System */}
      <View style={styles.settingRow}>
        <Ionicons name="power-outline" size={24} color="green" />
        <Text style={styles.label}>Activate/Deactivate System</Text>
        <Switch
          value={systemActive}
          onValueChange={setSystemActive}
        />
      </View>

      {/* Account Settings */}
      <TouchableOpacity style={styles.settingRow}>
        <Ionicons name="person-outline" size={24} color="green" />
        <Text style={styles.label}>Account Settings</Text>
        <Entypo name="chevron-right" size={24} color="gray" />
      </TouchableOpacity>

      {/* Recycle Bin */}
      <TouchableOpacity style={styles.settingRow}>
        <Ionicons name="trash-outline" size={24} color="green" />
        <Text style={styles.label}>Recycle Bin</Text>
        <Entypo name="chevron-right" size={24} color="gray" />
      </TouchableOpacity>

      {/* About */}
      <TouchableOpacity style={styles.settingRow}>
        <Ionicons name="information-circle-outline" size={24} color="green" />
        <Text style={styles.label}>About</Text>
        <Entypo name="chevron-right" size={24} color="gray" />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#222',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 10,
    justifyContent: 'space-between',
  },
  label: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    color: '#333',
  },
});
