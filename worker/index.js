// Redirect www.pybot.net to the apex, serve static assets for everything else.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.pybot.net') {
      url.hostname = 'pybot.net';
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
