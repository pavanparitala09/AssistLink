import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

export default function CareRequest() {
  const navigation = useNavigation();
  const route = useRoute();
  const selectedCaregiverId = route.params?.caregiverId;

  const [formData, setFormData] = useState({
    serviceType: 'exam',
    date: '',
    time: '',
    duration: '2',
    specificNeeds: '',
    location: '',
    preferredCaregiver: selectedCaregiverId || '',
    urgency: 'normal',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({...prev, [field]: value}));
  };

  const handleSubmit = async () => {
    setLoading(true);
    // TODO: Submit to Supabase
    setTimeout(() => {
      Toast.show({
        type: 'success',
        text1: 'Care request submitted successfully!',
      });
      navigation.goBack();
      setLoading(false);
    }, 1000);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Request Care</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Service Type *</Text>
          {[
            {value: 'exam', label: 'Exam Assistance', desc: 'Specialized support for examinations'},
            {value: 'daily', label: 'Daily Care', desc: 'Routine assistance and support'},
            {value: 'emergency', label: 'Emergency', desc: 'Urgent assistance needed'},
          ].map(type => (
            <TouchableOpacity
              key={type.value}
              style={[
                styles.radioOption,
                formData.serviceType === type.value && styles.radioOptionActive,
              ]}
              onPress={() => handleChange('serviceType', type.value)}>
              <View style={styles.radio}>
                {formData.serviceType === type.value && (
                  <View style={styles.radioInner} />
                )}
              </View>
              <View style={styles.radioContent}>
                <Text style={styles.radioLabel}>{type.label}</Text>
                <Text style={styles.radioDesc}>{type.desc}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Date *</Text>
          <TextInput
            style={styles.input}
            value={formData.date}
            onChangeText={value => handleChange('date', value)}
            placeholder="YYYY-MM-DD"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Time *</Text>
          <TextInput
            style={styles.input}
            value={formData.time}
            onChangeText={value => handleChange('time', value)}
            placeholder="HH:MM"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Duration: {formData.duration} hours
          </Text>
          <View style={styles.sliderContainer}>
            <Text style={styles.sliderLabel}>1</Text>
            <View style={styles.sliderTrack}>
              <View
                style={[
                  styles.sliderFill,
                  {width: `${((parseInt(formData.duration) - 1) / 7) * 100}%`},
                ]}
              />
            </View>
            <Text style={styles.sliderLabel}>8</Text>
          </View>
          <View style={styles.durationButtons}>
            {[1, 2, 4, 6, 8].map(hours => (
              <TouchableOpacity
                key={hours}
                style={[
                  styles.durationButton,
                  formData.duration === hours.toString() &&
                    styles.durationButtonActive,
                ]}
                onPress={() => handleChange('duration', hours.toString())}>
                <Text
                  style={[
                    styles.durationButtonText,
                    formData.duration === hours.toString() &&
                      styles.durationButtonTextActive,
                  ]}>
                  {hours}h
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Specific Needs and Requirements *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.specificNeeds}
            onChangeText={value => handleChange('specificNeeds', value)}
            placeholder="Describe your specific needs..."
            multiline
            numberOfLines={5}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location *</Text>
          <View style={styles.locationContainer}>
            <TextInput
              style={styles.locationInput}
              value={formData.location}
              onChangeText={value => handleChange('location', value)}
              placeholder="Enter location or address"
            />
            <TouchableOpacity style={styles.locationButton}>
              <Ionicons name="map-marker" size={20} color="#2563EB" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Urgency Level *</Text>
          {[
            {value: 'low', label: 'Low', color: '#10B981'},
            {value: 'normal', label: 'Normal', color: '#2563EB'},
            {value: 'high', label: 'High', color: '#F59E0B'},
            {value: 'urgent', label: 'Urgent', color: '#EF4444'},
          ].map(level => (
            <TouchableOpacity
              key={level.value}
              style={[
                styles.radioOption,
                formData.urgency === level.value && styles.radioOptionActive,
              ]}
              onPress={() => handleChange('urgency', level.value)}>
              <View style={styles.radio}>
                {formData.urgency === level.value && (
                  <View style={styles.radioInner} />
                )}
              </View>
              <Text style={styles.radioLabel}>{level.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.buttonSecondary]}
            onPress={() => navigation.goBack()}>
            <Text style={styles.buttonSecondaryText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary, loading && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={loading}>
            <Text style={styles.buttonPrimaryText}>
              {loading ? 'Submitting...' : 'Submit Request'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
    gap: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    marginBottom: 8,
  },
  radioOptionActive: {
    borderColor: '#2563EB',
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#2563EB',
  },
  radioContent: {
    flex: 1,
  },
  radioLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  radioDesc: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#1F2937',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderRadius: 8,
  },
  locationInput: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: '#1F2937',
  },
  locationButton: {
    padding: 16,
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  sliderTrack: {
    flex: 1,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    position: 'relative',
  },
  sliderFill: {
    height: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 2,
  },
  sliderLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  durationButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  durationButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  durationButtonActive: {
    borderColor: '#2563EB',
    backgroundColor: '#2563EB',
  },
  durationButtonText: {
    fontSize: 14,
    color: '#1F2937',
  },
  durationButtonTextActive: {
    color: '#FFFFFF',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#2563EB',
  },
  buttonSecondary: {
    backgroundColor: '#E5E7EB',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonPrimaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonSecondaryText: {
    color: '#1F2937',
    fontSize: 16,
    fontWeight: '600',
  },
});
