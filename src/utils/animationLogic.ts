export interface ParsedStat {
  kind: 'single' | 'ratio24x7' | 'static';
  target: number;
  decimals: number;
  prefix: string;
  suffix: string;
  useCommas: boolean;
}

export function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

export function parseAnimatedStat(raw: string): ParsedStat {
  const trimmed = raw.trim();

  if (/^24\s*[×xX]\s*7$/.test(trimmed)) {
    return {
      kind: 'ratio24x7',
      target: 24,
      decimals: 0,
      prefix: '',
      suffix: ' × 7',
      useCommas: false,
    };
  }

  const match = trimmed.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return {
      kind: 'static',
      target: 0,
      decimals: 0,
      prefix: '',
      suffix: trimmed,
      useCommas: false,
    };
  }

  const [, prefix, numToken, suffix] = match;
  const useCommas = numToken.includes(',');
  const cleanNum = numToken.replace(/,/g, '');
  const decimalIdx = cleanNum.indexOf('.');
  const decimals = decimalIdx >= 0 ? cleanNum.length - decimalIdx - 1 : 0;
  const target = Number.parseFloat(cleanNum);

  if (!Number.isFinite(target)) {
    return {
      kind: 'static',
      target: 0,
      decimals: 0,
      prefix: '',
      suffix: trimmed,
      useCommas: false,
    };
  }

  return {
    kind: 'single',
    target,
    decimals,
    prefix,
    suffix,
    useCommas,
  };
}

export function formatAnimatedStat(parsed: ParsedStat, progress: number): string {
  if (parsed.kind === 'static') {
    return parsed.suffix;
  }

  const eased = easeOutCubic(progress);
  const current = parsed.target * eased;

  if (parsed.kind === 'ratio24x7') {
    const hrs = Math.round(current);
    const days = Math.round(7 * eased);
    return `${hrs} × ${days}`;
  }

  const formattedNum =
    parsed.decimals > 0
      ? current.toFixed(parsed.decimals)
      : Math.round(current).toString();

  const withCommas =
    parsed.useCommas && parsed.decimals === 0
      ? Number(formattedNum).toLocaleString('en-US')
      : formattedNum;

  return `${parsed.prefix}${withCommas}${parsed.suffix}`;
}
