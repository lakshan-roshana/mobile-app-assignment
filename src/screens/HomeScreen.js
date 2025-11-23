import React, { useEffect } from 'react';
import { View, FlatList, ActivityIndicator } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCourses } from '../store/educationSlice';
import CourseCard from '../components/CourseCard';
import { lightTheme, darkTheme } from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const { courses, status } = useSelector((state) => state.education);
  const isDark = useSelector((state) => state.auth.isDarkMode);
  const theme = isDark ? darkTheme : lightTheme;

  useEffect(() => {
    if (status === 'idle') dispatch(fetchCourses());
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: theme.background, padding: 15 }}>
      {status === 'loading' ? (
        <ActivityIndicator size="large" color={theme.primary} style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={courses}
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