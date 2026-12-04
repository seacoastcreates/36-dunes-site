import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import PostLeadOffers from "../../components/PostLeadOffers";
import FlowDiagram from "../../components/FlowDiagram";

const TITLE = "My Jobs Report Model Missed This Morning's Number by 121,000";
const URL = "https://36dunes.com/blog/jobs-report-forecaster";
const LIVE = "https://nfp-forecaster.36dunes.com";

export const metadata: Metadata = {
  title: `${TITLE} — 36 Dunes`,
  description:
    "I built a forecaster for the monthly US jobs report. It called +115,000 payrolls for November 2026 and the first print was -6,000. How it's built, its 126-month backtest, and what one miss does and doesn't tell you.",
  alternates: { canonical: "/blog/jobs-report-forecaster" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  image: "https://36dunes.com/blog/jobs-report-forecaster/dashboard.jpg",
  author: { "@type": "Person", name: "Kirby Robinson", url: "https://36dunes.com" },
  publisher: { "@type": "Organization", "@id": "https://36dunes.com/#organization", name: "36 Dunes", url: "https://36dunes.com" },
  datePublished: "2026-12-04",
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

// The forecast published before the 8:30am release on December 4, 2026,
// against the first print.
const RELEASE: { target: string; forecast: string; range: string; actual: string; verdict: string }[] = [
  { target: "Payrolls", forecast: "+115k", range: "0k to 230k", actual: "−6k", verdict: "Missed by 121k, outside the range" },
  { target: "Unemployment rate", forecast: "4.1%", range: "3.9% to 4.3%", actual: "4.0%", verdict: "Off by 0.1, inside the range" },
  { target: "Hourly earnings, m/m", forecast: "0.20%", range: "0.05% to 0.35%", actual: "0.21%", verdict: "Off by 0.01, inside the range" },
];

// Average payroll miss in thousands, walk-forward backtest, January 2015 to
// October 2026, COVID months excluded (126 months).
const PAYROLL_MAE: { label: string; value: number; meta: string }[] = [
  { label: "Repeat last month (naive)", value: 99.2, meta: "The baseline every model has to beat" },
  { label: "Three-month average (trend)", value: 88.8, meta: "" },
  { label: "Ridge regression", value: 88.0, meta: "" },
  { label: "Chronos-2", value: 83.4, meta: "Zero-shot foundation model, not trained here" },
  { label: "Gradient boosting", value: 82.0, meta: "" },
  { label: "Ensemble of the four", value: 79.6, meta: "The published forecast" },
];

// How much smaller the ensemble's average miss is than the naive forecast's.
const SKILL: { label: string; value: number; meta: string }[] = [
  { label: "Hourly earnings, m/m", value: 0.41, meta: "Average miss 0.10 points; within 0.1 in 79% of months" },
  { label: "Payrolls", value: 0.2, meta: "Average miss 80k; called the direction in 71% of months" },
  { label: "Unemployment rate", value: 0.05, meta: "Average miss 0.10 points; within 0.1 in 77% of months" },
];

export default function JobsReportForecasterPost() {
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
                  I built a forecaster for the monthly US jobs report. Before
                  this morning&apos;s release it called 115,000 new jobs for
                  November. The first print was a loss of 6,000. This is how
                  the model is built, how it has done over 126 months of
                  backtests, and what one bad morning does and doesn&apos;t
                  say about it.
                </p>
                <div className="article-meta">
                  <span>December 4, 2026</span>
                  <span>7 min read</span>
                  <span>Forecasting</span>
                </div>
              </div>
              <Image
                className="post-title-image"
                src="/blog/jobs-report-forecaster/thumb.jpg"
                alt="A gold bar marking the model's 80% range for November payrolls, 0k to 230k, with the forecast line at +115k and the actual first print, −6k, sitting just outside the bar's left edge"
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
              On the first Friday of most months, at 8:30 in the morning
              Eastern, the Bureau of Labor Statistics publishes the jobs
              report. Three numbers in it get most of the attention: how many
              jobs employers added (nonfarm payrolls), the unemployment rate,
              and how much average hourly earnings grew. Markets move on
              them, and banks and forecasters publish their guesses
              beforehand.
            </p>
            <p>
              I wanted to know how well a small, honest model could make that
              guess using only free public data. The result is the{" "}
              <a href={LIVE} target="_blank" rel="noopener noreferrer">
                Jobs Report Forecaster
              </a>
              : a notebook that makes the forecast and a dashboard that shows
              it, with a full record of how the same method would have done
              every month since 2015.
            </p>

            <h2>This morning&apos;s call, and the print</h2>
            <p>
              The forecast for November went up on the dashboard before the
              release. Here it is against what BLS printed.
            </p>

            <div className="chart-card">
              <div className="chart-title">
                November 2026 jobs report: forecast against first print
              </div>
              <div className="result-table-scroll">
                <table className="result-table">
                  <thead>
                    <tr>
                      <th></th>
                      <th>Forecast</th>
                      <th>80% range</th>
                      <th>Actual</th>
                      <th>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RELEASE.map((r) => (
                      <tr key={r.target}>
                        <th scope="row">{r.target}</th>
                        <td>{r.forecast}</td>
                        <td>{r.range}</td>
                        <td className="actual">{r.actual}</td>
                        <td>{r.verdict}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p>
              Earnings were nearly exact and unemployment was one tick off.
              Payrolls were not close. The four models in the ensemble ranged
              from 72,000 to 151,000, so none of them saw a negative month
              coming. The one comfort is small: simply repeating
              October&apos;s 165,000 would have missed by 171,000.
            </p>
            <p>
              The print also landed outside the 80% range, by 6,000 jobs. An
              80% range is supposed to miss one month in five, so a miss on
              its own is not a failure. But I should say the plain thing
              about that range: over the backtest it has caught 74% of
              payroll prints, not 80%. It runs a little narrow, because
              payroll surprises over the last two years have been bigger than
              the ten-year history the range is built from.
            </p>

            <figure>
              <Image
                src="/blog/jobs-report-forecaster/dashboard.jpg"
                alt="The Jobs Report Forecaster dashboard before the release: payrolls +115k, unemployment 4.1%, hourly earnings 0.20%, each with its range and the individual model forecasts, above a chart of three years of forecasts against first prints"
                width={1600}
                height={1504}
                sizes="(max-width: 780px) 100vw, 720px"
              />
              <figcaption>
                The dashboard as it stood before the 8:30 release.
              </figcaption>
            </figure>

            <h2>Forecasting the first print, with only what was public</h2>
            <p>
              Two rules shaped the whole project, and both are about not
              fooling myself.
            </p>
            <p>
              The first is that the target is the <strong>first print</strong>
              , the number BLS publishes on release morning. Jobs numbers are
              revised for months afterward, sometimes heavily. September was
              first reported as 29,000 jobs, later revised up to 60,000, and
              revised down to 3,000 this morning. The first print
              is the number people react to, so it is the one worth
              forecasting. A model trained on today&apos;s revised history is
              practicing for a test nobody takes.
            </p>
            <p>
              The second is no look-ahead. For every month in the backtest,
              the model sees only what had been published by then. The St.
              Louis Fed keeps an archive called ALFRED that stores each data
              series as it looked on any past date, so I can rebuild what an
              analyst knew on the eve of each release, revisions and all.
            </p>
            <p>The inputs fall into three groups:</p>
            <ul>
              <li>
                <strong>The recent record, as known at the time</strong>:
                payroll gains over the last 1, 3, 6 and 12 months, the latest
                revision, the last unemployment rate and its recent change,
                and recent earnings growth.
              </li>
              <li>
                <strong>Same-month signals that come out before the report</strong>:
                ADP&apos;s private payroll count, weekly jobless claims
                (including the week BLS runs its survey), job openings,
                consumer sentiment, temp-help jobs and weekly hours.
              </li>
              <li>
                <strong>The calendar</strong>: whether four or five weeks
                separated the survey weeks, which moves both payrolls and
                earnings.
              </li>
            </ul>

            <h2>Four small models and a simple average</h2>
            <p>
              Each target gets the same line-up. Two baselines set the bar:
              repeat last month, and follow the recent trend. Then three
              models try to beat them. Ridge regression is a regularized
              linear model. Gradient boosting uses shallow trees, which can
              pick up effects a straight line can&apos;t, such as claims
              mattering more once they start rising. The third is{" "}
              <a
                href="https://huggingface.co/amazon/chronos-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chronos-2
              </a>
              , Amazon&apos;s pretrained time-series model. I don&apos;t
              train it at all. Each month it is handed the history as known
              at the time, plus ADP and claims, and asked what comes next.
            </p>
            <p>
              The published forecast is the plain average of the members. The
              weights are equal on purpose: with 126 months of test data,
              fitted weights would mostly learn noise. The unemployment
              ensemble leaves out the trend baseline, which did worse there
              than no change at all.
            </p>

            <FlowDiagram
              label="Jobs Report Forecaster pipeline"
              caption="The whole run takes about six minutes on a free Colab CPU, with no API keys."
              steps={[
                { label: "Real-time data", detail: "ALFRED snapshots of what was known before each release" },
                { label: "Features", detail: "Recent record, same-month signals, calendar" },
                { label: "Four models", detail: "Trend, ridge, gradient boosting, Chronos-2" },
                { label: "Ensemble and range", detail: "Equal-weight average, range from past misses" },
                { label: "Dashboard", detail: "One JSON file, pushed to a Next.js site" },
              ]}
            />

            <h2>Ranges built from the model&apos;s own misses</h2>
            <p>
              A point forecast with no range invites more trust than it has
              earned. The ranges here don&apos;t come from a statistical
              assumption about how errors ought to behave. They come from how
              the model has actually missed: take the ensemble&apos;s errors
              over the previous ten years, each one made on a month it had
              never seen, and find the size of miss that 80% of them fell
              under. The forecast plus or minus that number is the 80% range.
              The method is called split-conformal prediction.
            </p>
            <p>
              Its weakness is the one this morning exposed. It assumes the
              next miss will look like the last ten years of misses. When the
              data gets jumpier, the range lags behind.
            </p>

            <h2>The record over 126 months</h2>
            <p>
              The backtest refits every model each month from January 2015
              through October 2026 and asks it to call the next report. March
              2020 through June 2021 is left out of both training and
              scoring, since no model of ordinary months should be graded on
              a month that lost 20 million jobs.
            </p>

            <div className="chart-card">
              <div className="chart-title">
                Average payroll miss by model, thousands of jobs (lower is better)
              </div>
              <div className="aspect-group">
                {PAYROLL_MAE.map((b) => (
                  <div className="bar-row" key={b.label}>
                    <div className="bar-label-row">
                      <span>{b.label}</span>
                      <span className="rate">{b.value.toFixed(1)}k</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${b.value}%` }} />
                    </div>
                    {b.meta && <div className="bar-meta">{b.meta}</div>}
                  </div>
                ))}
              </div>
            </div>

            <p>
              The average beats every one of its members, which is the usual
              argument for an ensemble. But look at the scale. The best I can
              do is miss by 80,000 jobs in a typical month, against 99,000
              for a forecast that takes no thought at all. Only 40% of the
              ensemble&apos;s calls land within 50,000 of the print.
            </p>

            <div className="chart-card">
              <div className="chart-title">
                How much the ensemble beats repeating last month
              </div>
              <div className="aspect-group">
                {SKILL.map((b) => (
                  <div className="bar-row" key={b.label}>
                    <div className="bar-label-row">
                      <span>{b.label}</span>
                      <span className="rate">{Math.round(b.value * 100)}%</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${(b.value / 0.5) * 100}%` }} />
                    </div>
                    <div className="bar-meta">{b.meta}</div>
                  </div>
                ))}
              </div>
            </div>

            <p>
              The three targets are very different problems. Earnings growth
              is the most forecastable, mostly because last month&apos;s
              number is a poor guide and a 12-month average is a good one.
              The unemployment rate is the opposite: it rarely moves more
              than a tenth, so &quot;no change&quot; is already a strong
              forecast and the model adds only 5% to it.
            </p>
            <p>
              Payrolls sit in between, and the model&apos;s own internals
              explain this morning. Its most important input by a wide margin
              is the 12-month average of payroll gains. It is mostly a
              careful trend follower that adjusts for claims and openings.
              That works in steady stretches. This year payrolls have swung
              from 162,000 to 29,000 to 165,000 to −6,000 in four months, and
              a trend follower lands in the middle of swings like that every
              time.
            </p>

            <h2>Did the foundation model earn its place?</h2>
            <p>
              I tested whether Chronos-2 helped before keeping it, using a
              Diebold-Mariano test, which compares two
              forecasts&apos; errors month by month and asks whether the
              difference could be luck.
            </p>
            <ul>
              <li>
                <strong>Earnings</strong>: a real gain. Average miss fell
                from 0.105 to 0.100 points, better in 62% of months, with a
                p-value of 0.005.
              </li>
              <li>
                <strong>Payrolls and unemployment</strong>: average miss fell
                by 1 to 2%, which is not distinguishable from luck (p around
                0.4).
              </li>
            </ul>
            <p>
              It stays in all three ensembles because it doesn&apos;t hurt
              and it helps one. This morning it was the closest member on
              payrolls at 72,000, which is one data point and proves nothing.
              One caution goes the other way: Chronos-2 was pretrained on
              large public collections of time series, and some of those
              include US macro data, so it may have seen parts of the pre-2023
              history it is being tested on. I can&apos;t rule that out.
            </p>

            <h2>What I don&apos;t know yet</h2>
            <ul>
              <li>
                <strong>Whether it beats the consensus.</strong> This is the
                comparison that matters, and I don&apos;t have it. Beating
                &quot;repeat last month&quot; is a low bar. The real
                benchmark is the median forecast of professional economists,
                and there is no free feed of that history. The dashboard has
                a scorecard for logging the consensus each month, so the
                answer builds up one release at a time.
              </li>
              <li>
                <strong>ADP and claims are not truly real-time.</strong>{" "}
                Payrolls, unemployment and earnings use the archive of
                as-published values. ADP and claims use today&apos;s versions
                of their history, and ADP rebuilt its whole series in 2022.
                That flatters the backtest by some amount I haven&apos;t
                measured.
              </li>
              <li>
                <strong>The payroll range is too narrow.</strong> Covered
                above: 74% against a target of 80%.
              </li>
            </ul>
            <p>
              None of this is investment advice, and the dashboard says so.
              It is a research tool with its record attached.
            </p>

            <h2>Why publish the miss</h2>
            <p>
              Because the record is the product. A forecast you only hear
              about when it was right is advertising. The{" "}
              <a href={`${LIVE}/backtest`} target="_blank" rel="noopener noreferrer">
                backtest page
              </a>{" "}
              shows every monthly miss since 2015, including the ugly ones,
              and November now joins them. The same idea runs through{" "}
              <a
                href="https://groundwork.36dunes.com/model"
                target="_blank"
                rel="noopener noreferrer"
              >
                Groundwork
              </a>
              , my housing forecaster: show the track record next to the
              prediction, so the reader can decide how much weight it
              deserves.
            </p>
            <p>
              It also keeps the claim honest. What this model offers is not
              &quot;I know Friday&apos;s number.&quot; It is &quot;here is a
              reasonable center, here is how wide the uncertainty really is,
              and here is the evidence for both.&quot; For payrolls, that
              uncertainty is wide, and this morning was a reminder of it.
            </p>

            <blockquote>
              A forecast is only as useful as its record. Show the months it
              got wrong next to the months it got right.
            </blockquote>
          </div>
        </section>

        <PostLeadOffers />

        <section className="band" id="contact">
          <div className="wrap contact-inner">
            <div className="eyebrow">START A PROJECT</div>
            <h2>Have a number your business has to guess every month?</h2>
            <p className="lede">
              Demand, staffing, cash, inventory. Tell us what you&apos;re
              forecasting by feel. We&apos;ll tell you honestly how much a
              model could tighten it, and show the backtest before you rely
              on it.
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
