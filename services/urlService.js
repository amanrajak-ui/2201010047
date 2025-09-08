const store = require("../models/urlStore");
const generateShortcode = require("../utils/shortcode");

function createShortUrl(longUrl, validity = 30, customCode) {
  let shortcode = customCode || generateShortcode();

  if (store.has(shortcode)) {
    throw new Error("Shortcode already exists");
  }

  const createdAt = new Date();
  const expiry = new Date(createdAt.getTime() + validity * 60000);

  const data = {
    longUrl,
    shortcode,
    createdAt,
    expiry,
    clicks: [],
  };

  store.set(shortcode, data);
  return data;
}

function getUrl(shortcode) {
  const data = store.get(shortcode);
  if (!data) throw new Error("Shortcode not found");
  if (new Date() > data.expiry) throw new Error("Link expired");
  return data;
}

function recordClick(shortcode, referrer, ip) {
  const data = getUrl(shortcode);
  data.clicks.push({
    timestamp: new Date(),
    referrer: referrer || "unknown",
    location: ip || "unknown", // you can later map IP to geo
  });
  return data.longUrl;
}

function getStats(shortcode) {
  const data = store.get(shortcode);
  if (!data) throw new Error("Shortcode not found");
  return {
    originalUrl: data.longUrl,
    createdAt: data.createdAt,
    expiry: data.expiry,
    clickCount: data.clicks.length,
    clicks: data.clicks,
  };
}

module.exports = { createShortUrl, getUrl, recordClick, getStats };
