import { useLocalSearchParams, useRouter } from 'expo-router';
import { AppText, BackButton, OptionRow, Screen, useScale } from '../../src/components/ui';
import { BookIcon, LanternIcon, LeafIcon } from '../../src/components/icons';
import { ContentType, OPTIONS, STAGES, availableTypes, hasEntry, titleOf } from '../../src/data/content';
import { useTheme } from '../../src/theme';

export default function Options() {
  const router = useRouter();
  const { colors } = useTheme();
  const { s } = useScale();
  const { id } = useLocalSearchParams<{ id: string }>();
  const any = availableTypes(id).length > 0;

  const icon = (t: ContentType) => {
    const p = { color: colors.accent, size: 26 * s };
    return t === 'verse' ? <BookIcon {...p} /> : t === 'prophetic' ? <LanternIcon {...p} /> : <LeafIcon {...p} />;
  };

  return (
    <Screen art={STAGES.some((x) => x.id === id)}>
      <BackButton />
      <AppText variant="heading">{titleOf(id)}</AppText>
      <AppText variant="muted" style={{ marginBottom: 22 }}>
        {any ? 'Choose how you want guidance.' : 'Content for this is coming soon.'}
      </AppText>
      {OPTIONS.map((o) => {
        const available = hasEntry(id, o.type);
        return (
          <OptionRow
            key={o.type}
            icon={icon(o.type)}
            title={o.title}
            hint={o.hint}
            disabled={!available}
            onPress={() => router.push(`/detail/${id}/${o.type}`)}
          />
        );
      })}
    </Screen>
  );
}
