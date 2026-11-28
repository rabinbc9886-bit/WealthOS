// ==========================================
// Home Page - Nepali News Dashboard
// ==========================================

import AppLayout from "../layouts/AppLayout";
import { useAuth } from "../context/AuthContext";
import { useEffect, useMemo, useState } from "react";
import { fetchNews } from "../services/newsService";
import Modal from "../components/Modal/Modal";
import "./Home.css";

const offlineNews = [
  {
    id: "offline-1",
    title: "नेपाल समाचार: आर्थिक अपडेटहरू र बजार चलनहरू",
    source: "Offline News",
    url: "#",
    snippet: "नेपालको बजार र अर्थतन्त्र सम्बन्धी मुख्य समाचार, छुटाउन नहुने अपडेटहरू।",
    publishedAt: ""
  },
  {
    id: "offline-2",
    title: "राजनीतिक चर्चा: नयाँ निर्णय र विश्लेषण",
    source: "Offline News",
    url: "#",
    snippet: "नयाँ राजनीतिक गतिविधिहरू र निर्णयहरूको सारांश हेर्नुहोस्।",
    publishedAt: ""
  },
  {
    id: "offline-3",
    title: "स्वास्थ्य र जीवनशैली: अहिले जान्नुपर्ने कुरा",
    source: "Offline News",
    url: "#",
    snippet: "स्वास्थ्य र ध्यानका लागि सरल सुझावहरू, नेपाली सन्दर्भमा।",
    publishedAt: ""
  }
];

const categoryTabs = [
  "ताजा समाचार",
  "लोकप्रिय",
  "देश",
  "साहित्य",
  "स्वास्थ्य",
  "प्रविधि",
  "अर्थ",
  "विश्व",
  "मनोरञ्जन",
  "खेलकुद"
];

const trendingTopics = [
  "काठमाडौं",
  "बालेन शाह",
  "फिफा",
  "मौसम",
  "डोनाल्ड ट्रम्प",
  "नेपाल प्रहरी",
  "विश्वनाथ पौडेल"
];

const categoryKeywords = {
  "ताजा समाचार": [],
  लोकप्रिय: ["न्यूज", "headline", "ट्रेन्ड", "प्रसिद्ध", "लोकप्रिय"],
  देश: ["नेपाल", "काठमाण्डौ", "काठमाडौं", "प्रदेश", "राजधानी", "शहर", "जिल्ला", "सरकार", "राजनीति"],
  साहित्य: ["साहित्य", "कविता", "कथा", "उपन्यास", "लेख", "समीक्षा", "रचना"],
  स्वास्थ्य: ["स्वास्थ्य", "रोग", "डाक्टर", "हस्पिटल", "इलाज", "विरोधी", "निदान", "जाँच", "मेडिकल"],
  प्रविधि: ["प्रविधि", "टेक", "मोबाइल", "अनलाइन", "डिजिटल", "इन्टरनेट", "एआई", "साइबर", "ग्याजेट"],
  अर्थ: ["अर्थ", "बैंक", "बजार", "मुद्रा", "आर्थिक", "निवेश", "बजेट", "कर", "डॉलर"],
  विश्व: ["विश्व", "अन्तर्राष्ट्रिय", "विदेश", "अमेरिका", "चीन", "यूरोप", "रूस", "विश्वव्यापी"],
  मनोरञ्जन: ["मनोरञ्जन", "चलचित्र", "फिल्म", "संगीत", "कलाकार", "अभिनेता", "अभिनेत्री", "टीभी", "नाटक"],
  खेलकुद: ["खेल", "क्रिकेट", "फुटबल", "ओलम्पिक", "टेनिस", "खेलाडी", "म्याच", "टिम", "च्याम्पियन"]
};

const inferCategory = (item) => {
  const text = `${item.title} ${item.snippet} ${item.source}`.toLowerCase();
  for (const category of categoryTabs) {
    const keywords = categoryKeywords[category] || [];
    if (keywords.some((keyword) => text.includes(keyword))) {
      return category;
    }
  }
  return "लोकप्रिय";
};

const cleanSnippet = (snippet = "") =>
  snippet
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();

function Home() {
  const { currentUser } = useAuth();
  const [news, setNews] = useState(offlineNews);
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [activeCategory, setActiveCategory] = useState(categoryTabs[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const categorizedNews = useMemo(
    () => news.map((item) => ({ ...item, category: inferCategory(item) })),
    [news]
  );

  useEffect(() => {
    const loadNews = async () => {
      // सुरुमै offlineNews देखाउने
      setNews(offlineNews); 
      setLoading(true);
      
      try {
        const data = await fetchNews();
        // यदि API बाट साँचो डेटा आयो भने मात्र update गर्ने
        if (data && data.length > 0) {
          setNews(data);
        }
      } catch (error) {
        console.error("Failed to load news:", error);
        // एरर आयो भने पनि offlineNews यथावत रहन्छ
      }
      setLoading(false);
    };

    loadNews();
  }, []);

  
  const openArticle = (item) => {
    setSelectedArticle(item);
  };

  const closeArticle = () => {
    setSelectedArticle(null);
  };

  const filteredNews = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const liveNews = news.filter((item) => item.source !== "Offline News");
    
    // १. क्याटेगोरी अनुसार फिल्टर गर्ने
    let result = liveNews.filter((item) => {
      const itemCategory = inferCategory(item);
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.snippet.toLowerCase().includes(query) ||
        item.source.toLowerCase().includes(query);

      const matchesCategory =
        activeCategory === "ताजा समाचार" ||
        activeCategory === "लोकप्रिय" ||
        itemCategory === activeCategory;
      
      return matchesSearch && matchesCategory;
    });

    // २. यदि नतिजा खाली छ भने 'offlineNews' बाट देखाउने
    if (result.length === 0) {
      return offlineNews.filter(item => 
        activeCategory === "ताजा समाचार" || 
        activeCategory === "लोकप्रिय" || 
        item.title.includes(activeCategory)
      );
    }

    return result;
  }, [news, searchQuery, activeCategory]);



  const getSourceClass = (source) => {
    const key = source?.toLowerCase() || "";
    if (key.includes("onlinekhabar")) return "news-card--onlinekhabar";
    if (key.includes("setopati")) return "news-card--setopati";
    if (key.includes("suchana")) return "news-card--suchana";
    if (key.includes("offline")) return "news-card--offline";
    return "news-card--default";
  };

  return (
    <AppLayout>
      <section className="dashboard">
        <div className="dashboard-header">
          <div>
            <h1>Welcome {currentUser?.displayName || currentUser?.email}</h1>
          </div>
        </div>

        <div className="home-topbar">
          <div className="home-title">
            <h2>Latest Nepali News</h2>
          </div>
          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input
              type="search"
              aria-label="Search news"
              placeholder="Search news"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>
        </div>

        <div className="home-tabs">
          {categoryTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`tab-item ${activeCategory === tab ? "active" : ""}`}
              onClick={() => setActiveCategory(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="home-grid">
          <main className="home-main">
            {loading && <div className="home-loading">Live headlines loading...</div>}
            {filteredNews.map((item) => (
              <article
                key={item.id}
                className={`news-card ${getSourceClass(item.source)}`}
                onClick={() => openArticle(item)}
              >
                <div className="news-card-body">
                  <h3>{item.title}</h3>
                  <p>{cleanSnippet(item.snippet) || "पूर्ण समाचार पढ्नुहोस्।"}</p>
                </div>
                <div className="news-card-footer">
                  <span>{item.source}</span>
                  {item.publishedAt && (
                    <span>{new Date(item.publishedAt).toLocaleDateString("ne-NP", {
                      year: "numeric",
                      month: "short",
                      day: "numeric"
                    })}</span>
                  )}
                </div>
              </article>
            ))}
          </main>

          <aside className="home-sidebar">
            <div className="sidebar-card">
              <h4>Trending विषयहरू</h4>
              <div className="trending-list">
                {trendingTopics.map((topic) => (
                  <button key={topic} type="button" className="trend-pill">
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <Modal
          isOpen={Boolean(selectedArticle)}
          onClose={closeArticle}
          title={selectedArticle?.title || "News detail"}
          size="lg"
        >
          <div className="news-detail">
            <div className="news-detail-meta">
              <span>{selectedArticle?.source}</span>
              {selectedArticle?.publishedAt && (
                <span>
                  {new Date(selectedArticle.publishedAt).toLocaleString("ne-NP", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                  })}
                </span>
              )}
            </div>
            <p className="news-detail-body">
              {selectedArticle?.snippet ||
                "The original article preview is not available. Open the full article to read the full story."}
            </p>
            {selectedArticle?.url && selectedArticle.url !== "#" && (
              <div className="news-detail-actions">
                <a
                  className="news-detail-link"
                  href={selectedArticle.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open full article
                </a>
              </div>
            )}
          </div>
        </Modal>
      </section>
    </AppLayout>
  );
}

export default Home;
