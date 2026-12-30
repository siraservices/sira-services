/**
 * A short direct answer and FAQ for individual blog posts, keyed by slug.
 * The post body lives in Convex; these render around it: the answer right
 * under the title, the FAQ at the end of the article (with FAQPage markup).
 */
export interface PostExtras {
  /** Plain-text answer to the question in the title. */
  answer: string;
  faqs: { q: string; a: string }[];
}

const POST_EXTRAS: Record<string, PostExtras> = {
  "custom-ml-models-vs-off-the-shelf-ai-when-to-build": {
    answer:
      "Build a custom model when the task is specific to your business, volume is high and steady, small accuracy gains are worth real money, or your data must stay in your environment. Use an off-the-shelf model when the task is common and volume is low or uneven. Many teams start off the shelf, then build custom only where it sets them apart.",
    faqs: [
      {
        q: "Is a custom model cheaper?",
        a: "It costs more up front but less per prediction, so it can win at high, steady volume.",
      },
      {
        q: "Where should we start?",
        a: "Start with an off-the-shelf model to prove the value, then build custom where volume, accuracy or data rules justify it.",
      },
      {
        q: "What costs the most?",
        a: "Usually the data work, evaluation, monitoring and maintenance, not the model itself.",
      },
    ],
  },
};

export function getPostExtras(slug: string): PostExtras | undefined {
  return Object.prototype.hasOwnProperty.call(POST_EXTRAS, slug) ? POST_EXTRAS[slug] : undefined;
}
