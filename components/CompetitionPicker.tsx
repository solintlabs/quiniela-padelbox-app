import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fontFamily, fontSize, radius, spacing } from '@/lib/theme';
import {
  saasApi,
  type SaasLeague,
  type SaasPickType,
  type SaasSportId,
} from '@/lib/saas-api';

/**
 * Deporte → liga → cómo se juega. Mismo flujo que el alta web.
 *
 * Antes la app creaba la quiniela SIN competición y mandaba al panel web a
 * añadirla: ahí se perdieron los organizadores reales. Ahora se elige aquí.
 */
export interface CompetitionChoice {
  sport: SaasSportId;
  provider: 'ESPN' | 'MANUAL';
  league: SaasLeague | null;
  name: string;
  pickType: SaasPickType;
  useConfidence: boolean;
}

export const INITIAL_CHOICE: CompetitionChoice = {
  sport: 'soccer',
  provider: 'ESPN',
  league: null,
  name: '',
  pickType: 'SCORE',
  useConfidence: false,
};

export function choiceIsReady(c: CompetitionChoice): boolean {
  return c.provider === 'MANUAL' ? c.name.trim().length >= 2 : c.league !== null;
}

export function choiceToBody(c: CompetitionChoice) {
  return {
    name: c.name.trim() || c.league?.name || 'Mi competición',
    provider: c.provider,
    sport: c.sport,
    espnSlug: c.provider === 'ESPN' ? c.league?.slug : undefined,
    pickType: c.pickType,
    useConfidence: c.pickType === 'WINNER' && c.useConfidence,
  };
}

const SPORTS: { id: SaasSportId; label: string; emoji: string; defaultPick: SaasPickType }[] = [
  { id: 'soccer', label: 'Fútbol', emoji: '⚽', defaultPick: 'SCORE' },
  { id: 'football', label: 'Fútbol americano', emoji: '🏈', defaultPick: 'WINNER' },
  { id: 'basketball', label: 'Baloncesto', emoji: '🏀', defaultPick: 'WINNER' },
  { id: 'hockey', label: 'Hockey', emoji: '🏒', defaultPick: 'WINNER' },
  { id: 'baseball', label: 'Béisbol', emoji: '⚾', defaultPick: 'WINNER' },
];

interface GameOption {
  id: string;
  pickType: SaasPickType;
  useConfidence: boolean;
  title: string;
  detail: string;
}

function gameOptions(sport: SaasSportId, provider: 'ESPN' | 'MANUAL'): GameOption[] {
  const score: GameOption = {
    id: 'score',
    pickType: 'SCORE',
    useConfidence: false,
    title: 'Marcador exacto',
    detail: 'Se pronostica el resultado. Más puntos por clavarlo.',
  };
  const winner: GameOption = {
    id: 'winner',
    pickType: 'WINNER',
    useConfidence: false,
    title: sport === 'soccer' ? 'Quiniela 1X2' : "Pick'em",
    detail: sport === 'soccer' ? 'Local, empate o visitante.' : 'Eliges quién gana cada partido.',
  };
  const confidence: GameOption = {
    id: 'confidence',
    pickType: 'WINNER',
    useConfidence: true,
    title: "Pick'em con confianza",
    detail: 'Repartes puntos: el pick que más te fías vale más.',
  };
  const survivor: GameOption = {
    id: 'survivor',
    pickType: 'SURVIVOR',
    useConfidence: false,
    title: 'Survivor',
    detail: 'Un equipo por jornada, sin repetir. Si pierde, fuera.',
  };
  if (provider === 'MANUAL') return [score, winner];
  if (sport === 'soccer') return [score, winner, survivor];
  return [winner, confidence, survivor];
}

function optionId(c: CompetitionChoice): string {
  if (c.pickType === 'SCORE') return 'score';
  if (c.pickType === 'SURVIVOR') return 'survivor';
  return c.useConfidence ? 'confidence' : 'winner';
}

export function CompetitionPicker({
  value,
  onChange,
  accent = colors.accent,
}: {
  value: CompetitionChoice;
  onChange: (next: CompetitionChoice) => void;
  accent?: string;
}) {
  const [query, setQuery] = useState('');
  const [leagues, setLeagues] = useState<SaasLeague[]>([]);
  const [warning, setWarning] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const set = (patch: Partial<CompetitionChoice>) => onChange({ ...value, ...patch });

  useEffect(() => {
    if (value.provider !== 'ESPN') return;
    const q = value.sport === 'soccer' ? query.trim() : '';
    if (q.length === 1) return;
    let cancelled = false;
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const b = await saasApi.leagues(value.sport, q);
        if (cancelled) return;
        setLeagues(b.leagues ?? []);
        setWarning(b.warning ?? null);
      } catch {
        if (cancelled) return;
        setLeagues([]);
        setWarning('No se pudo cargar el catálogo. Prueba otra vez o créala a mano.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, q ? 300 : 0);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [value.sport, value.provider, query]);

  function chooseSport(id: SaasSportId | 'MANUAL') {
    setQuery('');
    if (id === 'MANUAL') {
      onChange({
        ...value,
        provider: 'MANUAL',
        league: null,
        pickType: value.pickType === 'SURVIVOR' ? 'SCORE' : value.pickType,
        useConfidence: false,
      });
      return;
    }
    const sport = SPORTS.find((s) => s.id === id)!;
    onChange({
      ...value,
      sport: id,
      provider: 'ESPN',
      league: null,
      name: '',
      pickType: sport.defaultPick,
      useConfidence: false,
    });
  }

  const options = gameOptions(value.sport, value.provider);
  const current = optionId(value);
  const chip = (active: boolean) => [styles.chip, active && { borderColor: accent, backgroundColor: `${accent}1A` }];
  const chipText = (active: boolean) => [styles.chipText, active && { color: accent, fontFamily: fontFamily.semibold }];

  return (
    <View style={{ gap: spacing.sm }}>
      <Text style={styles.label}>¿Qué deporte?</Text>
      <View style={styles.wrap}>
        {SPORTS.map((s) => {
          const active = value.provider === 'ESPN' && value.sport === s.id;
          return (
            <Pressable key={s.id} onPress={() => chooseSport(s.id)} style={chip(active)}>
              <Text style={chipText(active)}>
                {s.emoji} {s.label}
              </Text>
            </Pressable>
          );
        })}
        <Pressable onPress={() => chooseSport('MANUAL')} style={chip(value.provider === 'MANUAL')}>
          <Text style={chipText(value.provider === 'MANUAL')}>✍️ Otra (a mano)</Text>
        </Pressable>
      </View>

      {value.provider === 'ESPN' ? (
        <>
          <Text style={styles.label}>Liga</Text>
          {value.sport === 'soccer' && (
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Busca otra liga: Liga MX, Libertadores…"
              placeholderTextColor={colors.muted}
              style={styles.input}
              autoCorrect={false}
            />
          )}
          {loading && leagues.length === 0 ? (
            <ActivityIndicator color={accent} style={{ alignSelf: 'flex-start' }} />
          ) : leagues.length === 0 ? (
            <Text style={styles.hint}>No encontramos esa liga. Prueba otro nombre o créala a mano.</Text>
          ) : (
            <View style={styles.wrap}>
              {leagues.map((l) => {
                const active = value.league?.slug === l.slug;
                return (
                  <Pressable
                    key={l.slug}
                    onPress={() => set({ league: l, name: l.name })}
                    style={chip(active)}
                  >
                    <Text style={chipText(active)}>
                      {active ? '✓ ' : ''}
                      {l.name}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}
          {warning && <Text style={[styles.hint, { color: colors.warning }]}>{warning}</Text>}
        </>
      ) : (
        <>
          <Text style={styles.label}>Nombre de la competición</Text>
          <TextInput
            value={value.name}
            onChangeText={(t) => set({ name: t })}
            placeholder="Liga del barrio 2026"
            placeholderTextColor={colors.muted}
            style={styles.input}
            maxLength={80}
          />
          <Text style={styles.hint}>Los partidos y resultados los pones tú desde el panel.</Text>
        </>
      )}

      <Text style={styles.label}>¿Cómo se juega?</Text>
      <View style={{ gap: spacing.sm }}>
        {options.map((o) => {
          const active = current === o.id;
          return (
            <Pressable
              key={o.id}
              onPress={() => set({ pickType: o.pickType, useConfidence: o.useConfidence })}
              style={[styles.card, active && { borderColor: accent, backgroundColor: `${accent}0D` }]}
            >
              <Text style={styles.cardTitle}>{o.title}</Text>
              <Text style={styles.hint}>{o.detail}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: spacing.lg,
  },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    backgroundColor: colors.bgElev,
  },
  chipText: { fontFamily: fontFamily.body, fontSize: fontSize.sm, color: colors.ink },
  input: {
    backgroundColor: colors.bgElev,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    color: colors.ink,
    fontFamily: fontFamily.body,
    fontSize: fontSize.base,
    padding: spacing.md,
  },
  hint: { fontFamily: fontFamily.body, fontSize: fontSize.xs, color: colors.muted, lineHeight: 16 },
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    backgroundColor: colors.bgElev,
    gap: 2,
  },
  cardTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: colors.ink },
});
