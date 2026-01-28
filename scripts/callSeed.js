// Simple Node script to call local /api/seed and print the JSON response
(async () => {
  try {
    const res = await fetch('http://localhost:3000/api/seed');
    const text = await res.text();
    console.log('status:', res.status);
    console.log('body:', text);
  } catch (e) {
    console.error('request failed:', e.message || e);
    process.exit(1);
  }
})();
