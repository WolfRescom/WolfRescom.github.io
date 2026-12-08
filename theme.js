// Apply the saved preference before the page paints. The default is light.
try {
  const savedTheme = localStorage.getItem('kunal-theme');
  if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark';
} catch { /* The site also works when browser storage is unavailable. */ }
