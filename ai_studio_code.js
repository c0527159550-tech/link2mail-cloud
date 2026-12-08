export default {
  async fetch(request, env, ctx) {
    return new Response("Link2Mail Cloud Worker is running!", {
      headers: { "content-type": "text/plain;charset=UTF-8" }
    });
  },
};