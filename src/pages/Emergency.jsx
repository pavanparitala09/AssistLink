import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
  Switch,
} from 'react-native';
import {useApp} from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

export default function Emergency() {
  const {getLocation, location} = useApp();
  const [sharingLocation, setSharingLocation] = useState(true);

  useEffect(() => {
    getLocation();
  }, []);

  const handleEmergencyCall = () => {
    Linking.openURL('tel:911');
    Toast.show({
      type: 'success',
      text1: 'Calling emergency services...',
    });
  };

  const handleContactCall = phone => {
    Linking.openURL(`tel:${phone}`);
  };

  const emergencyContacts = [
    {name: 'John Doe', phone: '+1234567890', relation: 'Family'},
    {name: 'Jane Smith', phone: '+0987654321', relation: 'Friend'},
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.emergencyCard}>
        <Ionicons name="alert-triangle" size={64} color="#FFFFFF" />
        <Text style={styles.emergencyTitle}>Emergency Assistance</Text>
        <TouchableOpacity style={styles.emergencyButton} onPress={handleEmergencyCall}>
          <Ionicons name="call" size={28} color="#EF4444" />
          <Text style={styles.emergencyButtonText}>Call 911</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleContainer}>
            <Ionicons name="map-marker" size={24} color="#2563EB" />
            <Text style={styles.sectionTitle}>Location Sharing</Text>
          </View>
          <Switch
            value={sharingLocation}
            onValueChange={setSharingLocation}
            trackColor={{false: '#D1D5DB', true: '#2563EB'}}
          />
        </View>
        {location ? (
          <View style={styles.locationInfo}>
            <Text style={styles.locationText}>
              Your location is being shared
            </Text>
            <Text style={styles.locationCoords}>
              Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
            </Text>
          </View>
        ) : (
          <Text style={styles.locationError}>Location not available</Text>
        )}
        <TouchableOpacity style={styles.shareButton}>
          <Ionicons name="share-variant" size={20} color="#FFFFFF" />
          <Text style={styles.shareButtonText}>Share Location Now</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionTitleContainer}>
          <Ionicons name="person" size={24} color="#2563EB" />
          <Text style={styles.sectionTitle}>Emergency Contacts</Text>
        </View>
        <View style={styles.contactsList}>
          {emergencyContacts.map((contact, index) => (
            <View key={index} style={styles.contactCard}>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactRelation}>{contact.relation}</Text>
                <Text style={styles.contactPhone}>{contact.phone}</Text>
              </View>
              <TouchableOpacity
                style={styles.callButton}
                onPress={() => handleContactCall(contact.phone)}>
                <Ionicons name="call" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Medical Information</Text>
        <View style={styles.medicalInfo}>
          <Text style={styles.medicalItem}>
            <Text style={styles.medicalLabel}>Blood Type:</Text> O+
          </Text>
          <Text style={styles.medicalItem}>
            <Text style={styles.medicalLabel}>Allergies:</Text> None known
          </Text>
          <Text style={styles.medicalItem}>
            <Text style={styles.medicalLabel}>Medications:</Text> Daily medication
          </Text>
          <Text style={styles.medicalItem}>
            <Text style={styles.medicalLabel}>Conditions:</Text> Mobility assistance required
          </Text>
        </View>
      </View>

      <View style={styles.alertCard}>
        <Text style={styles.alertTitle}>Alert Current Caregiver</Text>
        <Text style={styles.alertText}>
          Notify your assigned caregiver about this emergency
        </Text>
        <TouchableOpacity style={styles.alertButton}>
          <Text style={styles.alertButtonText}>Send Alert</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
    gap: 16,
  },
  emergencyCard: {
    backgroundColor: '#EF4444',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginBottom: 8,
  },
  emergencyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 16,
    marginBottom: 24,
  },
  emergencyButton: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  emergencyButtonText: {
    color: '#EF4444',
    fontSize: 20,
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  locationInfo: {
    marginBottom: 16,
  },
  locationText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  locationCoords: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  locationError: {
    fontSize: 14,
    color: '#EF4444',
    marginBottom: 16,
  },
  shareButton: {
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 8,
  },
  shareButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  contactsList: {
    gap: 12,
  },
  contactCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 8,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  contactRelation: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 12,
    color: '#6B7280',
  },
  callButton: {
    backgroundColor: '#2563EB',
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  medicalInfo: {
    gap: 8,
  },
  medicalItem: {
    fontSize: 14,
    color: '#6B7280',
  },
  medicalLabel: {
    fontWeight: '600',
    color: '#1F2937',
  },
  alertCard: {
    backgroundColor: '#FEF3C7',
    borderWidth: 2,
    borderColor: '#F59E0B',
    borderRadius: 12,
    padding: 16,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  alertText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  alertButton: {
    backgroundColor: '#F59E0B',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  alertButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
