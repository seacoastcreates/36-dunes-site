import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import PostLeadOffers from "../../components/PostLeadOffers";

const TITLE = "The Biggest Complaint My Review Model Couldn't See";
const URL = "https://36dunes.com/blog/sentence-level-review-model";

export const metadata: Metadata = {
  title: `${TITLE} — 36 Dunes`,
  description:
    "A review model scored value for money as negative twice in 1,284 mentions at a luxury resort. Read sentence by sentence, 57% of price talk was negative. How I rebuilt the model and tested it on a new property.",
  alternates: { canonical: "/blog/sentence-level-review-model" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  author: { "@type": "Person", name: "Kirby Robinson", url: "https://36dunes.com" },
  publisher: { "@type": "Organization", "@id": "https://36dunes.com/#organization", name: "36 Dunes", url: "https://36dunes.com" },
  datePublished: "2026-11-29",
  mainEntityOfPage: URL,
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://36dunes.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://36dunes.com/blog" },
    { "@type": "ListItem", position: 3, name: TITLE, item: URL },
  ],
};

type Bar = { label: string; value: number; meta: string };

// Share of sentences about each aspect that read as negative (sentence tagger,
// 12,793 sentences from 2,393 reviews).
const NEGATIVE_SHARE: Bar[] = [
  { label: "Value", value: 0.571, meta: "1,014 sentences" },
  { label: "Cleanliness", value: 0.411, meta: "855 sentences" },
  { label: "Noise", value: 0.4, meta: "325 sentences" },
  { label: "Staff and service", value: 0.372, meta: "2,947 sentences" },
  { label: "Room", value: 0.331, meta: "1,876 sentences" },
  { label: "Food and drink", value: 0.31, meta: "2,273 sentences" },
  { label: "Amenities", value: 0.253, meta: "2,284 sentences" },
  { label: "Breakfast", value: 0.244, meta: "1,178 sentences" },
  { label: "Location and view", value: 0.058, meta: "2,906 sentences" },
];

// Per-topic model on the resort's 12,223 sentences (8,467 mention a topic).
const PER_TOPIC_NEGATIVE: Bar[] = [
  { label: "Speed of service", value: 0.771, meta: "170 sentences" },
  { label: "Value and price", value: 0.736, meta: "876 sentences" },
  { label: "Noise", value: 0.698, meta: "192 sentences" },
  { label: "Check-in, booking and billing", value: 0.645, meta: "533 sentences" },
  { label: "Cleanliness", value: 0.447, meta: "604 sentences" },
  { label: "Room condition", value: 0.357, meta: "1,083 sentences" },
  { label: "Amenities", value: 0.332, meta: "1,215 sentences" },
  { label: "Staff and service", value: 0.317, meta: "2,568 sentences" },
  { label: "Food quality", value: 0.271, meta: "1,325 sentences" },
  { label: "Events and venue", value: 0.219, meta: "279 sentences" },
  { label: "Drinks and bar", value: 0.196, meta: "255 sentences" },
  { label: "Atmosphere", value: 0.071, meta: "496 sentences" },
  { label: "View and location", value: 0.05, meta: "2,298 sentences" },
];

// Same 888 held-out test sentences for both designs.
const COMPARISON: { metric: string; previous: number; perTopic: number }[] = [
  { metric: "Right topics found (micro-F1)", previous: 0.754, perTopic: 0.851 },
  { metric: "Right topic with the right sentiment (micro-F1)", previous: 0.607, perTopic: 0.78 },
  { metric: "Sentences with everything right", previous: 0.502, perTopic: 0.7 },
  { metric: "Same score on the 35 mixed-sentiment sentences", previous: 0.343, perTopic: 0.614 },
];

function BarRow({ label, value, meta, scaleMax = 1 }: Bar & { scaleMax?: number }) {
  return (
    <div className="bar-row">
      <div className="bar-label-row">
        <span>{label}</span>
        <span className="rate">{Math.round(value * 100)}%</span>
      </div>
      <div className="bar-track">
        <div className="bar-fill" style={{ width: `${Math.min((value / scaleMax) * 100, 100)}%` }} />
      </div>
      <div className="bar-meta">{meta}</div>
    </div>
  );
}

export default function SentenceLevelReviewModelPost() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbLd]) }}
      />
      <SiteHeader />

      <main>
        <section className="plain page-intro">
          <div className="wrap">
            <Link className="back-link" href="/blog">
              ← All posts
            </Link>
            <div className="post-intro-grid">
              <div>
                <div className="eyebrow">BUILD LOG</div>
                <h1>{TITLE}</h1>
                <p className="lede">
                  My review-intelligence pipeline scored value for money as
                  negative twice in 1,284 mentions at a luxury resort. Read
                  one sentence at a time, 57% of what guests said about price
                  was negative. This is how I found the gap, the model I built
                  to close it, and what it found on a property it had never
                  seen.
                </p>
                <div className="article-meta">
                  <span>November 29, 2026</span>
                  <span>8 min read</span>
                  <span>Applied NLP</span>
                </div>
              </div>
              <Image
                className="post-title-image"
                src="/blog/sentence-level-review-model/thumb.jpg"
                alt="A five-star review reading 'The view is stunning, but for this price I expected more', split into two tagged pieces: view, positive and value, negative"
                width={720}
                height={540}
                priority
                sizes="(max-width: 780px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        <section className="plain" id="content">
          <div className="wrap prose">
            <p>
              In September I wrote about{" "}
              <Link href="/blog/review-intelligence-prototype">
                a review-intelligence prototype
              </Link>{" "}
              for a coastal hotel: scrape the public reviews, score each one
              for sentiment, tag which aspects it mentions, and show where a
              healthy star average is hiding a specific problem. One line in
              that post has bothered me since. I wrote that value for money
              was negative &quot;essentially never.&quot;
            </p>
            <p>
              This week I ran the same pipeline on a third property, and that
              line stopped being believable. The property is a luxury
              oceanfront resort in southern Maine that I&apos;m preparing a
              pitch for: rooms, restaurants, a destination spa with several
              pools, and a large wedding and conference business. Rates run
              from several hundred dollars to more than a thousand a night.
              I pulled 2,393 public reviews from Google, TripAdvisor and
              Yelp, averaging 4.39 stars.
            </p>

            <h2>Two negative mentions in 1,284</h2>
            <p>
              The pipeline tagged value for money 1,284 times across the four
              business lines and scored two of those mentions as negative.
              Anyone who has read reviews of an expensive resort knows that
              can&apos;t be right. &quot;For this price I expected more&quot;
              is close to the house style of the genre.
            </p>
            <p>
              The cause is a design shortcut, and it was in the first
              prototype too. The pipeline gives each review one sentiment,
              then applies that sentiment to every aspect the review
              mentions. Take a five-star review that says the view is
              stunning, the staff were lovely, and the resort fee felt like a
              cash grab. The review as a whole is positive, so the price
              complaint is counted as a positive mention of value. People who
              complain about price in an otherwise happy review are exactly
              the guests this method can&apos;t hear.
            </p>
            <p>
              So the earlier finding wasn&apos;t evidence that guests were
              happy with the price. It was evidence that I was measuring at
              the wrong grain.
            </p>

            <h2>Step one: read sentences, not reviews</h2>
            <p>
              The first fix was to stop scoring whole reviews. I split the
              resort&apos;s reviews into 12,793 sentences and trained two
              small models to read them one at a time: one tags which of nine
              aspects a sentence is about, and the other gives the sentence
              its own sentiment.
            </p>
            <ul>
              <li>
                <strong>Models</strong>: two SetFit classifiers on the{" "}
                <code>BAAI/bge-small-en-v1.5</code> sentence-embedding base.
                They are small enough to tag every sentence on a laptop CPU
                in seconds.
              </li>
              <li>
                <strong>Training data</strong>: 499 labeled sentences from
                this property, with 220 more held out for testing. The split
                is by review, so no review has sentences on both sides.
              </li>
              <li>
                <strong>Accuracy on a random sample of held-out sentences</strong>:
                0.80 micro-F1 on aspects, 0.84 accuracy on sentiment.
              </li>
            </ul>
            <p>
              Fine-tuning itself was not what made these models work. The
              same base model with no fine-tuning and the same classifier
              head scored only 3 to 5 points lower. What moved the numbers
              was the head: the default one found almost none of the rare
              aspects (it caught 30% of noise sentences), and a
              class-balanced head took aspect micro-F1 from 0.67 to 0.80.
              Most of the accuracy comes from good pretrained embeddings and
              a carefully fitted last layer.
            </p>

            <h2>What the resort&apos;s reviews say when you read them that way</h2>

            <div className="chart-card">
              <div className="chart-title">
                Share of sentences about each aspect that are negative
              </div>
              <div className="aspect-group">
                {NEGATIVE_SHARE.map((b) => (
                  <BarRow key={b.label} {...b} scaleMax={0.6} />
                ))}
              </div>
            </div>

            <p>
              Value went from the property&apos;s quietest subject to its
              sorest one. Of 1,014 sentences about price and worth, 57% are
              negative and 16% are positive. It is also getting worse: 66% of
              value sentences in the last twelve months are negative, against
              55% before that. Cleanliness moved the same way (40% to 51%),
              and so did amenities (24% to 34%).
            </p>
            <p>
              The setting is the opposite story. Location and view is the
              most discussed subject after staff, and 81% of those sentences
              are positive. That is the pattern a 4.39-star average was
              compressing: guests love where the resort is and increasingly
              question what they paid to be there.
            </p>
            <p>
              Two cautions on those numbers. A share of sentences is not a
              share of guests, since one unhappy guest can write five
              sentences about the bill. And the balanced head favors catching
              a mention over being sure of it, so the counts run a little
              high. I trust the ranking and the direction more than any
              single percentage.
            </p>

            <h2>Step two: one sentence can hold two opinions</h2>
            <p>
              Sentence-level scoring still has the original flaw, one size
              down. &quot;The location is beautiful but service was
              non-existent&quot; is a single sentence, and a single sentiment
              for it will be wrong about either the location or the service.
              The small models handle this with a &quot;mixed&quot; label,
              which is their weakest class and tells you nothing about which
              half was the complaint.
            </p>
            <p>
              The second model asks a narrower question. It is{" "}
              <code>microsoft/deberta-v3-base</code> fine-tuned on pairs of a
              topic and a sentence, and for each pair it answers one of four
              ways: the sentence doesn&apos;t mention this topic, or it
              mentions it negatively, neutrally or positively. It checks 13
              topics per sentence, so the example above comes back as view
              and location positive, staff and service negative.
            </p>
            <p>
              I trained it on 3,512 labeled sentences from the two inns in my
              earlier work and tested on 888 held-out sentences, again split
              by review. Training took about 20 minutes on a free Colab GPU.
              &quot;Previous design&quot; below is a small topic model plus
              one sentiment per sentence, the same approach as step one.
            </p>

            <div className="chart-card">
              <div className="chart-title">
                Previous design against the per-topic model, same 888 test sentences
              </div>
              {COMPARISON.map((c, i) => (
                <div className="aspect-group" key={c.metric} style={i ? { marginTop: 26 } : undefined}>
                  <h4>{c.metric}</h4>
                  <BarRow label="One sentiment per sentence" value={c.previous} meta="" />
                  <BarRow label="Per-topic model" value={c.perTopic} meta="" />
                </div>
              ))}
            </div>

            <p>
              The share of sentences where every topic and every sentiment
              came out right went from 50% to 70%. On the sentences that
              carry two different opinions, the score nearly doubled, though
              that test has only 35 sentences in it, so treat it as a
              direction and not a measurement. Mixed sentences turn out to be
              rare, about 4% of what I labeled. They matter more than their
              share suggests, because &quot;great, but&quot; is how polite
              guests deliver bad news.
            </p>

            <h2>The test: a property the model had never seen</h2>
            <p>
              The per-topic model learned from two smaller inns, and its
              README says plainly that performance on a new property is not
              measured yet. So the resort was the test. I ran all 12,223 of
              its review sentences through the model on my laptop.
            </p>
            <p>
              It is slow there: about 0.6 seconds a sentence on CPU, because
              each sentence takes 13 passes, one per topic. The run took just
              under two hours, which is the price of the extra accuracy. On a
              GPU the same job takes minutes, and that is where it will run
              for anything recurring.
            </p>

            <div className="chart-card">
              <div className="chart-title">
                Per-topic model: share of each topic&apos;s sentences that are negative
              </div>
              <div className="aspect-group">
                {PER_TOPIC_NEGATIVE.map((b) => (
                  <BarRow key={b.label} {...b} scaleMax={0.8} />
                ))}
              </div>
            </div>

            <p>
              Value held up as a finding and got sharper. The model found 876
              sentences about price, and 74% of them are negative against 9%
              positive. In the last twelve months it is 85%, up from 72%
              before. A model trained only on this resort and a model trained
              only on other properties both put value near the top of the
              list and both say it is getting worse.
            </p>
            <p>
              The gap between 57% and 74% has a specific cause. On the 767
              sentences both models tagged as being about value, the new
              model called 564 negative. The small model had labeled 360 of
              those negative and 159 &quot;mixed.&quot; That is the
              &quot;great, but&quot; sentence again: the small model could
              tell something in it was unhappy, and the per-topic model could
              say it was the price. The two flatly contradicted each other,
              one positive and one negative, on 38 of the 767, about 5%.
            </p>
            <p>
              The larger topic list also surfaced three things the nine-aspect
              tagger had no label for or was blurring:
            </p>
            <ul>
              <li>
                <strong>Speed of service</strong> is the most negative topic
                on the property at 77%, though on only 170 sentences.
              </li>
              <li>
                <strong>Check-in, booking and billing</strong> is 64% negative
                across 533 sentences, and 74% in the last twelve months.
                Resort fees and reservations that can&apos;t be had land here.
              </li>
              <li>
                <strong>Noise</strong> is 70% negative, where the small model
                said 40%. The small model was tagging more sentences as noise
                than the new one, including guests who enjoyed hearing the
                ocean or the live music in the lobby, and that diluted the
                complaint rate.
              </li>
            </ul>
            <p>
              The setting came out the same either way: 92% of sentences about
              the view and location are positive. And sentences that carry two
              different opinions were 438 of the 12,223, or 3.6%, close to the
              4% in my labeled data.
            </p>
            <p>
              What this run does not give me is an accuracy number for the new
              property. I have no hand-labeled sentences from the resort under
              the 13-topic scheme, so two models agreeing is corroboration,
              not measurement. Labeling a few hundred of them is the next
              step before I put a figure on how well the model transfers.
            </p>

            <h2>What I&apos;d flag before anyone relies on this</h2>
            <ul>
              <li>
                <strong>The labels came from an LLM.</strong> Claude labeled
                the training and test sentences following a written guide,
                and I spot-checked them. The scores measure agreement with
                that labeling, not with a panel of human annotators.
              </li>
              <li>
                <strong>Rare topics are noisy.</strong> Service speed has 17
                test examples and drinks has 19. Their scores can swing on a
                handful of sentences.
              </li>
              <li>
                <strong>More labels of the same kind won&apos;t fix it.</strong>{" "}
                Doubling the labeled set moved the earlier model by about one
                point. The jump came from changing the question the model is
                asked, not from feeding it more examples.
              </li>
            </ul>

            <p>
              The lesson I&apos;m taking from this is about the unit of
              measurement. A star rating averages a whole stay. A review-level
              score averages a whole review. Each step down toward the
              individual opinion made a different problem visible, and the
              largest one at this property had been sitting inside its
              happiest reviews.
            </p>

            <blockquote>
              People who complain about price in an otherwise happy review
              are exactly the guests a review-level score can&apos;t hear.
            </blockquote>
          </div>
        </section>

        <PostLeadOffers />

        <section className="band" id="contact">
          <div className="wrap contact-inner">
            <div className="eyebrow">START A PROJECT</div>
            <h2>Sitting on review or feedback data nobody&apos;s systematically reading?</h2>
            <p className="lede">
              Tell us what you&apos;re working with. We&apos;ll tell you
              honestly whether there&apos;s a real signal in it worth
              building for.
            </p>
            <div className="contact-actions">
              <Link className="btn btn-primary" href="/rfp">
                Request a proposal
              </Link>
              <a className="btn btn-ghost" href="mailto:kirby@36dunes.com">
                kirby@36dunes.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
