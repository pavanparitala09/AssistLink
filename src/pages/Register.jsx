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

export default function Register() {
  const [formData, setFormData] = useState({
    role: 'user',
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    password: '',
    confirmPassword: '',
    disabilityNeeds: '',
    skills: '',
    emergencyContact: '',
    emergencyPhone: '',
    termsAccepted: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const {signUp} = useAuth();
  const navigation = useNavigation();

  const handleChange = (field, value) => {
    setFormData(prev => ({...prev, [field]: value}));
  };

  const handleSubmit = async () => {
    if (formData.password !== formData.confirmPassword) {
      Toast.show({
        type: 'error',
        text1: 'Passwords do not match',
      });
      return;
    }

    if (!formData.termsAccepted) {
      Toast.show({
        type: 'error',
        text1: 'Please accept the terms and conditions',
      });
      return;
    }

    setLoading(true);

    try {
      const {data, error} = await signUp(formData.email, formData.password, {
        name: formData.name,
        role: formData.role,
        phone: formData.phone,
        date_of_birth: formData.dateOfBirth,
        disability_needs: formData.disabilityNeeds,
        skills: formData.skills,
        emergency_contact: formData.emergencyContact,
        emergency_phone: formData.emergencyPhone,
      });

      if (error) throw error;

      Toast.show({
        type: 'success',
        text1: 'Registration successful!',
      });
      navigation.navigate('ProfileSetup');
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Registration failed',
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
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join AssistLink today</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.roleContainer}>
            <Text style={styles.label}>I am a</Text>
            <View style={styles.roleButtons}>
              <TouchableOpacity
                style={[
                  styles.roleButton,
                  formData.role === 'user' && styles.roleButtonActive,
                ]}
                onPress={() => handleChange('role', 'user')}>
                <Text
                  style={[
                    styles.roleButtonText,
                    formData.role === 'user' && styles.roleButtonTextActive,
                  ]}>
                  Care Recipient
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.roleButton,
                  formData.role === 'caregiver' && styles.roleButtonActive,
                ]}
                onPress={() => handleChange('role', 'caregiver')}>
                <Text
                  style={[
                    styles.roleButtonText,
                    formData.role === 'caregiver' && styles.roleButtonTextActive,
                  ]}>
                  Caregiver
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.inputLabel}>Full Name *</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={value => handleChange('name', value)}
                placeholder="Enter your name"
              />
            </View>

            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.inputLabel}>Email *</Text>
              <TextInput
                style={styles.input}
                value={formData.email}
                onChangeText={value => handleChange('email', value)}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.inputLabel}>Phone Number *</Text>
              <TextInput
                style={styles.input}
                value={formData.phone}
                onChangeText={value => handleChange('phone', value)}
                placeholder="Enter your phone"
                keyboardType="phone-pad"
              />
            </View>

            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.inputLabel}>Date of Birth *</Text>
              <TextInput
                style={styles.input}
                value={formData.dateOfBirth}
                onChangeText={value => handleChange('dateOfBirth', value)}
                placeholder="YYYY-MM-DD"
              />
            </View>
          </View>

          {formData.role === 'user' ? (
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Disability/Care Needs</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.disabilityNeeds}
                onChangeText={value => handleChange('disabilityNeeds', value)}
                placeholder="Describe your specific needs..."
                multiline
                numberOfLines={3}
              />
            </View>
          ) : (
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Skills and Availability</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.skills}
                onChangeText={value => handleChange('skills', value)}
                placeholder="Describe your skills and availability..."
                multiline
                numberOfLines={3}
              />
            </View>
          )}

          <View style={styles.row}>
            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.inputLabel}>Emergency Contact Name *</Text>
              <TextInput
                style={styles.input}
                value={formData.emergencyContact}
                onChangeText={value => handleChange('emergencyContact', value)}
                placeholder="Contact name"
              />
            </View>

            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.inputLabel}>Emergency Contact Phone *</Text>
              <TextInput
                style={styles.input}
                value={formData.emergencyPhone}
                onChangeText={value => handleChange('emergencyPhone', value)}
                placeholder="Contact phone"
                keyboardType="phone-pad"
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.inputLabel}>Password *</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  value={formData.password}
                  onChangeText={value => handleChange('password', value)}
                  placeholder="Enter password"
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}>
                  <Ionicons
                    name={showPassword ? 'eye-off' : 'eye'}
                    size={20}
                    color="#6B7280"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.inputLabel}>Confirm Password *</Text>
              <TextInput
                style={styles.input}
                value={formData.confirmPassword}
                onChangeText={value => handleChange('confirmPassword', value)}
                placeholder="Confirm password"
                secureTextEntry={!showPassword}
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => handleChange('termsAccepted', !formData.termsAccepted)}>
            <Ionicons
              name={formData.termsAccepted ? 'checkbox' : 'checkbox-outline'}
              size={20}
              color={formData.termsAccepted ? '#2563EB' : '#6B7280'}
            />
            <Text style={styles.checkboxLabel}>
              I accept the Terms and Conditions
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={loading}>
            <Text style={styles.buttonText}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </Text>
          </TouchableOpacity>

          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.signupLink}>Sign in</Text>
            </TouchableOpacity>
          </View>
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
    alignItems: 'center',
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
    gap: 16,
  },
  roleContainer: {
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  roleButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  roleButtonActive: {
    borderColor: '#2563EB',
    backgroundColor: '#2563EB',
  },
  roleButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  roleButtonTextActive: {
    color: '#FFFFFF',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  inputContainer: {
    marginBottom: 16,
  },
  halfWidth: {
    flex: 1,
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
    height: 80,
    textAlignVertical: 'top',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderRadius: 8,
  },
  passwordInput: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: '#1F2937',
  },
  eyeIcon: {
    padding: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#6B7280',
    flex: 1,
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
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
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  signupText: {
    fontSize: 16,
    color: '#6B7280',
  },
  signupLink: {
    fontSize: 16,
    color: '#2563EB',
    fontWeight: '600',
  },
});
