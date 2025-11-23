import React from 'react';
import { View, FlatList, Text } from 'react-native';
import { useSelector } from 'react-redux';
import CourseCard from '../components/CourseCard';
import { lightTheme, darkTheme } from '../theme/colors';

export default function FavoritesScreen({ navigation }) {
  const favorites = useSelector(state => state.education.favorites);
  const isDark = useSelector(state => state.auth.isDarkMode);
  const theme = isDark ? darkTheme : lightTheme;

  return (
    <View style={{ flex: 1, backgroundColor: theme.background, padding: 15 }}>
      {favorites.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: theme.text, fontSize: 18 }}>No favorites yet!</Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CourseCard 
              item={item} 
              isDark={isDark}
              onPress={() => navigation.navigate('Details', { course: item })} 
            />
          )}
        />
      )}
    </View>
  );
}