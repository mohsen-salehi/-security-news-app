import { jsPDF } from 'jspdf';

export const dynamic = 'force-dynamic';

export async function GET() {
  const news = global.latestSecurityNews || [];
  if (news.length === 0) return Response.json({error: 'No news'}, {status: 404});

  const doc = new jsPDF();
  let y = 20;

  doc.setFontSize(18);
  doc.text('Security News', 20, y);
  y += 15;

  news.forEach((n,i) => {
    if (y > 270) { doc.addPage(); y = 20; }
    doc.setFontSize(12);
    doc.text(`${i+1}. ${n.title}`, 20, y);
    y += 10;
    doc.setFontSize(9);
    doc.text(`${n.source} | ${n.category}`, 20, y);
    y += 15;
  });

  const buf = Buffer.from(doc.output('arraybuffer'));
  return new Response(buf, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="news-${Date.now()}.pdf"`
    }
  });
}
