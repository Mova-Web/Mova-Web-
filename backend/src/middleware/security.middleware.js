const xss = require('xss');

/**
 * Recursively strips dangerous HTML/JS from all string fields in
 * req.body, req.query, and req.params to mitigate stored/reflected XSS.
 */
const sanitizeValue = (value) => {
  if (typeof value === 'string') return xss(value.trim());
  if (Array.isArray(value)) return value.map(sanitizeValue);
  if (value && typeof value === 'object') {
    const out = {};
    for (const key of Object.keys(value)) out[key] = sanitizeValue(value[key]);
    return out;
  }
  return value;
};

const xssSanitizer = (req, res, next) => {
  if (req.body) req.body = sanitizeValue(req.body);
  if (req.query) req.query = sanitizeValue(req.query);
  if (req.params) req.params = sanitizeValue(req.params);
  next();
};

module.exports = { xssSanitizer };
