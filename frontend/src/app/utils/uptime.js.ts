export function formatUptime(uptime: number) {
  uptime = Math.floor(uptime);

  const days = Math.floor(uptime / 86400);
  const hours = Math.floor((uptime % 86400) / 3600);
  const minutes = Math.floor((uptime % 3600) / 60);
  const seconds = uptime % 60;

  const pad = (n: number) => String(n).padStart(2, '0');

  return [
    { val: days, met: 'Days' },
    { val: pad(hours), met: 'Hours' },
    { val: pad(minutes), met: 'Minutes' },
    { val: pad(seconds), met: "Seconds" },
  ];
}
