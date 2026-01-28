const fetch = globalThis.fetch;
const maxAttempts = 20;
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const res = await fetch('http://localhost:3000/api/seed');
      const text = await res.text();
      console.log('attempt', i + 1, 'status', res.status);
      console.log('body:', text);
      process.exit(0);
    } catch (e) {
      console.log('attempt', i + 1, 'failed:', e.message || e);
      await delay(1000);
    }
  }
  console.error('all attempts failed');
  process.exit(1);
})();
