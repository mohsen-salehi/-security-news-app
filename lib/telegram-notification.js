export async function sendTelegramNotification(news) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return { success: false };

  let msg = '🔐 *اخبار امنیتی*\\n\\n';
  news.slice(0,10).forEach((n,i) => {
    msg += `${i+1}. *${n.title}*\\n`;
    msg += `📰 ${n.source} | 🔖 ${n.category}\\n`;
    msg += `🔗 [لینک](${n.link})\\n\\n`;
  });

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({chat_id: chat, text: msg, parse_mode: 'Markdown', disable_web_page_preview: true})
    });
    return {success: (await res.json()).ok};
  } catch(e) { return {success: false, error: e.message}; }
}
