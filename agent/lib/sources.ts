// Each source is a free RSS or Atom feed whose articles load without a paywall.
// Add or remove lines to change where the news comes from.
export const sources = [
  { name: "Hacker News", topic: "tech", feed: "https://news.ycombinator.com/rss" },
  { name: "Ars Technica", topic: "tech", feed: "https://feeds.arstechnica.com/arstechnica/index" },
  { name: "The Verge", topic: "tech", feed: "https://www.theverge.com/rss/index.xml" },
  { name: "TechCrunch", topic: "tech", feed: "https://techcrunch.com/feed/" },
  { name: "Quanta Magazine", topic: "science", feed: "https://www.quantamagazine.org/feed/" },
  { name: "Phys.org", topic: "science", feed: "https://phys.org/rss-feed/" },
  { name: "Science News", topic: "science", feed: "https://www.sciencenews.org/feed" },
  { name: "Space.com", topic: "science", feed: "https://www.space.com/feeds/all" },
  { name: "BBC News", topic: "world", feed: "https://feeds.bbci.co.uk/news/world/rss.xml" },
  { name: "NPR", topic: "world", feed: "https://feeds.npr.org/1001/rss.xml" },
  { name: "DW", topic: "world", feed: "https://rss.dw.com/rdf/rss-en-all" },
  { name: "France 24", topic: "world", feed: "https://www.france24.com/en/rss" },
  { name: "NPR Politics", topic: "politics", feed: "https://feeds.npr.org/1014/rss.xml" },
  { name: "ProPublica", topic: "politics", feed: "https://www.propublica.org/feeds/propublica/main" },
  { name: "Vox", topic: "politics", feed: "https://www.vox.com/rss/index.xml" },
  { name: "Fox News", topic: "politics", feed: "https://moxie.foxnews.com/google-publisher/politics.xml" },
  { name: "Washington Examiner", topic: "politics", feed: "https://www.washingtonexaminer.com/feed" },
  { name: "CNBC", topic: "business", feed: "https://www.cnbc.com/id/100003114/device/rss/rss.html" },
  { name: "BBC Business", topic: "business", feed: "https://feeds.bbci.co.uk/news/business/rss.xml" },
  { name: "NPR Economy", topic: "business", feed: "https://feeds.npr.org/1017/rss.xml" },
  { name: "Fortune", topic: "business", feed: "https://fortune.com/feed/" },
  { name: "Smithsonian Magazine", topic: "culture", feed: "https://www.smithsonianmag.com/rss/latest_articles/" },
  { name: "Variety", topic: "culture", feed: "https://variety.com/feed/" },
  { name: "Rolling Stone", topic: "culture", feed: "https://www.rollingstone.com/feed/" },
  { name: "Literary Hub", topic: "culture", feed: "https://lithub.com/feed/" },
  { name: "Aeon", topic: "culture", feed: "https://aeon.co/feed.rss" },
  { name: "ESPN", topic: "sports", feed: "https://www.espn.com/espn/rss/news" },
  { name: "BBC Sport", topic: "sports", feed: "https://feeds.bbci.co.uk/sport/rss.xml" },
  { name: "NPR Health", topic: "health", feed: "https://feeds.npr.org/1128/rss.xml" },
  { name: "Inside Climate News", topic: "climate", feed: "https://insideclimatenews.org/feed/" },
];

// Some sites refuse requests that don't say who is asking.
export const headers = { "user-agent": "Mozilla/5.0 (compatible; daily-news-brief/1.0)" };
