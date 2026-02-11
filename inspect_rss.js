
const url = "https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fnews.google.com%2Frss%2Fsearch%3Fq%3DPMDF%26hl%3Dpt-BR%26gl%3DBR%26ceid%3DBR%3Apt-419";
fetch(url)
  .then(res => res.json())
  .then(data => {
    console.log("Status:", data.status);
    if (data.items && data.items.length > 0) {
      console.log("First item keys:", Object.keys(data.items[0]));
      const item = data.items[0];
      console.log("Enclosure:", item.enclosure);
      console.log("Thumbnail:", item.thumbnail);
      console.log("Description:", item.description);
      console.log("Content:", item.content);
    } else {
      console.log("No items found");
    }
  })
  .catch(err => console.error(err));
