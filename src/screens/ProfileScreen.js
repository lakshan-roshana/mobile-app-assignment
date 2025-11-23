import React from 'react';
import { View, Text, Switch, Button, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser, toggleTheme } from '../store/authSlice';
import { lightTheme, darkTheme } from '../theme/colors';

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const { user, isDarkMode } = useSelector(state => state.auth);
  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.text, { color: theme.text }]}>Welcome, {user}</Text>
      
      <View style={styles.row}>
        <Text style={[styles.text, { color: theme.text }]}>Dark Mode</Text>
        <Switch value={isDarkMode} onValueChange={() => dispatch(toggleTheme())} />
      </View>

      <Button title="Logout" color="red" onPress={() => dispatch(logoutUser())} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18, marginBottom: 20 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 40, gap: 10 }
});