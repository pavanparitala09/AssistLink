import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createDrawerNavigator} from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import {AuthProvider, useAuth} from './context/AuthContext';
import {AppProvider} from './context/AppContext';
import Login from './pages/Login';
import Register from './pages/Register';
import ProfileSetup from './pages/ProfileSetup';
import Dashboard from './pages/Dashboard';
import CaregiverMatching from './pages/CaregiverMatching';
import CareRequest from './pages/CareRequest';
import Chat from './pages/Chat';
import Emergency from './pages/Emergency';
import Settings from './pages/Settings';
import HelpSupport from './pages/HelpSupport';
import {View, ActivityIndicator, StyleSheet, Text} from 'react-native';
import Toast from 'react-native-toast-message';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function LoadingScreen() {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#2563EB" />
      <Text style={styles.loadingText}>Loading AssistLink...</Text>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName;

          if (route.name === 'Dashboard') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Request') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'Schedule') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Messages') {
            iconName = focused ? 'chatbubble' : 'chatbubble-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName || 'help'} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#6B7280',
        headerShown: false,
      })}>
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen name="Request" component={CareRequest} />
      <Tab.Screen name="Schedule" component={CaregiverMatching} />
      <Tab.Screen name="Messages" component={Chat} />
      <Tab.Screen name="Profile" component={Settings} />
    </Tab.Navigator>
  );
}

function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {backgroundColor: '#2563EB'},
        headerTintColor: '#fff',
        drawerActiveTintColor: '#2563EB',
      }}>
      <Drawer.Screen
        name="Main"
        component={MainTabs}
        options={{title: 'AssistLink'}}
      />
      <Drawer.Screen name="Emergency" component={Emergency} />
      <Drawer.Screen name="HelpSupport" component={HelpSupport} />
    </Drawer.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
    </Stack.Navigator>
  );
}

function AppStack() {
  const {user} = useAuth();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainApp"
        component={DrawerNavigator}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProfileSetup"
        component={ProfileSetup}
        options={{title: 'Complete Profile'}}
      />
      <Stack.Screen
        name="ChatDetail"
        component={Chat}
        options={{title: 'Chat'}}
      />
    </Stack.Navigator>
  );
}

function AppNavigator() {
  const {user, loading} = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppNavigator />
        <Toast />
      </AppProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
});

export default App;
