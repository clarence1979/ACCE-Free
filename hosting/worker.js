// Serves each folder of this repo at its own address. Every app here is free: no login, no payment.
// Move or rename a folder and its line below must change too.
export const SITES = {
  'electronics.teachingtools.dev': 'electronics-and-pi5',
  'hack.teachingtools.dev': 'cybersim',
  'sensehat.teachingtools.dev': 'senseforge',
  'drones.teachingtools.dev': 'droneblockstudio',
  'drone.teachingtools.dev': 'drone-simulator',
  'pseudocode.teachingtools.dev': 'pseudocodestudio',
  'gandalf.teachingtools.dev': 'gandalf',
  'city.teachingtools.dev': 'city',
  'sentry.teachingtools.dev': 'operation-sentry',
  'blender.teachingtools.dev': 'blender-lessons',
  'network.teachingtools.dev': 'networkroutetracer',
  'python.teachingtools.dev': 'learning-python',
};
// Old pages that were replaced by a newer one.
const MOVED = { 'hack.teachingtools.dev/kali-lab-sim%20(1).html': '/kali-lab-sim-updated.html' };

export default {
  async fetch(request, env) {
    const url = new URL(request.url), site = SITES[url.hostname], base = site ? '/' + site : '';
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, HEAD' } });
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
    const moved = MOVED[url.hostname + url.pathname]; if (moved) return Response.redirect(url.origin + moved, 301);
    const get = (path) => env.ASSETS.fetch(new Request(url.origin + base + path, request));
    const path = url.pathname; let r = await get(path.endsWith('/') ? path + 'index.html' : path);
    if (r.status === 404 && !path.endsWith('/')) {
      const page = await get(path + '.html');
      if (page.status !== 404) r = page;
      else if ((await get(path + '/index.html')).status !== 404) return Response.redirect(url.origin + path + '/' + url.search, 301);
    }
    if (r.status === 404) return new Response(notFound, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } });
    const h = new Headers(r.headers); h.set('access-control-allow-origin', '*'); h.set('x-content-type-options', 'nosniff');
    // Safari only plays sound from a server that can send part of a file.
    const part = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '');
    if (/\.(wav|mp3|mp4|webm|ogg)$/i.test(path) && r.status === 200) {
      h.set('accept-ranges', 'bytes');
      if (part && (part[1] || part[2]) && request.method === 'GET') {
        const all = await r.arrayBuffer(), size = all.byteLength, from = part[1] ? +part[1] : Math.max(0, size - +part[2]), to = part[1] && part[2] ? Math.min(+part[2], size - 1) : size - 1;
        if (from > to) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${size}` } });
        h.set('content-range', `bytes ${from}-${to}/${size}`); h.delete('content-length'); h.delete('etag');
        return new Response(all.slice(from, to + 1), { status: 206, headers: h });
      }
    }
    return new Response(r.body, { status: r.status, headers: h });
  },
};
const notFound = '<!doctype html><html lang="en-AU"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found</title><body style="font:18px/1.5 system-ui,sans-serif;max-width:34rem;margin:15vh auto;padding:0 1.25rem"><h1 style="font-size:1.6rem">This page is not here</h1><p>The address may have changed. <a href="/">Go to the first page of this app</a>, or see all the free tools at <a href="https://teachingtools.dev/">teachingtools.dev</a>.</p>';
