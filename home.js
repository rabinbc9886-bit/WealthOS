const newsFeeds = [
    "http://127.0.0.1:8001/news?source=google",
    "http://127.0.0.1:8001/news?source=onlinekhabar",
    "http://127.0.0.1:8001/news?source=setopati"
];

const fallbackNews = [
    {
        title: "नेपाल समाचार: आर्थिक अपडेटहरू र बजार चलनहरू",
        source: "विचार / अर्थ",
        snippet: "नेपालको बजार, अर्थतन्त्र तथा वित्तीय क्षेत्रमा हालका मुख्य अपडेटहरू यहाँ देखाइनेछन्।",
        url: "#",
        category: "अर्थ"
    },
    {
        title: "काठमाडौंमा नयाँ सार्वजनिक सेवा र प्रशासनिक अपडेट",
        source: "देश समाचार",
        snippet: "राजधानी र स्थानीय निकायका हालका निर्णय तथा नागरिकका लागि महत्त्वपूर्ण जानकारी।",
        url: "#",
        category: "देश"
    },
    {
        title: "नेपाल प्रहरी र सुरक्षा क्षेत्रका ताजा जानकारी",
        source: "देश समाचार",
        snippet: "देशभरका सुरक्षा, यातायात तथा प्रशासनका मुख्य समाचार र चेतावनीहरू।",
        url: "#",
        category: "देश"
    }
];

let nepaliNews = [];
let activeCategory = "ताजा समाचार";

const stripHtml = (html) => {
    const template = document.createElement("template");
    template.innerHTML = html || "";
    return (template.content.textContent || "").replace(/\s+/g, " ").trim();
};

const getFeedSource = (feedUrl) => {
    if (feedUrl.includes("source=google")) return "Google News Nepal";
    if (feedUrl.includes("source=onlinekhabar")) return "Online Khabar";
    if (feedUrl.includes("source=setopati")) return "Setopati";
    if (feedUrl.includes("news.google.com")) return "Google News Nepal";
    if (feedUrl.includes("onlinekhabar")) return "Online Khabar";
    if (feedUrl.includes("setopati")) return "Setopati";
    return "Nepali News";
};

const inferCategory = (item) => {
    const text = `${item.title} ${item.snippet}`.toLowerCase();
    const groups = {
        "अर्थ": ["अर्थ", "बैंक", "बजार", "मुद्रा", "बजेट", "निवेश", "कर", "डॉलर"],
        "स्वास्थ्य": ["स्वास्थ्य", "रोग", "डाक्टर", "अस्पताल", "इलाज", "चिकित्सा"],
        "प्रविधि": ["प्रविधि", "टेक", "मोबाइल", "अनलाइन", "डिजिटल", "इन्टरनेट", "एआई"],
        "विश्व": ["विश्व", "अन्तर्राष्ट्रिय", "विदेश", "अमेरिका", "चीन", "रुस", "युरोप"],
        "खेलकुद": ["खेल", "क्रिकेट", "फुटबल", "खेलाडी", "म्याच", "ओलम्पिक"],
        "देश": ["नेपाल", "काठमाडौं", "काठमाडौँ", "प्रदेश", "सरकार", "राजनीति", "जिल्ला"]
    };

    for (const [category, keywords] of Object.entries(groups)) {
        if (keywords.some((keyword) => text.includes(keyword))) return category;
    }
    return "देश";
};

const parseFeed = (xmlText, source) => {
    const documentXml = new DOMParser().parseFromString(xmlText, "application/xml");
    return Array.from(documentXml.querySelectorAll("item, entry")).map((item, index) => {
        const title = item.querySelector("title")?.textContent?.trim() || "समाचार शीर्षक उपलब्ध छैन";
        const linkNode = item.querySelector("link");
        const url = linkNode?.getAttribute("href") || linkNode?.textContent?.trim() || "#";
        const description = item.querySelector("description")?.textContent ||
            item.querySelector("content\\:encoded")?.textContent ||
            item.querySelector("encoded")?.textContent || "";
        const result = {
            title,
            url,
            snippet: stripHtml(description).slice(0, 220),
            source,
            publishedAt: item.querySelector("pubDate, published, updated")?.textContent?.trim() || ""
        };
        result.category = inferCategory(result);
        result.id = `${source}-${index}-${title}`;
        return result;
    });
};

const fetchFeed = async (url) => {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return parseFeed(await response.text(), getFeedSource(url));
    } catch (error) {
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;
        const response = await fetch(proxyUrl);
        if (!response.ok) throw error;
        return parseFeed(await response.text(), getFeedSource(url));
    }
};

const formatDate = (value) => {
    if (!value) return "ताजा";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "ताजा";
    return new Intl.DateTimeFormat("ne-NP", {
        day: "numeric",
        month: "short",
        year: "numeric"
    }).format(date);
};

const renderNews = () => {
    const grid = document.getElementById("newsGrid");
    const status = document.getElementById("newsStatus");
    const query = document.getElementById("newsSearchInput")?.value.trim().toLowerCase() || "";

    if (!grid || !status) return;

    const filtered = nepaliNews.filter((item) => {
        const matchesCategory = activeCategory === "ताजा समाचार" || item.category === activeCategory;
        const matchesSearch = !query ||
            item.title.toLowerCase().includes(query) ||
            item.snippet.toLowerCase().includes(query) ||
            item.source.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    status.textContent = filtered.length
        ? `${filtered.length} वटा समाचार`
        : "यो श्रेणीमा समाचार भेटिएन";

    grid.innerHTML = filtered.length ? filtered.slice(0, 12).map((item) => `
        <article class="news-card">
            <div class="news-card-source">
                <span>${item.source}</span>
                <time>${formatDate(item.publishedAt)}</time>
            </div>
            <h3>${item.title}</h3>
            ${item.snippet ? `<p>${item.snippet}</p>` : ""}
            ${item.url && item.url !== "#" ? `
                <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="news-read-link">
                    पूर्ण समाचार पढ्नुहोस् <span aria-hidden="true">→</span>
                </a>
            ` : ""}
        </article>
    `).join("") : "";
};

const loadNepaliNews = async () => {
    const status = document.getElementById("newsStatus");
    try {
        const results = await Promise.allSettled(newsFeeds.map(fetchFeed));
        nepaliNews = results
            .filter((result) => result.status === "fulfilled")
            .flatMap((result) => result.value);

        if (!nepaliNews.length) nepaliNews = fallbackNews;
        if (status) status.textContent = "समाचार अपडेट गरिएको";
        renderNews();
    } catch (error) {
        nepaliNews = fallbackNews;
        if (status) status.textContent = "मूल समाचार अस्थायी रूपमा उपलब्ध छैन";
        renderNews();
    }
};

document.addEventListener("DOMContentLoaded", () => {
    nepaliNews = fallbackNews;
    renderNews();

    document.querySelectorAll(".news-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
            document.querySelector(".news-tab.active")?.classList.remove("active");
            tab.classList.add("active");
            activeCategory = tab.dataset.category;
            renderNews();
        });
    });

    document.getElementById("newsSearchInput")?.addEventListener("input", renderNews);
    loadNepaliNews();
});

    