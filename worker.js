// Subdomain -> single page under sub/. Everything else is plain static assets.
const SUBDOMAINS = {
  "sf2026.junha.xyz": "/sub/sf2026",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const page = SUBDOMAINS[url.hostname];
    if (page) {
      url.pathname = page;
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
