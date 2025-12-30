import React, {createContext, useContext, useState, useEffect} from 'react';
import Geolocation from 'react-native-geolocation-service';
import {Platform, PermissionsAndroid} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppContext = createContext({});

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({children}) => {
  const [accessibility, setAccessibility] = useState({
    largeText: false,
    highContrast: false,
    screenReader: false,
  });

  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);

  useEffect(() => {
    // Load accessibility preferences from AsyncStorage
    AsyncStorage.getItem('accessibility').then(saved => {
      if (saved) {
        setAccessibility(JSON.parse(saved));
      }
    });
  }, []);

  useEffect(() => {
    // Save accessibility preferences
    AsyncStorage.setItem('accessibility', JSON.stringify(accessibility));
  }, [accessibility]);

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        return false;
      }
    }
    return true;
  };

  const getLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      setLocationError('Location permission denied');
      return;
    }

    Geolocation.getCurrentPosition(
      position => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLocationError(null);
      },
      error => {
        setLocationError(error.message);
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };

  const toggleAccessibility = key => {
    setAccessibility(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const value = {
    accessibility,
    toggleAccessibility,
    location,
    locationError,
    getLocation,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
