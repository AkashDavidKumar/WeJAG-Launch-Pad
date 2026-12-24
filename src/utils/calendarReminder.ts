export function downloadLaunchICS() {
  const year = new Date().getFullYear();
  // Dec 25, 00:00:00 IST (+05:30) is Dec 24, 18:30:00 UTC
  const startUtc = `${year}1224T183000Z`;
  const endUtc = `${year}1224T193000Z`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WeJAG Technologies//Christmas Night Launch Pad//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:wejag-launch-${year}@wejag.tech`,
    `DTSTAMP:${startUtc}`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    'SUMMARY:WeJAG Technologies — Christmas Night Launch (12:00 AM IST)',
    'DESCRIPTION:We Launch Our Company on Xmas Night! A New Chapter Begins with WeJAG Technologies.',
    'LOCATION:Online — WeJAG Launch Pad',
    'BEGIN:VALARM',
    'TRIGGER:-PT15M',
    'ACTION:DISPLAY',
    'DESCRIPTION:WeJAG Technologies launches in 15 minutes!',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'WeJAG-Christmas-Night-Launch.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
