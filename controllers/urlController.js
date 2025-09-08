const { createShortUrl, recordClick, getStats } = require("../services/urlService");

exports.createShortUrl = (req, res) => {
  try {
    const { url, validity, shortcode } = req.body;
    if (!url) return res.status(400).json({ error: "URL is required" });

    const data = createShortUrl(url, validity, shortcode);
    return res.status(201).json({
      shortLink: `${req.protocol}://${req.get("host")}/${data.shortcode}`,
      expiry: data.expiry.toISOString(),
    });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

exports.redirectUrl = (req, res) => {
  try {
    const { code } = req.params;
    const longUrl = recordClick(code, req.get("referer"), req.ip);
    return res.redirect(longUrl);
  } catch (err) {
    return res.status(404).json({ error: err.message });
  }
};

exports.getStats = (req, res) => {
  try {
    const { code } = req.params;
    const stats = getStats(code);
    return res.json(stats);
  } catch (err) {
    return res.status(404).json({ error: err.message });
  }
};
