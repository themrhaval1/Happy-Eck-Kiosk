(() => {
  const greeting = document.getElementById("winter-banner");
  if (!greeting) return;

  const now = Date.now();
  const start = Date.parse("2026-12-01T00:00:00+01:00");
  const end = Date.parse("2026-12-27T00:00:00+01:00");
  greeting.hidden = now < start || now >= end;
})();
