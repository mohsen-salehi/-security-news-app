'use client';
import { useState } from 'react';
import {registerPushNotification} from "../lib/push-client";


export default function Home() {
  const [status, setStatus] = useState('');

  const enablePush = async () => {
    try {
      setStatus('در حال فعال‌سازی...');
      await registerPushNotification();
      setStatus('✅ نوتیفیکیشن فعال شد!');
    } catch(e) {
      setStatus('❌ خطا: ' + e.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4">
          🔐 Security News Bot
        </h1>
        <p className="text-xl text-center text-gray-300 mb-8">
          اخبار امنیتی با Push Notification
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur p-6 rounded-xl">
            <div className="text-4xl mb-3">📱</div>
            <h3 className="text-lg font-bold">Push Notification</h3>
            <p className="text-sm text-gray-300">نوتیف مستقیم روی موبایل</p>
          </div>
          <div className="bg-white/10 backdrop-blur p-6 rounded-xl">
            <div className="text-4xl mb-3">💬</div>
            <h3 className="text-lg font-bold">Telegram</h3>
            <p className="text-sm text-gray-300">ارسال به تلگرام</p>
          </div>
          <div className="bg-white/10 backdrop-blur p-6 rounded-xl">
            <div className="text-4xl mb-3">📰</div>
            <h3 className="text-lg font-bold">10 منبع</h3>
            <p className="text-sm text-gray-300">Wiz, Snyk, THN...</p>
          </div>
        </div>

        <div className="text-center space-y-4">
          <button 
            onClick={enablePush}
            className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-full font-bold"
          >
            🔔 فعال‌سازی نوتیفیکیشن
          </button>
          {status && <p className="text-sm">{status}</p>}

          <div className="mt-4">
            <a href="/api/download-pdf" className="text-blue-400 hover:underline">
              📥 دانلود PDF آخرین اخبار
            </a>
          </div>
        </div>

        <div className="mt-12 bg-white/5 p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-3">📋 منابع خبری:</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm text-gray-300">
            <li>• The Hacker News</li>
            <li>• Bleeping Computer</li>
            <li>• SecurityWeek</li>
            <li>• Wiz Security</li>
            <li>• Snyk Blog</li>
            <li>• Endor Labs</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
