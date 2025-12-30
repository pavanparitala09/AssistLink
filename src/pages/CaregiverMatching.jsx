import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function CaregiverMatching() {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    distance: '',
    rating: '',
    availability: '',
    skills: '',
  });

  const caregivers = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      photo: 'https://via.placeholder.com/100',
      rating: 4.8,
      reviews: 24,
      distance: '2.5 km',
      skills: ['Exam Assistance', 'Medical Support', 'Accessibility'],
      availability: 'Available Now',
      languages: ['English', 'Spanish'],
      experience: '5 years',
    },
    {
      id: 2,
      name: 'John Smith',
      photo: 'https://via.placeholder.com/100',
      rating: 4.6,
      reviews: 18,
      distance: '1.8 km',
      skills: ['Daily Care', 'Elderly Support'],
      availability: 'Available in 2 hours',
      languages: ['English'],
      experience: '3 years',
    },
  ];

  const handleSelectCaregiver = caregiverId => {
    navigation.navigate('Request', {caregiverId});
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Find Caregiver</Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="magnify" size={20} color="#6B7280" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search caregivers..."
          placeholderTextColor="#9CA3AF"
        />
      </View>

      <View style={styles.filtersCard}>
        <View style={styles.filtersHeader}>
          <Ionicons name="filter" size={20} color="#1F2937" />
          <Text style={styles.filtersTitle}>Filters</Text>
          <TouchableOpacity onPress={() => setFilters({distance: '', rating: '', availability: '', skills: ''})}>
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.filtersGrid}>
          <View style={styles.filterItem}>
            <Text style={styles.filterLabel}>Distance</Text>
            <View style={styles.filterButtons}>
              {['1km', '5km', '10km'].map(opt => (
                <TouchableOpacity
                  key={opt}
                  style={[
                    styles.filterButton,
                    filters.distance === opt && styles.filterButtonActive,
                  ]}
                  onPress={() => setFilters({...filters, distance: opt})}>
                  <Text
                    style={[
                      styles.filterButtonText,
                      filters.distance === opt && styles.filterButtonTextActive,
                    ]}>
                    {opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.autoMatchButton}>
          <Text style={styles.autoMatchText}>Auto-Match</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.caregiversList}>
        {caregivers.map(caregiver => (
          <View key={caregiver.id} style={styles.caregiverCard}>
            <Image
              source={{uri: caregiver.photo}}
              style={styles.caregiverPhoto}
            />
            <View style={styles.caregiverInfo}>
              <Text style={styles.caregiverName}>{caregiver.name}</Text>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={16} color="#F59E0B" />
                <Text style={styles.rating}>{caregiver.rating}</Text>
                <Text style={styles.reviews}>({caregiver.reviews} reviews)</Text>
              </View>
              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Ionicons name="map-marker" size={16} color="#6B7280" />
                  <Text style={styles.metaText}>{caregiver.distance}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="time" size={16} color="#6B7280" />
                  <Text style={styles.metaText}>{caregiver.availability}</Text>
                </View>
              </View>
              <View style={styles.skillsContainer}>
                {caregiver.skills.map((skill, index) => (
                  <View key={index} style={styles.skillTag}>
                    <Text style={styles.skillText}>{skill}</Text>
                  </View>
                ))}
              </View>
              <TouchableOpacity
                style={styles.selectButton}
                onPress={() => handleSelectCaregiver(caregiver.id)}>
                <Text style={styles.selectButtonText}>Select</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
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
  header: {
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1F2937',
  },
  filtersCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  filtersHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  filtersTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  resetText: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '600',
  },
  filtersGrid: {
    gap: 12,
  },
  filterItem: {
    marginBottom: 12,
  },
  filterLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  filterButtonActive: {
    borderColor: '#2563EB',
    backgroundColor: '#2563EB',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#1F2937',
  },
  filterButtonTextActive: {
    color: '#FFFFFF',
  },
  autoMatchButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  autoMatchText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  caregiversList: {
    gap: 16,
  },
  caregiverCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    gap: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  caregiverPhoto: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E5E7EB',
  },
  caregiverInfo: {
    flex: 1,
  },
  caregiverName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  reviews: {
    fontSize: 14,
    color: '#6B7280',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  skillTag: {
    backgroundColor: '#DBEAFE',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  skillText: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '500',
  },
  selectButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  selectButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
