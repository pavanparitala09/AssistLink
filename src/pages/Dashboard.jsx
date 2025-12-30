import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useAuth} from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import {format} from 'date-fns';

export default function Dashboard() {
  const navigation = useNavigation();
  const {user} = useAuth();

  // Mock data - replace with actual data from Supabase
  const upcomingAppointments = [
    {
      id: 1,
      caregiver: 'Dr. Sarah Johnson',
      date: new Date(2024, 0, 15),
      time: '10:00 AM',
      type: 'Exam Assistance',
    },
    {
      id: 2,
      caregiver: 'John Smith',
      date: new Date(2024, 0, 16),
      time: '2:00 PM',
      type: 'Daily Care',
    },
  ];

  const recentActivity = [
    {id: 1, type: 'Booking', message: 'New booking confirmed', time: '2 hours ago'},
    {id: 2, type: 'Message', message: 'Message from caregiver', time: '5 hours ago'},
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeTitle}>
          Welcome back, {user?.user_metadata?.name || 'User'}!
        </Text>
        <Text style={styles.welcomeSubtitle}>How can we assist you today?</Text>
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Request')}>
          <View style={[styles.actionIcon, {backgroundColor: '#DBEAFE'}]}>
            <Ionicons name="add-circle" size={32} color="#2563EB" />
          </View>
          <Text style={styles.actionText}>Request Care</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Schedule')}>
          <View style={[styles.actionIcon, {backgroundColor: '#D1FAE5'}]}>
            <Ionicons name="person" size={32} color="#059669" />
          </View>
          <Text style={styles.actionText}>Find Caregiver</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Messages')}>
          <View style={[styles.actionIcon, {backgroundColor: '#FEF3C7'}]}>
            <Ionicons name="chatbubble" size={32} color="#F59E0B" />
          </View>
          <Text style={styles.actionText}>Messages</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Emergency')}>
          <View style={[styles.actionIcon, {backgroundColor: '#FEE2E2'}]}>
            <Ionicons name="alert-circle" size={32} color="#EF4444" />
          </View>
          <Text style={[styles.actionText, {color: '#EF4444'}]}>Emergency</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleContainer}>
            <Ionicons name="calendar" size={24} color="#2563EB" />
            <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Schedule')}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {upcomingAppointments.length > 0 ? (
          <View style={styles.appointmentsList}>
            {upcomingAppointments.map(appointment => (
              <View key={appointment.id} style={styles.appointmentCard}>
                <View style={styles.appointmentContent}>
                  <Text style={styles.appointmentName}>
                    {appointment.caregiver}
                  </Text>
                  <Text style={styles.appointmentType}>{appointment.type}</Text>
                  <View style={styles.appointmentMeta}>
                    <View style={styles.metaItem}>
                      <Ionicons name="calendar" size={16} color="#6B7280" />
                      <Text style={styles.metaText}>
                        {format(appointment.date, 'MMM dd, yyyy')}
                      </Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Ionicons name="time" size={16} color="#6B7280" />
                      <Text style={styles.metaText}>{appointment.time}</Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('ChatDetail', {
                      caregiverId: appointment.id,
                    })
                  }>
                  <Ionicons name="chatbubble" size={20} color="#2563EB" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              No upcoming appointments. Schedule one now!
            </Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {recentActivity.length > 0 ? (
          <View style={styles.activityList}>
            {recentActivity.map(activity => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={styles.activityIcon}>
                  <Ionicons name="time" size={16} color="#2563EB" />
                </View>
                <View style={styles.activityContent}>
                  <Text style={styles.activityMessage}>{activity.message}</Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No recent activity</Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Active Caregiver</Text>
        <View style={styles.emptyState}>
          <Ionicons name="person" size={48} color="#6B7280" />
          <Text style={styles.emptyText}>No active caregiver assigned</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Schedule')}
            style={styles.linkButton}>
            <Text style={styles.linkText}>Find a caregiver</Text>
          </TouchableOpacity>
        </View>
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
  welcomeCard: {
    backgroundColor: '#2563EB',
    borderRadius: 16,
    padding: 24,
    marginBottom: 8,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#DBEAFE',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 8,
  },
  actionButton: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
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
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
  },
  viewAll: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '600',
  },
  appointmentsList: {
    gap: 12,
  },
  appointmentCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 16,
  },
  appointmentContent: {
    flex: 1,
  },
  appointmentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  appointmentType: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  appointmentMeta: {
    flexDirection: 'row',
    gap: 16,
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
  activityList: {
    gap: 12,
  },
  activityItem: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityContent: {
    flex: 1,
  },
  activityMessage: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
  },
  linkButton: {
    marginTop: 12,
  },
  linkText: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '600',
  },
});
