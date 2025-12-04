import Parser from 'rss-parser';
const parser = new Parser();

const SECURITY_SOURCES = [
  { name: 'The Hacker News', url: 'https://feeds.feedburner.com/TheHackersNews' },
  { name: 'Bleeping Computer', url: 'https://www.bleepingcomputer.com/feed/' },
  { name: 'SecurityWeek', url: 'https://feeds.feedburner.com/securityweek' },
  { name: 'Krebs on Security', url: 'https://krebsonsecurity.com/feed/' },
  { name: 'Dark Reading', url: 'https://www.darkreading.com/rss.xml' },
  { name: 'Wiz Security', url: 'https://www.wiz.io/blog/rss.xml' },
  { name: 'Snyk Blog', url: 'https://snyk.io/blog/feed/' },
  { name: 'Endor Labs', url: 'https://www.endorlabs.com/blog/rss.xml' },
  { name: 'GitHub Advisories', url: 'https://github.com/advisories.atom' },
  { name: 'CVE Details', url: 'https://www.cvedetails.com/vulnerability-feed-rss.php' }
];

export async function fetchSecurityNews(hoursBack = 24) {
  const all = [];
  for (const src of SECURITY_SOURCES) {
    try {
      const feed = await parser.parseURL(src.url);
      feed.items.slice(0, 5).forEach(i => all.push({
        id: Buffer.from(i.link).toString('base64').slice(0,16),
        source: src.name,
        title: (i.title || '').replace(/<[^>]*>/g, '').trim(),
        link: i.link,
        publishedAt: i.pubDate || i.isoDate,
        summary: (i.contentSnippet || '').slice(0, 250),
        category: i.title?.match(/CVE-\d{4}-\d+/) ? 'CVE' : 'General'
      }));
    } catch(e) { console.error(src.name, e.message); }
  }
  return all.sort((a,b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}
