import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS, FONTS, SPACING, RADIUS, CATEGORY_COLORS } from '../../constants/theme';
import useStore from '../../store/useStore';

function TicketCard({ event, index }) {
  const unregister = useStore((s) => s.unregisterFromEvent);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const categoryColor = CATEGORY_COLORS[event.category] || COLORS.primary;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      delay: index * 80,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.ticketCard,
        {
          opacity: fadeAnim,
          transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => router.push({ pathname: '/event/[id]', params: { id: event.id } })}
      >
        <View style={styles.ticketTop}>
          <Image source={{ uri: event.image }} style={styles.ticketImage} />
          <View style={styles.ticketInfo}>
            <View style={[styles.ticketCategoryDot, { backgroundColor: categoryColor }]} />
            <Text style={styles.ticketCategory}>{event.category}</Text>
          </View>
        </View>
        <View style={styles.ticketDivider}>
          <View style={[styles.dividerCircle, styles.dividerLeft]} />
          <View style={styles.dividerLine} />
          <View style={[styles.dividerCircle, styles.dividerRight]} />
        </View>
        <View style={styles.ticketBottom}>
          <Text style={styles.ticketTitle} numberOfLines={1}>{event.title}</Text>
          <View style={styles.ticketMeta}>
            <View style={styles.ticketMetaItem}>
              <Ionicons name="calendar-outline" size={14} color={COLORS.primaryLight} />
              <Text style={styles.ticketMetaText}>{event.date}</Text>
            </View>
            <View style={styles.ticketMetaItem}>
              <Ionicons name="time-outline" size={14} color={COLORS.primaryLight} />
              <Text style={styles.ticketMetaText}>{event.time}</Text>
            </View>
          </View>
          <View style={styles.ticketActions}>
            <View style={styles.ticketId}>
              <Ionicons name="qr-code-outline" size={16} color={COLORS.textMuted} />
              <Text style={styles.ticketIdText}>#{event.id.padStart(6, '0')}</Text>
            </View>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => unregister(event.id)}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

function AdminManageCard({ event, index }) {
  const deleteEvent = useStore((s) => s.deleteEvent);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const categoryColor = CATEGORY_COLORS[event.category] || COLORS.primary;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      delay: index * 80,
      useNativeDriver: true,
    }).start();
  }, []);

  const fillPercent = Math.round((event.registeredCount / event.maxAttendees) * 100);

  return (
    <Animated.View style={[styles.manageCard, { opacity: fadeAnim }]}>
      <View style={styles.manageHeader}>
        <View style={styles.manageLeft}>
          <View style={[styles.ticketCategoryDot, { backgroundColor: categoryColor }]} />
          <Text style={styles.manageTitle} numberOfLines={1}>{event.title}</Text>
        </View>
        <TouchableOpacity onPress={() => deleteEvent(event.id)}>
          <Ionicons name="trash-outline" size={20} color={COLORS.error} />
        </TouchableOpacity>
      </View>
      <View style={styles.manageMeta}>
        <Text style={styles.manageMetaText}>📅 {event.date}  ⏰ {event.time}</Text>
        <Text style={styles.manageMetaText}>📍 {event.venue}</Text>
      </View>
      <View style={styles.manageStats}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{event.registeredCount}</Text>
          <Text style={styles.statLabel}>Registered</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{event.maxAttendees}</Text>
          <Text style={styles.statLabel}>Capacity</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: fillPercent > 80 ? COLORS.warning : COLORS.success }]}>
            {fillPercent}%
          </Text>
          <Text style={styles.statLabel}>Filled</Text>
        </View>
      </View>
    </Animated.View>
  );
}

export default function TicketsScreen() {
  const isAdmin = useStore((s) => s.isAdmin);
  const events = useStore((s) => s.events);
  const registrations = useStore((s) => s.registrations);

  if (isAdmin) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>Manage Events</Text>
          <Text style={styles.screenSubtitle}>{events.length} total events</Text>
        </View>
        <FlatList
          data={events}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => <AdminManageCard event={item} index={index} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    );
  }

  const registeredEvents = events.filter((e) => registrations.includes(e.id));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screenHeader}>
        <Text style={styles.screenTitle}>My Tickets</Text>
        <Text style={styles.screenSubtitle}>{registeredEvents.length} upcoming events</Text>
      </View>
      <FlatList
        data={registeredEvents}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => <TicketCard event={item} index={index} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="ticket-outline" size={64} color={COLORS.textMuted} />
            <Text style={styles.emptyText}>No Tickets Yet</Text>
            <Text style={styles.emptySubtext}>Register for events to see your tickets here</Text>
            <TouchableOpacity style={styles.exploreBtn} onPress={() => router.push('/(tabs)/home')}>
              <Text style={styles.exploreBtnText}>Explore Events</Text>
            </TouchableOpacity>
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
  screenHeader: {
    paddingHorizontal: SPACING.xxl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  screenTitle: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
  screenSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  list: {
    paddingHorizontal: SPACING.xxl,
    paddingBottom: 20,
  },
  ticketCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  ticketTop: {
    position: 'relative',
  },
  ticketImage: {
    width: '100%',
    height: 120,
  },
  ticketInfo: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    gap: 6,
  },
  ticketCategoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  ticketCategory: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.white,
  },
  ticketDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: -1,
  },
  dividerCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.background,
  },
  dividerLeft: {
    marginLeft: -10,
  },
  dividerRight: {
    marginRight: -10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  ticketBottom: {
    padding: SPACING.lg,
  },
  ticketTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
    marginBottom: SPACING.sm,
  },
  ticketMeta: {
    flexDirection: 'row',
    gap: SPACING.lg,
    marginBottom: SPACING.md,
  },
  ticketMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ticketMetaText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  ticketActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ticketId: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ticketIdText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textMuted,
  },
  cancelBtn: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
  },
  cancelBtnText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.error,
  },
  manageCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  manageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  manageLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flex: 1,
    marginRight: SPACING.md,
  },
  manageTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
    flex: 1,
  },
  manageMeta: {
    gap: 2,
    marginBottom: SPACING.md,
  },
  manageMetaText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  manageStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.primaryLight,
  },
  statLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 80,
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
    textAlign: 'center',
  },
  exploreBtn: {
    marginTop: SPACING.lg,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
  },
  exploreBtnText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.white,
  },
});
