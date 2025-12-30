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
import {useNavigation} from '@react-navigation/native';
import {useAuth} from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

export default function ProfileSetup() {
  const {user, updateProfile} = useAuth();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    accessibility_preferences: '',
    location: '',
    address: '',
    medical_info: '',
    communication_preference: 'chat',
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({...prev, [field]: value}));
  };

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const {error} = await updateProfile(formData);
      if (error) throw error;

      Toast.show({
        type: 'success',
        text1: 'Profile setup complete!',
      });
      navigation.navigate('MainApp');
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Failed to save profile',
        text2: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Complete Your Profile</Text>
          <Text style={styles.subtitle}>Help us understand your needs better</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Accessibility Preferences</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.accessibility_preferences}
              onChangeText={value =>
                handleChange('accessibility_preferences', value)
              }
              placeholder="Describe your accessibility needs and preferences..."
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Address</Text>
            <View style={styles.locationContainer}>
              <TextInput
                style={styles.locationInput}
                value={formData.address}
                onChangeText={value => handleChange('address', value)}
                placeholder="Enter your address"
              />
              <TouchableOpacity style={styles.locationButton}>
                <Ionicons name="map-marker" size={20} color="#2563EB" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Medical Information (Optional)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.medical_info}
              onChangeText={value => handleChange('medical_info', value)}
              placeholder="Any relevant medical information..."
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Preferred Communication Method</Text>
            <View style={styles.selectContainer}>
              {['chat', 'voice', 'video', 'sms'].map(method => (
                <TouchableOpacity
                  key={method}
                  style={[
                    styles.selectOption,
                    formData.communication_preference === method &&
                      styles.selectOptionActive,
                  ]}
                  onPress={() => handleChange('communication_preference', method)}>
                  <Text
                    style={[
                      styles.selectOptionText,
                      formData.communication_preference === method &&
                        styles.selectOptionTextActive,
                    ]}>
                    {method.charAt(0).toUpperCase() + method.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={loading}>
            <Ionicons name="content-save" size={20} color="#FFFFFF" />
            <Text style={styles.buttonText}>
              {loading ? 'Saving...' : 'Save and Continue'}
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
  scrollContent: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  form: {
    gap: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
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
    height: 100,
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
  selectContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  selectOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  selectOptionActive: {
    borderColor: '#2563EB',
    backgroundColor: '#2563EB',
  },
  selectOptionText: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '600',
  },
  selectOptionTextActive: {
    color: '#FFFFFF',
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
