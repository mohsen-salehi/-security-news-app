import webpush from 'web-push';

if (process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY) {
  webpush.setVapidDetails(
    process.env.VAPID_EMAIL || 'mailto:test@test.com',
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
  );
}

export async function sendPushNotifications(title, body, url = '/') {
  const subs = global.pushSubscriptions || [];
  if (subs.length === 0) return { sent: 0 };

  const payload = JSON.stringify({ title, body, url });
  const results = await Promise.allSettled(
    subs.map(s => webpush.sendNotification(s, payload).catch(e => {
      if (e.statusCode === 410) removeSubscription(s);
    }))
  );

  return { sent: results.filter(r => r.status === 'fulfilled').length };
}

export function addSubscription(sub) {
  if (!global.pushSubscriptions) global.pushSubscriptions = [];
  if (!global.pushSubscriptions.some(s => s.endpoint === sub.endpoint)) {
    global.pushSubscriptions.push(sub);
  }
  return { success: true };
}

function removeSubscription(sub) {
  if (global.pushSubscriptions) {
    global.pushSubscriptions = global.pushSubscriptions.filter(s => s.endpoint !== sub.endpoint);
  }
}
