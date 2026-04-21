import { memo } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import type { Exercise } from '@/types/exercise';
import { TagChip } from './TagChip';

const SWIPE_LIMIT = 120;

export const ExerciseCard = memo(
  ({ exercise, onReact }: { exercise: Exercise; onReact: (reaction: 'like' | 'dislike') => void }) => {
    const x = useSharedValue(0);

    const pan = Gesture.Pan()
      .onUpdate((event) => {
        x.value = event.translationX;
      })
      .onEnd(() => {
        if (x.value > SWIPE_LIMIT) {
          x.value = withSpring(400);
          runOnJS(onReact)('like');
        } else if (x.value < -SWIPE_LIMIT) {
          x.value = withSpring(-400);
          runOnJS(onReact)('dislike');
        } else {
          x.value = withSpring(0);
        }
      });

    const cardStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: x.value }, { rotate: `${x.value / 25}deg` }]
    }));

    const overlayStyle = useAnimatedStyle(() => ({
      opacity: Math.min(Math.abs(x.value) / SWIPE_LIMIT, 1)
    }));

    return (
      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.card, cardStyle]}>
          <Animated.View style={[styles.overlay, overlayStyle]}>
            <Text style={styles.overlayText}>{x.value >= 0 ? 'Подходит' : 'Пропустить'}</Text>
          </Animated.View>
          <Image source={{ uri: exercise.image }} style={styles.image} />
          <Text style={styles.title}>{exercise.title}</Text>
          <View style={styles.tags}>
            <TagChip label={exercise.primaryMuscles[0]} />
            <TagChip label={exercise.level === 'novice' ? 'Новичок' : exercise.level === 'intermediate' ? 'Средний' : 'Продвинутый'} />
            <TagChip label={`${exercise.durationMin} мин`} />
          </View>
          <Text style={styles.description}>{exercise.description}</Text>
        </Animated.View>
      </GestureDetector>
    );
  }
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 28,
    padding: 18,
    shadowColor: '#10152A',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 14,
    elevation: 5
  },
  image: { width: '100%', height: 240, borderRadius: 20, backgroundColor: '#EEF2F9' },
  title: { fontSize: 30, fontWeight: '800', color: '#111A38', marginTop: 12 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  description: { color: '#5D6684', marginTop: 12, fontSize: 15, lineHeight: 21 },
  overlay: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 5,
    backgroundColor: '#B7EA32',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  overlayText: { fontWeight: '800', color: '#111A38' }
});
