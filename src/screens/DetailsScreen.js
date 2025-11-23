import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/educationSlice';
import { lightTheme, darkTheme } from '../theme/colors';

export default function DetailsScreen({ route }) {
  const { course } = route.params;
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.education.favorites);
  const isDark = useSelector(state => state.auth.isDarkMode);
  const theme = isDark ? darkTheme : lightTheme;

  const isFav = favorites.some(fav => fav.id === course.id);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.background }}>
      <Image source={{ uri: course.cover }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: theme.text }]}>{course.title}</Text>
          <TouchableOpacity onPress={() => dispatch(toggleFavorite(course))}>
            <Feather name="heart" size={28} color={isFav ? 'red' : theme.text} fill={isFav ? 'red' : 'none'} />
          </TouchableOpacity>
        </View>
        <Text style={styles.author}>By {course.author}</Text>
        
        <View style={styles.metaContainer}>
          <Text style={[styles.metaText, { color: theme.text }]}>📅 Year: {course.year}</Text>
          <Text style={[styles.metaText, { color: theme.text }]}>🏢 Publisher: {course.publisher}</Text>
          <Text style={[styles.metaText, { color: theme.text }]}>📄 Pages: {course.pages}</Text>
        </View>

        <Text style={[styles.desc, { color: theme.text }]}>
          This is a placeholder description for the selected book. In a real app, this would come from the API details endpoint.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 300, resizeMode: 'contain', backgroundColor: '#ddd' },
  content: { padding: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', flex: 1, marginRight: 10 },
  author: { fontSize: 16, color: '#888', marginTop: 5, marginBottom: 20 },
  metaContainer: { marginBottom: 20, padding: 10, backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: 8 },
  metaText: { fontSize: 14, marginBottom: 5 },
  desc: { fontSize: 16, lineHeight: 24, opacity: 0.8 },
});