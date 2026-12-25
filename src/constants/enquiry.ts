export const enquiryServices = [
  'Not sure yet',
  'Architecture',
  'Interior design',
  'MEP coordination',
  'Project management (PMC)',
  'Turnkey execution',
] as const;

export const meetingFormats = [
  'Phone call',
  'Video call',
  'Visit at your site',
] as const;

export const meetingTimes = [
  '10:00 AM',
  '11:30 AM',
  '2:00 PM',
  '3:30 PM',
  '5:00 PM',
] as const;

export function meetingDates(now = new Date()): string[] {
  const [year, month, day] = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
  })
    .format(now)
    .split('-')
    .map(Number);

  const dates: string[] = [];
  for (let offset = 1; dates.length < 12; offset += 1) {
    const candidate = new Date(Date.UTC(year, month - 1, day + offset));
    if (candidate.getUTCDay() !== 0) {
      dates.push(candidate.toISOString().slice(0, 10));
    }
  }
  return dates;
}

export function formatMeetingDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  if (!year || !month || !day) return date;
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
