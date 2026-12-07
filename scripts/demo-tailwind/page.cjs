// Shared content setting: scan the demo page itself (markup and its inline scripts),
// minus the CSS that build-demo-css.mjs writes into it, so old rules never keep themselves alive.
const path = require('path');

module.exports = (id) => ({
  content: {
    files: [path.join(__dirname, '../../public/demos', `${id}.html`)],
    transform: { html: (src) => src.replace(/<style id="tw-build">[\s\S]*?<\/style>/, '') },
  },
});
