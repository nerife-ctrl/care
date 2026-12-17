export const config = {
  schedule: '0 9 * * *',
};

export default async function reviewRequestsCron() {
  const cronSecret = process.env.CRON_SECRET?.trim();
  if (!cronSecret) {
    console.warn('[review-requests-cron] CRON_SECRET is not configured; skipping run.');
    return new Response('CRON_SECRET not configured', { status: 200 });
  }

  const baseUrl = (
    process.env.URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    'https://careicontainers.com'
  ).replace(/\/+$/, '');

  const res = await fetch(`${baseUrl}/api/cron/review-requests`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${cronSecret}`,
    },
  });

  console.log(`[review-requests-cron] Triggered ${baseUrl}/api/cron/review-requests -> ${res.status}`);
  return new Response(`Cron finished with status ${res.status}`, { status: res.ok ? 200 : 500 });
}
