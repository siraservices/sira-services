import Script from "next/script";

/**
 * ChatGPT Ads (OpenAI) Measurement Pixel base code for the data source
 * "sira.services OpenAI Pixel". The pixel ID is a public client key (it is
 * visible in the page source); NEXT_PUBLIC_OPENAI_PIXEL_ID overrides it.
 * The pixel also stores the ad click id (oppref) in a first-party cookie so
 * later conversions are attributed.
 */
const DEFAULT_PIXEL_ID = "9xUyZjwuSfU73rMz2HMNqy";

export function OpenAIPixel() {
  const pixelId = process.env.NEXT_PUBLIC_OPENAI_PIXEL_ID || DEFAULT_PIXEL_ID;
  if (!pixelId) return null;
  const id = JSON.stringify(pixelId);
  return (
    <Script id="openai-pixel" strategy="afterInteractive">
      {`(function (w, d, s, u) {
  if (w.oaiq) return;
  var q = function () { q.q.push(arguments); };
  q.q = [];
  w.oaiq = q;
  var js = d.createElement(s);
  js.async = true;
  js.src = u;
  var f = d.getElementsByTagName(s)[0];
  f.parentNode.insertBefore(js, f);
})(window, document, "script", "https://bzrcdn.openai.com/sdk/oaiq.min.js");
oaiq("init", { pixelId: ${id} });`}
    </Script>
  );
}
