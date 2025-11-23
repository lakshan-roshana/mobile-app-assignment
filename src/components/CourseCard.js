import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function CourseCard({ item, onPress, isDark }) {
  const themeStyles = {
    backgroundColor: isDark ? '#1E1E1E' : '#FFFFFF',
    shadowColor: isDark ? '#000' : '#ccc',
  };
  const textColor = isDark ? '#FFF' : '#333';

  return (
    <TouchableOpacity style={[styles.card, themeStyles]} onPress={onPress}>
      <Image source={{ uri: item.cover }} style={styles.image} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={[styles.title, { color: textColor }]} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.author}>{item.author}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.status}</Text>
        </View>
      </View>
      <Feather name="chevron-right" size={24} color={isDark ? '#FFF' : '#ccc'} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 3, // Android Shadow
    shadowOffset: { width: 0, height: 2 }, // iOS Shadow
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: { width: 60, height: 80, borderRadius: 8 },
  info: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: 'bold' },
  author: { fontSize: 14, color: '#888', marginTop: 4 },
  badge: { marginTop: 6, backgroundColor: '#E3F2FD', alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  badgeText: { color: '#2196F3', fontSize: 12, fontWeight: '600' }
});