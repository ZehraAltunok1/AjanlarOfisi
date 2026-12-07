// Small engraved icons beside each Daily Brief item (ADR-012).
// Picked from the headline's words (English and Turkish), so no agent has to choose one.

export const VIGNETTES = ['lock', 'chip', 'scales', 'music', 'chart', 'screen', 'orbit', 'globe'] as const;
export type Vignette = (typeof VIGNETTES)[number];

const RULES: [Vignette, RegExp][] = [
  ['lock', /secur|crypt|token|password|hack|breach|malware|vulnerab|privacy|güvenlik|kriptograf|şifre|parola|gizlilik|saldır/i],
  ['scales', /court|law|attorney|lawsuit|regulat|antitrust|judge|\bbans?\b|\bfines?\b|mahkeme|dava|yasa|savcı|başsavcı|düzenle|ceza|yasak/i],
  ['chip', /chip|\bfabs?\b|semiconductor|tsmc|nvidia|intel|amd|gpu|wafer|çip|yarı ?iletken|fabrika/i],
  ['orbit', /space|satellite|rocket|orbit|nasa|spacex|uzay|uydu|roket|yörünge/i],
  ['music', /music|song|track|spotify|audio|müzik|şarkı|parça/i],
  ['chart', /loss|scaling|benchmark|model|pretrain|training|eğitim|ölçek|kayb/i],
  ['screen', /\bapps?\b|startup|software|github|developer|code|uygulama|girişim|yazılım|geliştirici|kod/i],
];

export function vignetteFor(headline = ''): Vignette {
  return RULES.find(([, re]) => re.test(headline))?.[0] ?? 'globe';
}
