window.sanitizeAnalytics = (_type, payload) => {
  const path = new URL(payload.url, location.origin).pathname;
  payload.url = path === '/' ? '/' : '/other';
  payload.title = 'Pianinni';
  payload.referrer = '';
  return payload;
};
