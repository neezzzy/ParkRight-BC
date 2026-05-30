export type ParkingStatus = 'allowed' | 'not-allowed' | 'conditional' | 'unclear';

export type Interpretation = {
  summary: string;
  canIPark: string;
  status: ParkingStatus;
  timeRestrictions: string[];
  permitRules: string[];
  warnings: string[];
  detectedRules: string[];
};

const emptyResult: Interpretation = {
  summary: 'Paste parking sign wording to generate a plain-English interpretation.',
  canIPark: 'No sign text has been interpreted yet.',
  status: 'unclear',
  timeRestrictions: ['No time rules detected yet.'],
  permitRules: ['No permit or zone rules detected yet.'],
  warnings: ['Use sample wording or paste a sign to begin.'],
  detectedRules: [],
};

const timeRangePattern =
  /\b((?:1[0-2]|0?[1-9])(?::[0-5][0-9])?\s*(?:am|pm|a\.m\.|p\.m\.))\s*(?:-|to|–|—)\s*((?:1[0-2]|0?[1-9])(?::[0-5][0-9])?\s*(?:am|pm|a\.m\.|p\.m\.))/gi;

function normalize(text: string) {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}

function unique(values: string[]) {
  return [...new Set(values)];
}

function extractTimeRanges(text: string) {
  const ranges: string[] = [];
  for (const match of text.matchAll(timeRangePattern)) {
    ranges.push(`${match[1].toUpperCase()} - ${match[2].toUpperCase()}`);
  }
  return unique(ranges);
}

function detectDays(text: string) {
  const days: string[] = [];

  if (/\bmon(?:day)?\s*(?:-|to|–|—)\s*fri(?:day)?\b/i.test(text)) {
    days.push('Monday to Friday');
  }

  if (/\bsat(?:urday)?\b/i.test(text)) {
    days.push('Saturday');
  }

  if (/\bsun(?:day)?\b/i.test(text)) {
    days.push('Sunday');
  }

  return unique(days);
}

export function interpretSign(rawText: string): Interpretation {
  const source = rawText.trim();

  if (!source) {
    return emptyResult;
  }

  const text = normalize(source);
  const detectedRules: string[] = [];
  const timeRestrictions: string[] = [];
  const permitRules: string[] = [];
  const warnings: string[] = [];

  const hasNoStopping = /\bno\s+stopping\b/.test(text);
  const hasNoParking = /\bno\s+parking\b/.test(text);
  const hasThreeHour = /\b3\s*(?:hr|hrs|hour|hours)\b/.test(text);
  const hasResidentPermit = /\b(?:resident|residential)\s+permit\b|\bpermit\s+(?:only|required)\b/.test(text);
  const hasExcept = /\bexcept\b/.test(text);
  const hasPayParking = /\bpay\s+parking\b|\bpaid\s+parking\b|\bmeter\b|\bpay\s+by\s+phone\b/.test(text);
  const hasLoadingZone = /\bloading\s+zone\b|\bload(?:ing)?\s+only\b/.test(text);
  const days = detectDays(source);
  const ranges = extractTimeRanges(source);

  if (hasNoStopping) {
    detectedRules.push('No stopping');
    warnings.push('No stopping is usually stricter than no parking because stopping briefly may also be restricted.');
  }

  if (hasNoParking) {
    detectedRules.push('No parking');
  }

  if (hasThreeHour) {
    detectedRules.push('3-hour limit');
    timeRestrictions.push('Parking appears limited to 3 hours where the rule applies.');
  }

  if (days.length > 0) {
    detectedRules.push(`Day rule: ${days.join(', ')}`);
    timeRestrictions.push(`Applies on: ${days.join(', ')}.`);
  }

  if (ranges.length > 0) {
    detectedRules.push(`Time range: ${ranges.join(', ')}`);
    timeRestrictions.push(`Applies during: ${ranges.join(', ')}.`);
  }

  if (hasResidentPermit) {
    detectedRules.push('Resident permit');
    permitRules.push('Resident or residential permit wording detected. Parking may require a valid permit for that block or zone.');
  }

  if (hasExcept) {
    detectedRules.push('Exception clause');
    permitRules.push('The sign includes an exception. Check who or what the exception applies to before parking.');
  }

  if (hasPayParking) {
    detectedRules.push('Pay parking');
    permitRules.push('Payment appears required when the pay parking rule applies.');
  }

  if (hasLoadingZone) {
    detectedRules.push('Loading zone');
    permitRules.push('Loading zone wording detected. Regular parking may be limited to active loading or commercial use.');
  }

  if (timeRestrictions.length === 0) {
    timeRestrictions.push('No specific time range or day restriction was detected.');
    warnings.push('No clear schedule was detected. The rule may apply at all times unless the sign says otherwise.');
  }

  if (permitRules.length === 0) {
    permitRules.push('No permit, zone, loading, or payment requirement was detected.');
  }

  if (!hasNoStopping && !hasNoParking && !hasThreeHour && !hasResidentPermit && !hasPayParking && !hasLoadingZone) {
    warnings.push('The wording does not match the supported sample rules clearly. Treat this result as incomplete.');
  }

  if (hasExcept && !(hasResidentPermit || hasPayParking || hasLoadingZone)) {
    warnings.push('An exception was detected, but the interpreter could not confidently identify what it modifies.');
  }

  if (ranges.length === 0 && /\b(?:am|pm|a\.m\.|p\.m\.)\b/i.test(source)) {
    warnings.push('A time marker was found, but it was not formatted as a clear range like 8 AM - 6 PM.');
  }

  const status: ParkingStatus = hasNoStopping || hasNoParking
    ? hasExcept
      ? 'conditional'
      : 'not-allowed'
    : hasResidentPermit || hasPayParking || hasLoadingZone || hasThreeHour
      ? 'conditional'
      : 'unclear';

  const summaryParts: string[] = [];

  if (hasNoStopping) {
    summaryParts.push('This sign appears to prohibit stopping where the rule applies.');
  } else if (hasNoParking) {
    summaryParts.push('This sign appears to prohibit parking where the rule applies.');
  } else if (hasThreeHour) {
    summaryParts.push('This sign appears to allow short-term parking with a 3-hour limit.');
  } else if (hasResidentPermit) {
    summaryParts.push('This sign appears to reserve parking for vehicles with a valid resident permit.');
  } else if (hasPayParking) {
    summaryParts.push('This sign appears to allow parking when payment requirements are followed.');
  } else if (hasLoadingZone) {
    summaryParts.push('This sign appears to describe a loading zone rather than regular parking.');
  } else {
    summaryParts.push('This wording is ambiguous for the current rule set.');
  }

  if (days.length > 0 || ranges.length > 0) {
    summaryParts.push('Check the listed days and times before deciding.');
  }

  if (hasExcept) {
    summaryParts.push('There is an exception clause, so the rule may not apply to every vehicle or situation.');
  }

  const canIPark = {
    allowed: 'Yes, based on the detected wording.',
    'not-allowed': 'Probably not where and when this sign applies.',
    conditional: 'Maybe, but only if you meet the listed conditions.',
    unclear: 'Unclear. The sign needs more context or clearer wording.',
  }[status];

  return {
    summary: summaryParts.join(' '),
    canIPark,
    status,
    timeRestrictions: unique(timeRestrictions),
    permitRules: unique(permitRules),
    warnings: unique(warnings),
    detectedRules: unique(detectedRules),
  };
}
