import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS, FONTS, SPACING, RADIUS, CATEGORIES } from '../../constants/theme';
import useStore from '../../store/useStore';

const eventCategories = CATEGORIES.filter((c) => c !== 'All');

export default function CreateEventScreen() {
  const addEvent = useStore((s) => s.addEvent);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [venue, setVenue] = useState('');
  const [category, setCategory] = useState('');
  const [maxAttendees, setMaxAttendees] = useState('');
  const [organizer, setOrganizer] = useState('');
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handleCreate = () => {
    if (!title || !description || !date || !time || !venue || !category) {
      const showAlert = Platform.OS === 'web' ? window.alert : Alert.alert;
      showAlert('Missing Fields', 'Please fill in all required fields.');
      return;
    }

    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.96, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 80, useNativeDriver: true }),
    ]).start(() => {
      addEvent({
        title,
        description,
        date,
        time,
        venue,
        category,
        maxAttendees: parseInt(maxAttendees) || 100,
        organizer: organizer || 'Admin',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
        isFeatured: false,
      });

      // Clear form
      setTitle('');
      setDescription('');
      setDate('');
      setTime('');
      setVenue('');
      setCategory('');
      setMaxAttendees('');
      setOrganizer('');

      if (Platform.OS === 'web') {
        window.alert('Event created successfully!');
      } else {
        Alert.alert('Success', 'Event created successfully!');
      }
      router.push('/(tabs)/home');
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Create Event</Text>
        <Text style={styles.headerSubtitle}>Fill in the details below</Text>
      </View>

      <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Event Title *</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="text-outline" size={18} color={COLORS.textMuted} />
            <TextInput
              style={styles.input}
              placeholder="e.g. TechFest 2026"
              placeholderTextColor={COLORS.textMuted}
              value={title}
              onChangeText={setTitle}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description *</Text>
          <View style={[styles.inputContainer, styles.textArea]}>
            <TextInput
              style={[styles.input, styles.textAreaInput]}
              placeholder="Describe your event..."
              placeholderTextColor={COLORS.textMuted}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>Date *</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="calendar-outline" size={18} color={COLORS.textMuted} />
              <TextInput
                style={styles.input}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={COLORS.textMuted}
                value={date}
                onChangeText={setDate}
              />
            </View>
          </View>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>Time *</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="time-outline" size={18} color={COLORS.textMuted} />
              <TextInput
                style={styles.input}
                placeholder="10:00 AM"
                placeholderTextColor={COLORS.textMuted}
                value={time}
                onChangeText={setTime}
              />
            </View>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Venue *</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="location-outline" size={18} color={COLORS.textMuted} />
            <TextInput
              style={styles.input}
              placeholder="e.g. Main Auditorium"
              placeholderTextColor={COLORS.textMuted}
              value={venue}
              onChangeText={setVenue}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category *</Text>
          <View style={styles.categoryGrid}>
            {eventCategories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.categoryOption, category === cat && styles.categoryOptionActive]}
                onPress={() => setCategory(cat)}
              >
                <Text style={[styles.categoryOptionText, category === cat && styles.categoryOptionTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>Max Attendees</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="people-outline" size={18} color={COLORS.textMuted} />
              <TextInput
                style={styles.input}
                placeholder="100"
                placeholderTextColor={COLORS.textMuted}
                value={maxAttendees}
                onChangeText={setMaxAttendees}
                keyboardType="numeric"
              />
            </View>
          </View>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>Organizer</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={18} color={COLORS.textMuted} />
              <TextInput
                style={styles.input}
                placeholder="Dept/Club"
                placeholderTextColor={COLORS.textMuted}
                value={organizer}
                onChangeText={setOrganizer}
              />
            </View>
          </View>
        </View>

        <Animated.View style={[styles.createBtnWrapper, { transform: [{ scale: scaleAnim }] }]}>
          <TouchableOpacity style={styles.createBtn} onPress={handleCreate} activeOpacity={0.8}>
            <Ionicons name="add-circle-outline" size={22} color={COLORS.white} />
            <Text style={styles.createBtnText}>Create Event</Text>
          </TouchableOpacity>
        </Animated.View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.xxl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  headerTitle: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
  headerSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  form: {
    paddingHorizontal: SPACING.xxl,
  },
  inputGroup: {
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    height: 50,
    gap: SPACING.sm,
  },
  input: {
    flex: 1,
    fontSize: FONTS.sizes.md,
    color: COLORS.white,
  },
  textArea: {
    height: 110,
    alignItems: 'flex-start',
    paddingTop: SPACING.md,
  },
  textAreaInput: {
    height: 90,
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  categoryOption: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryOptionActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryOptionText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.medium,
    color: COLORS.textSecondary,
  },
  categoryOptionTextActive: {
    color: COLORS.white,
  },
  createBtnWrapper: {
    marginTop: SPACING.xl,
  },
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    height: 56,
    gap: SPACING.sm,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  createBtnText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
});
