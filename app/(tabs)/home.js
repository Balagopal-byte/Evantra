import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  Animated,
  Dimensions,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS, FONTS, SPACING, RADIUS, CATEGORIES, CATEGORY_COLORS } from '../../constants/theme';
import useStore from '../../store/useStore';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 48;

function EventCard({ event, index }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const isRegistered = useStore((s) => s.isRegistered(event.id));
  const categoryColor = CATEGORY_COLORS[event.category] || COLORS.primary;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      delay: index * 100,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity: fadeAnim,
          transform: [
            {
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [30, 0],
              }),
            },
          ],
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => router.push({ pathname: '/event/[id]', params: { id: event.id } })}
      >
        <Image source={{ uri: event.image }} style={styles.cardImage} />
        <View style={styles.cardOverlay}>
          <View style={[styles.categoryBadge, { backgroundColor: categoryColor }]}>
            <Text style={styles.categoryBadgeText}>{event.category}</Text>
          </View>
          {isRegistered && (
            <View style={styles.registeredBadge}>
              <Ionicons name="checkmark-circle" size={14} color={COLORS.success} />
              <Text style={styles.registeredText}>Registered</Text>
            </View>
          )}
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {event.title}
          </Text>
          <Text style={styles.cardDescription} numberOfLines={2}>
            {event.description}
          </Text>
          <View style={styles.cardMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="calendar-outline" size={14} color={COLORS.primaryLight} />
              <Text style={styles.metaText}>{event.date}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="location-outline" size={14} color={COLORS.primaryLight} />
              <Text style={styles.metaText} numberOfLines={1}>
                {event.venue}
              </Text>
            </View>
          </View>
          <View style={styles.cardFooter}>
            <View style={styles.attendeeInfo}>
              <Text style={styles.attendeeCount}>{event.registeredCount}</Text>
              <Text style={styles.attendeeLabel}> / {event.maxAttendees} spots</Text>
            </View>
            <View
              style={[
                styles.progressBar,
                {
                  width: `${Math.min(100, (event.registeredCount / event.maxAttendees) * 100)}%`,
                  backgroundColor: categoryColor,
                },
              ]}
            />
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

function FeaturedCard({ event }) {
  const categoryColor = CATEGORY_COLORS[event.category] || COLORS.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.featuredCard}
      onPress={() => router.push({ pathname: '/event/[id]', params: { id: event.id } })}
    >
      <Image source={{ uri: event.image }} style={styles.featuredImage} />
      <View style={styles.featuredOverlay}>
        <View style={[styles.categoryBadge, { backgroundColor: categoryColor }]}>
          <Text style={styles.categoryBadgeText}>{event.category}</Text>
        </View>
        <View style={styles.featuredContent}>
          <Text style={styles.featuredTitle}>{event.title}</Text>
          <View style={styles.featuredMeta}>
            <Ionicons name="calendar" size={14} color={COLORS.white} />
            <Text style={styles.featuredMetaText}>{event.date}</Text>
            <Ionicons name="time" size={14} color={COLORS.white} style={{ marginLeft: 12 }} />
            <Text style={styles.featuredMetaText}>{event.time}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  const user = useStore((s) => s.user);
  const events = useStore((s) => s.events);
  const searchQuery = useStore((s) => s.searchQuery);
  const selectedCategory = useStore((s) => s.selectedCategory);
  const setSearchQuery = useStore((s) => s.setSearchQuery);
  const setSelectedCategory = useStore((s) => s.setSelectedCategory);
  const getFilteredEvents = useStore((s) => s.getFilteredEvents);

  const filteredEvents = getFilteredEvents();
  const featuredEvents = events.filter((e) => e.isFeatured);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            {/* Header */}
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>
                  Hello, {user?.name?.split(' ')[0] || 'there'} 👋
                </Text>
                <Text style={styles.subtitle}>Discover amazing events</Text>
              </View>
              <TouchableOpacity style={styles.notifBtn}>
                <Ionicons name="notifications-outline" size={24} color={COLORS.white} />
                <View style={styles.notifDot} />
              </TouchableOpacity>
            </View>

            {/* Search */}
            <View style={styles.searchContainer}>
              <Ionicons name="search-outline" size={20} color={COLORS.textMuted} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search events..."
                placeholderTextColor={COLORS.textMuted}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <Ionicons name="close-circle" size={20} color={COLORS.textMuted} />
                </TouchableOpacity>
              )}
            </View>

            {/* Featured */}
            {featuredEvents.length > 0 && !searchQuery && (
              <View style={styles.sectionContainer}>
                <Text style={styles.sectionTitle}>🔥 Featured Events</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingRight: SPACING.xxl }}
                >
                  {featuredEvents.map((event) => (
                    <FeaturedCard key={event.id} event={event} />
                  ))}
                </ScrollView>
              </View>
            )}

            {/* Categories */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryList}
            >
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryChip,
                    selectedCategory === cat && styles.categoryChipActive,
                  ]}
                  onPress={() => setSelectedCategory(cat)}
                >
                  <Text
                    style={[
                      styles.categoryChipText,
                      selectedCategory === cat && styles.categoryChipTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Events header */}
            <View style={styles.eventsHeader}>
              <Text style={styles.sectionTitle}>
                {selectedCategory === 'All' ? 'All Events' : selectedCategory}
              </Text>
              <Text style={styles.eventCount}>{filteredEvents.length} events</Text>
            </View>
          </>
        }
        renderItem={({ item, index }) => <EventCard event={item} index={index} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="calendar-outline" size={64} color={COLORS.textMuted} />
            <Text style={styles.emptyText}>No events found</Text>
            <Text style={styles.emptySubtext}>Try a different search or category</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xxl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  greeting: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
  subtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    marginHorizontal: SPACING.xxl,
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.lg,
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    fontSize: FONTS.sizes.md,
    color: COLORS.white,
    marginLeft: SPACING.sm,
  },
  sectionContainer: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
    paddingHorizontal: SPACING.xxl,
    marginBottom: SPACING.md,
  },
  featuredCard: {
    width: width * 0.75,
    height: 180,
    borderRadius: RADIUS.lg,
    marginLeft: SPACING.xxl,
    overflow: 'hidden',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'space-between',
    padding: SPACING.lg,
  },
  featuredContent: {
    justifyContent: 'flex-end',
  },
  featuredTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
  featuredMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
    gap: 4,
  },
  featuredMetaText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.white,
    marginLeft: 4,
  },
  categoryList: {
    paddingHorizontal: SPACING.xxl,
    paddingBottom: SPACING.xl,
    gap: SPACING.sm,
  },
  categoryChip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryChipText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.textSecondary,
  },
  categoryChipTextActive: {
    color: COLORS.white,
  },
  eventsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xxl,
    marginBottom: SPACING.md,
  },
  eventCount: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textMuted,
  },
  card: {
    marginHorizontal: SPACING.xxl,
    marginBottom: SPACING.lg,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  cardOverlay: {
    position: 'absolute',
    top: SPACING.md,
    left: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryBadge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  categoryBadgeText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
  registeredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    gap: 4,
  },
  registeredText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.success,
  },
  cardContent: {
    padding: SPACING.lg,
  },
  cardTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  cardDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  cardMeta: {
    flexDirection: 'row',
    gap: SPACING.lg,
    marginBottom: SPACING.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
  },
  cardFooter: {
    gap: SPACING.sm,
  },
  attendeeInfo: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  attendeeCount: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.primaryLight,
  },
  attendeeLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textMuted,
  },
  progressBar: {
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    gap: SPACING.sm,
  },
  emptyText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textSecondary,
  },
  emptySubtext: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textMuted,
  },
});
