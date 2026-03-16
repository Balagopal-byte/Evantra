import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS, CATEGORY_COLORS } from '../../constants/theme';
import useStore from '../../store/useStore';

const { width } = Dimensions.get('window');

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams();
  const event = useStore((s) => s.events.find((e) => e.id === id));
  const isRegistered = useStore((s) => s.registrations.includes(id));
  const registerForEvent = useStore((s) => s.registerForEvent);
  const unregisterFromEvent = useStore((s) => s.unregisterFromEvent);
  const isAdmin = useStore((s) => s.isAdmin);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  if (!event) {
    return (
      <View style={[styles.container, styles.center]}>
        <Ionicons name="alert-circle-outline" size={64} color={COLORS.textMuted} />
        <Text style={styles.errorText}>Event not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backLink}>
          <Text style={styles.backLinkText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const categoryColor = CATEGORY_COLORS[event.category] || COLORS.primary;
  const fillPercent = Math.round((event.registeredCount / event.maxAttendees) * 100);
  const spotsLeft = event.maxAttendees - event.registeredCount;

  const handleRegister = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.95, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 80, useNativeDriver: true }),
    ]).start(() => {
      if (isRegistered) {
        unregisterFromEvent(id);
      } else {
        registerForEvent(id);
        const msg = 'You have been registered for this event!';
        if (Platform.OS === 'web') {
          window.alert(msg);
        } else {
          Alert.alert('Registered!', msg);
        }
      }
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: event.image }} style={styles.heroImage} />
          <View style={styles.heroOverlay} />
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color={COLORS.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareBtn}>
            <Ionicons name="share-outline" size={22} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        <Animated.View
          style={[
            styles.content,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          {/* Category & Title */}
          <View style={styles.topSection}>
            <View style={[styles.categoryBadge, { backgroundColor: categoryColor }]}>
              <Text style={styles.categoryText}>{event.category}</Text>
            </View>
            <Text style={styles.title}>{event.title}</Text>
            <Text style={styles.organizer}>by {event.organizer}</Text>
          </View>

          {/* Info Cards */}
          <View style={styles.infoGrid}>
            <View style={styles.infoCard}>
              <Ionicons name="calendar" size={20} color={COLORS.primaryLight} />
              <Text style={styles.infoLabel}>Date</Text>
              <Text style={styles.infoValue}>{event.date}</Text>
            </View>
            <View style={styles.infoCard}>
              <Ionicons name="time" size={20} color={COLORS.primaryLight} />
              <Text style={styles.infoLabel}>Time</Text>
              <Text style={styles.infoValue}>{event.time}</Text>
            </View>
            <View style={styles.infoCard}>
              <Ionicons name="location" size={20} color={COLORS.primaryLight} />
              <Text style={styles.infoLabel}>Venue</Text>
              <Text style={styles.infoValue} numberOfLines={2}>{event.venue}</Text>
            </View>
            <View style={styles.infoCard}>
              <Ionicons name="people" size={20} color={COLORS.primaryLight} />
              <Text style={styles.infoLabel}>Capacity</Text>
              <Text style={styles.infoValue}>{event.maxAttendees}</Text>
            </View>
          </View>

          {/* Registration Progress */}
          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text style={styles.sectionTitle}>Registration</Text>
              <Text style={[styles.fillText, { color: fillPercent > 80 ? COLORS.warning : COLORS.success }]}>
                {fillPercent}% filled
              </Text>
            </View>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${fillPercent}%`, backgroundColor: categoryColor },
                ]}
              />
            </View>
            <View style={styles.progressInfo}>
              <Text style={styles.progressText}>
                <Text style={styles.progressBold}>{event.registeredCount}</Text> registered
              </Text>
              <Text style={styles.progressText}>
                <Text style={[styles.progressBold, { color: spotsLeft < 20 ? COLORS.warning : COLORS.success }]}>
                  {spotsLeft}
                </Text> spots left
              </Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.descSection}>
            <Text style={styles.sectionTitle}>About This Event</Text>
            <Text style={styles.descriptionText}>{event.description}</Text>
          </View>

          {/* What to Expect */}
          <View style={styles.expectSection}>
            <Text style={styles.sectionTitle}>What to Expect</Text>
            <View style={styles.expectList}>
              {[
                { icon: 'checkmark-circle', text: 'Free entry with registration' },
                { icon: 'gift', text: 'Refreshments provided' },
                { icon: 'ribbon', text: 'Certificate of participation' },
                { icon: 'camera', text: 'Photos & memories' },
              ].map((item, i) => (
                <View key={i} style={styles.expectItem}>
                  <Ionicons name={item.icon} size={18} color={COLORS.success} />
                  <Text style={styles.expectText}>{item.text}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={{ height: 100 }} />
        </Animated.View>
      </ScrollView>

      {/* Bottom Action */}
      {!isAdmin && (
        <Animated.View style={[styles.bottomBar, { transform: [{ scale: scaleAnim }] }]}>
          <View style={styles.bottomInfo}>
            <Text style={styles.bottomSpotsText}>{spotsLeft} spots left</Text>
            <Text style={styles.bottomFreeText}>Free Event</Text>
          </View>
          <TouchableOpacity
            style={[
              styles.registerBtn,
              isRegistered && styles.unregisterBtn,
            ]}
            onPress={handleRegister}
            activeOpacity={0.8}
          >
            <Ionicons
              name={isRegistered ? 'close-circle' : 'ticket'}
              size={20}
              color={COLORS.white}
            />
            <Text style={styles.registerBtnText}>
              {isRegistered ? 'Cancel Registration' : 'Register Now'}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.textSecondary,
    marginTop: SPACING.md,
  },
  backLink: {
    marginTop: SPACING.lg,
  },
  backLinkText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.primaryLight,
    fontWeight: FONTS.weights.semibold,
  },
  heroContainer: {
    position: 'relative',
    height: 280,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 10, 30, 0.3)',
  },
  backBtn: {
    position: 'absolute',
    top: 50,
    left: SPACING.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareBtn: {
    position: 'absolute',
    top: 50,
    right: SPACING.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    marginTop: -30,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.xxl,
    paddingTop: SPACING.xxl,
  },
  topSection: {
    marginBottom: SPACING.xxl,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    marginBottom: SPACING.md,
  },
  categoryText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
  title: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.heavy,
    color: COLORS.white,
    lineHeight: 36,
  },
  organizer: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.xxl,
  },
  infoCard: {
    width: (width - 48 - 8) / 2,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
  infoValue: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.white,
    marginTop: 2,
  },
  progressSection: {
    marginBottom: SPACING.xxl,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
  fillText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: COLORS.surface,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: SPACING.sm,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  progressBold: {
    fontWeight: FONTS.weights.bold,
    color: COLORS.primaryLight,
  },
  descSection: {
    marginBottom: SPACING.xxl,
  },
  descriptionText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginTop: SPACING.md,
  },
  expectSection: {
    marginBottom: SPACING.xxl,
  },
  expectList: {
    marginTop: SPACING.md,
    gap: SPACING.md,
  },
  expectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  expectText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.lg,
    paddingBottom: 30,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: SPACING.lg,
  },
  bottomInfo: {
    flex: 1,
  },
  bottomSpotsText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
  bottomFreeText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.success,
    fontWeight: FONTS.weights.medium,
  },
  registerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.full,
    gap: SPACING.sm,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  unregisterBtn: {
    backgroundColor: COLORS.error,
    shadowColor: COLORS.error,
  },
  registerBtnText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
});
