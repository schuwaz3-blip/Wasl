import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, PanResponder, Pressable, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AppText, BackButton, Button, GlassCard, Screen, useScale } from '../../../src/components/ui';
import { CheckIcon } from '../../../src/components/icons';
import { CONTENT, ContentType, OPTIONS, STAGES, availableTypes, verseKeyOf } from '../../../src/data/content';
import { useVerse } from '../../../src/lib/verse';
import { fonts, useTheme } from '../../../src/theme';

export default function Detail() {
  const router = useRouter();
  const { colors } = useTheme();
  const { s } = useScale();
  const { id, type } = useLocalSearchParams<{ id: string; type: string }>();
  const types = availableTypes(id);
  const entry = CONTENT[id]?.[type as ContentType];
  const option = OPTIONS.find((o) => o.type === type);
  // Verse text comes from the Quran Foundation; the bundled text is the fallback.
  const { verse, state } = useVerse(entry && type === 'verse' ? verseKeyOf(entry) : undefined);
  const arabic = verse?.arabic ?? entry?.arabic;
  const text = verse?.translation ?? entry?.text;

  // Steps the person has ticked off on this page.
  const [done, setDone] = useState<Set<number>>(new Set());
  useEffect(() => setDone(new Set()), [id, type]);
  const toggle = (i: number) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const index = types.indexOf(type as ContentType);
  const prev = index > 0 ? types[index - 1] : undefined;
  const next = index >= 0 && index < types.length - 1 ? types[index + 1] : undefined;
  const go = (t?: ContentType) => t && router.replace(`/detail/${id}/${t}`);

  // Keep the latest values for the swipe handler.
  const latest = useRef({ prev, next, go });
  latest.current = { prev, next, go };

  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 20 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
      onPanResponderRelease: (_, g) => {
        if (Math.abs(g.dx) < 60) return;
        const l = latest.current;
        l.go(g.dx < 0 ? l.next : l.prev);
      },
    })
  ).current;

  if (!entry || !option) {
    return (
      <Screen>
        <BackButton />
        <AppText variant="muted">This content is not available yet.</AppText>
      </Screen>
    );
  }

  return (
    <View style={{ flex: 1 }} {...pan.panHandlers}>
      <Screen art={STAGES.some((x) => x.id === id)}>
        <BackButton />
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 18 }}>
          {types.map((t) => (
            <View
              key={t}
              style={{
                flex: 1,
                height: 5,
                borderRadius: 3,
                backgroundColor: t === type ? colors.highlight : colors.glassBorder,
              }}
            />
          ))}
        </View>
        <AppText variant="heading" style={{ marginBottom: 16 }}>
          {option.title}
        </AppText>

        <GlassCard>
          <AppText variant="ref">{entry.ref}</AppText>
          {arabic ? (
            <View
              style={{
                marginTop: 14,
                marginBottom: 6,
                paddingVertical: 14 * s,
                paddingHorizontal: 12 * s,
                borderRadius: 18,
                borderWidth: 1,
                borderColor: colors.accent,
                backgroundColor: 'rgba(212,175,55,0.06)',
              }}
            >
              <AppText variant="arabic">{arabic}</AppText>
            </View>
          ) : null}
          {text ? (
            <AppText
              style={{
                marginTop: 12,
                fontFamily: type === 'verse' ? fonts.title : fonts.body,
                fontSize: (type === 'verse' ? 18 : 16) * s,
                lineHeight: (type === 'verse' ? 28 : 25) * s,
              }}
            >
              {text}
            </AppText>
          ) : state === 'loading' ? (
            <ActivityIndicator color={colors.highlight} style={{ marginVertical: 16 }} />
          ) : (
            <AppText variant="muted" style={{ marginTop: 8 }}>
              The verse could not load. Check your connection and try again.
            </AppText>
          )}
          {verse ? (
            <AppText variant="small" style={{ marginTop: 12, textAlign: 'left' }}>
              Text: Quran Foundation. Translation: Saheeh International.
            </AppText>
          ) : null}
        </GlassCard>

        <GlassCard>
          <AppText variant="cardTitle">Putting it into action</AppText>
          <AppText variant="muted" style={{ marginBottom: 4 }}>
            Tap a step when you have done it.
          </AppText>
          {entry.steps.map((step, i) => {
            const on = done.has(i);
            return (
              <Pressable
                key={i}
                onPress={() => toggle(i)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: on }}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 14 }}
              >
                <View
                  style={{
                    width: 30 * s,
                    height: 30 * s,
                    borderRadius: 15 * s,
                    borderWidth: 1.5,
                    borderColor: on ? colors.accent : colors.glassBorder,
                    backgroundColor: on ? colors.accent : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {on ? (
                    <CheckIcon color={colors.bg1} />
                  ) : (
                    <AppText style={{ fontFamily: fonts.bodyBold, fontSize: 13 * s, color: colors.accent }}>
                      {i + 1}
                    </AppText>
                  )}
                </View>
                <AppText style={{ flex: 1, opacity: on ? 0.6 : 1, textDecorationLine: on ? 'line-through' : 'none' }}>
                  {step}
                </AppText>
              </Pressable>
            );
          })}
        </GlassCard>

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 4 }}>
          <View style={{ flex: 1 }}>
            {prev ? <Button kind="glass" label="‹  Previous" onPress={() => go(prev)} /> : null}
          </View>
          <View style={{ flex: 1 }}>
            {next ? (
              <Button kind="glass" label="Next  ›" onPress={() => go(next)} />
            ) : (
              <Button label="Home" onPress={() => router.dismissTo('/home')} />
            )}
          </View>
        </View>

        <AppText variant="small" style={{ marginTop: 6 }}>
          {type === 'verse'
            ? 'The action steps are suggestions from WASL, pending review.'
            : 'Sample content, pending scholar review.'}
        </AppText>
      </Screen>
    </View>
  );
}
