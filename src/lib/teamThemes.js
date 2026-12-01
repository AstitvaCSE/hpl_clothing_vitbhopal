/**
 * Team-specific ambient color themes for the product detail page and 3D background.
 * Designed to stay luminous and editorial on light surfaces so text remains 100% legible.
 */
export const TEAM_AMBIENT_THEMES = {
  'arkavati-lions': {
    teamSlug: 'arkavati-lions',
    accent: '#B78916',
    accentBright: '#D4AF37',
    glowPrimary: 'rgba(234, 179, 8, 0.22)',
    glowSecondary: 'rgba(217, 119, 6, 0.14)',
    meshTint: 'rgba(254, 243, 199, 0.65)',
    surfaceTint: 'rgba(255, 251, 235, 0.88)',
    borderTint: 'rgba(183, 137, 22, 0.34)',
    hoverGlow: '0 14px 32px -8px rgba(212, 175, 55, 0.48)',
    scene3d: '#b8860b',
  },
  'kabini-lynx': {
    teamSlug: 'kabini-lynx',
    accent: '#7C3AED',
    accentBright: '#A855F7',
    glowPrimary: 'rgba(139, 92, 246, 0.20)',
    glowSecondary: 'rgba(192, 132, 252, 0.16)',
    meshTint: 'rgba(243, 232, 255, 0.68)',
    surfaceTint: 'rgba(248, 244, 255, 0.88)',
    borderTint: 'rgba(124, 58, 237, 0.32)',
    hoverGlow: '0 14px 32px -8px rgba(139, 92, 246, 0.44)',
    scene3d: '#7c3aed',
  },
  'ken-cheetahs': {
    teamSlug: 'ken-cheetahs',
    accent: '#DC2626',
    accentBright: '#EF4444',
    glowPrimary: 'rgba(220, 38, 38, 0.18)',
    glowSecondary: 'rgba(248, 113, 113, 0.16)',
    meshTint: 'rgba(254, 226, 226, 0.62)',
    surfaceTint: 'rgba(255, 245, 245, 0.88)',
    borderTint: 'rgba(220, 38, 38, 0.32)',
    hoverGlow: '0 14px 32px -8px rgba(220, 38, 38, 0.42)',
    scene3d: '#dc2626',
  },
  'shimsha-panthers': {
    teamSlug: 'shimsha-panthers',
    accent: '#0284C7',
    accentBright: '#06B6D4',
    glowPrimary: 'rgba(6, 182, 212, 0.20)',
    glowSecondary: 'rgba(14, 165, 233, 0.16)',
    meshTint: 'rgba(224, 242, 254, 0.68)',
    surfaceTint: 'rgba(240, 249, 255, 0.88)',
    borderTint: 'rgba(2, 132, 199, 0.32)',
    hoverGlow: '0 14px 32px -8px rgba(6, 182, 212, 0.44)',
    scene3d: '#0891b2',
  },
  'tons-tigers': {
    teamSlug: 'tons-tigers',
    accent: '#EA580C',
    accentBright: '#F97316',
    glowPrimary: 'rgba(249, 115, 22, 0.20)',
    glowSecondary: 'rgba(245, 158, 11, 0.16)',
    meshTint: 'rgba(255, 237, 213, 0.68)',
    surfaceTint: 'rgba(255, 247, 237, 0.88)',
    borderTint: 'rgba(234, 88, 12, 0.32)',
    hoverGlow: '0 14px 32px -8px rgba(249, 115, 22, 0.44)',
    scene3d: '#ea580c',
  },
  'orsang-leopards': {
    teamSlug: 'orsang-leopards',
    accent: '#1D4ED8',
    accentBright: '#3B82F6',
    glowPrimary: 'rgba(37, 99, 235, 0.18)',
    glowSecondary: 'rgba(96, 165, 250, 0.16)',
    meshTint: 'rgba(219, 234, 254, 0.68)',
    surfaceTint: 'rgba(240, 246, 255, 0.88)',
    borderTint: 'rgba(29, 78, 216, 0.30)',
    hoverGlow: '0 14px 32px -8px rgba(37, 99, 235, 0.42)',
    scene3d: '#2563eb',
  },
  'harangi-jaguars': {
    teamSlug: 'harangi-jaguars',
    accent: '#047857',
    accentBright: '#10B981',
    glowPrimary: 'rgba(16, 185, 129, 0.20)',
    glowSecondary: 'rgba(5, 150, 105, 0.14)',
    meshTint: 'rgba(209, 250, 229, 0.65)',
    surfaceTint: 'rgba(240, 253, 246, 0.88)',
    borderTint: 'rgba(4, 120, 87, 0.32)',
    hoverGlow: '0 14px 32px -8px rgba(16, 185, 129, 0.42)',
    scene3d: '#059669',
  },
};

export function getTeamAmbientTheme(teamSlug) {
  if (!teamSlug) return null;
  return TEAM_AMBIENT_THEMES[teamSlug] || null;
}

export function getTeamAmbientThemeByProductSlug(productSlug) {
  if (!productSlug) return null;
  const teamSlug = Object.keys(TEAM_AMBIENT_THEMES).find((key) =>
    productSlug.startsWith(key)
  );
  return teamSlug ? TEAM_AMBIENT_THEMES[teamSlug] : null;
}
