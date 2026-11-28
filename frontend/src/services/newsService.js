const FEEDS = [
    {
        url: "https://www.onlinekhabar.com/feed",
        source: "Online Khabar"
    },
    {
        url: "https://www.setopati.com/feed",
        source: "Setopati"
    }
];

const fetchFeed = async ({ url, source }) => {
    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}&count=30`;
    const response = await fetch(apiUrl);

    if (!response.ok) {
        throw new Error(`News API fetch failed: ${response.status}`);
    }

    const data = await response.json();
    if (data.status !== "ok" || !Array.isArray(data.items)) {
        throw new Error(data.message || "News feed returned no items");
    }

    return data.items.map((item, index) => ({
        id: item.guid || item.link || `${source}-${index}-${item.title}`,
        title: item.title?.trim() || "समाचार शीर्षक उपलब्ध छैन",
        url: item.link || "#",
        snippet: item.description || item.content || "",
        publishedAt: item.pubDate || "",
        source
    }));
};


// src/services/newsService.js
export const fetchNewsByCategory = async (category) => {
  // तपाईंको API URL मा category पठाउनुहोस्
  const response = await fetch(`/api/news?category=${category}`);
  return await response.json();
};


export const fetchNews = async () => {
    try {
        const results = await Promise.allSettled(FEEDS.map((feedUrl) => fetchFeed(feedUrl)));

        const allNews = results.flatMap((result, index) => {
            if (result.status !== "fulfilled") {
                console.warn(`Feed failed: ${FEEDS[index]}`, result.reason);
                return [];
            }
            return result.value;
        });

        if (allNews.length === 0) {
            throw new Error("No news feeds could be loaded.");
        }

        return allNews.slice(0, 30);
    } catch (error) {
        console.error("RSS failed:", error);
        return [
            {
                id: "fallback-1",
                title: "News system temporarily unavailable",
                source: "system",
                url: "#",
                snippet:
                    "We could not load news from the selected Nepali sources. Please try again later.",
                publishedAt: ""
            }
        ];
    }
};