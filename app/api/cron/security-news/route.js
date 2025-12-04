import { translateNewsItem } from "../../../../lib/persian-translator";
import { sendPushNotifications } from "../../../../lib/push-notification";
import { fetchSecurityNews } from "../../../../lib/security-news-scraper";
import { sendTelegramNotification } from "../../../../lib/telegram-notification";

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

export async function GET(req) {
  const auth = req.headers.get('authorization');
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({error: 'Unauthorized'}, {status: 401});
  }

  try {
    const news = await fetchSecurityNews(24);
    if (news.length === 0) return Response.json({success: true, count: 0});

    const translated = await Promise.all(news.slice(0,10).map(translateNewsItem));
    global.latestSecurityNews = translated;

    await sendTelegramNotification(translated);
    await sendPushNotifications('🔐 اخبار امنیتی جدید', `${translated.length} خبر جدید`, '/');

    return Response.json({success: true, count: translated.length});
  } catch(e) {
    return Response.json({error: e.message}, {status: 500});
  }
}
