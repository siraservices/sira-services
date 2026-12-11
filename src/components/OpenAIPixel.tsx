import Script from "next/script";

/**
 * ChatGPT Ads (OpenAI) Measurement Pixel base code. Renders nothing unless
 * NEXT_PUBLIC_OPENAI_PIXEL_ID is set. The pixel also stores the ad click id
 * (oppref) in a first-party cookie so later conversions are attributed.
 */
export function OpenAIPixel() {
  const pixelId = process.env.NEXT_PUBLIC_OPENAI_PIXEL_ID;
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
