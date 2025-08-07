export default {
  name: "Nyaa.si",
  type: "search",
  async search(query, page = 1) {
    return [
      {
        title: `Search result for: ${query}`,
        link: `https://nyaa.si/?f=0&c=0_0&q=${encodeURIComponent(query)}`,
        description: "This is a dummy result for Nyaa.si",
        image: "https://nyaa.si/static/favicon.png"
      }
    ];
  }
};
