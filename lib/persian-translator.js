export async function translateNewsItem(item) {
  return { ...item, titleFa: item.title, summaryFa: item.summary };
}
