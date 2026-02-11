// Native fetch is available in Node 18+


// Polyfill for fetch if running in environment without it (though standard Node 18+ has it)
// If this fails I'll try without require if it's a module
// actually simple script for node

const QUERY_TACTICAL =
    '("PMDF" OR "PMGO" OR "Polícia Militar") AND ("Operação" OR "Prisão" OR "Decisão" OR "Confronto") -concurso -edital -inscrição -vagas -enem -vestibular -salário -assédio -pensão';

const QUERY_OFFICIAL =
    'site:pm.df.gov.br OR site:pm.go.gov.br OR site:pcdf.df.gov.br OR "PMDF" OR "PMGO" -concurso -edital -inscrição -vagas';

const buildRssUrl = (query) => {
    const googleUrl =
        'https://news.google.com/rss/search?q=' +
        encodeURIComponent(query + ' when:15d') +
        '&hl=pt-BR&gl=BR&ceid=BR:pt-419';
    return `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(googleUrl)}`;
};

const RSS_TACTICAL = buildRssUrl(QUERY_TACTICAL);
const RSS_OFFICIAL = buildRssUrl(QUERY_OFFICIAL);
const TEN_DAYS_MS = 10 * 24 * 60 * 60 * 1000;

async function verify() {
    console.log("Fetching RSS feeds...");

    const fetchFeed = async (url) => {
        try {
            const res = await fetch(url);
            const data = await res.json();
            if (data.status === "ok" && data.items?.length) return data.items;
        } catch (e) {
            console.error("Error fetching:", url, e.message);
        }
        return [];
    };

    const [tacticalItems, officialItems] = await Promise.all([
        fetchFeed(RSS_TACTICAL),
        fetchFeed(RSS_OFFICIAL)
    ]);

    console.log(`Tactical items fetched: ${tacticalItems.length}`);
    console.log(`Official items fetched: ${officialItems.length}`);

    const combined = [...tacticalItems, ...officialItems];
    const seen = new Map();
    combined.forEach((item) => {
        const key = item.title.toLowerCase().trim();
        if (!seen.has(key)) seen.set(key, item);
    });

    const now = Date.now();
    const recent = Array.from(seen.values())
        .filter((item) => {
            const pubTime = new Date(item.pubDate).getTime();
            return now - pubTime <= TEN_DAYS_MS;
        })
        .sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

    console.log(`\nTotal unique items (last 10 days): ${recent.length}`);

    const sliced = recent.slice(0, 30);
    console.log(`Items to be displayed: ${sliced.length}`);

    console.log("\n--- Sample Items ---");
    sliced.slice(0, 5).forEach(item => {
        console.log(`[${item.pubDate}] ${item.title} (${item.link})`);
        const imgMatch = (item.description || item.content || '').match(/src=["']([^"']+)["']/);
        console.log(`   Image found: ${!!item.thumbnail || !!item.enclosure?.link || !!imgMatch}`);
    });

    console.log("\n--- Debugging Official Query ---");
    const officialRaw = await fetchFeed(RSS_OFFICIAL);
    console.log(`Official Raw Count: ${officialRaw.length}`);
    if (officialRaw.length > 0) {
        console.log("Sample Official Item:");
        console.log(`Title: ${officialRaw[0].title}`);
        console.log(`Link: ${officialRaw[0].link}`);
        console.log(`Date: ${officialRaw[0].pubDate}`);
    }

    console.log("\n--- Debugging Image Extraction ---");
    if (sliced.length > 0) {
        const dbgItem = sliced[0];
        console.log("Full Description:", dbgItem.description);
        console.log("Full Content:", dbgItem.content);
        console.log("Enclosure:", dbgItem.enclosure);
        console.log("Thumbnail:", dbgItem.thumbnail);
    }

    const officialSources = sliced.filter(item =>
        /(pm\.df\.gov\.br|pm\.go\.gov\.br|pcdf\.df\.gov\.br)/.test(item.link)
    );
    console.log(`\nItems from official sources: ${officialSources.length}`);
}

verify();
