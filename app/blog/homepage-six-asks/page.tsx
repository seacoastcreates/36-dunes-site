import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

export const metadata: Metadata = {
  title: "My Homepage Asked Visitors for Six Different Things — 36 Dunes",
  description:
    "I counted every button on my own homepage: 13 buttons making six different asks. What I cut, what I kept, and a 20-minute audit for your own site.",
  alternates: { canonical: "/blog/homepage-six-asks" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "My Homepage Asked Visitors for Six Different Things",
  image: "https://36dunes.com/blog/homepage-six-asks/thumb.jpg",
  author: { "@type": "Person", name: "Kirby Robinson", url: "https://36dunes.com" },
  publisher: { "@type": "Organization", "@id": "https://36dunes.com/#organization", name: "36 Dunes", url: "https://36dunes.com" },
  datePublished: "2026-12-01",
  mainEntityOfPage: "https://36dunes.com/blog/homepage-six-asks",
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://36dunes.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://36dunes.com/blog" },
    { "@type": "ListItem", position: 3, name: "My Homepage Asked Visitors for Six Different Things", item: "https://36dunes.com/blog/homepage-six-asks" },
  ],
};

export default function HomepageSixAsksPost() {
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
                <div className="eyebrow">FIELD NOTES</div>
                <h1>My Homepage Asked Visitors for Six Different Things</h1>
                <p className="lede">
                  I counted every button on my own homepage and found 13 of
                  them, making six different asks. What I cut, what I kept,
                  and a 20-minute audit you can run on your own site.
                </p>
                <div className="article-meta">
                  <span>December 1, 2026</span>
                  <span>5 min read</span>
                  <span>Small business</span>
                </div>
              </div>
              <Image
                className="post-title-image"
                src="/blog/homepage-six-asks/thumb.jpg"
                alt="Six dim outlined buttons with different labels on the left, an arrow, and a single gold button reading ‘Get 10 free leads’ on the right, on a dark background"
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
              This week I asked a plain question about my own homepage: are
              there too many things to click? I had an AI assistant read the
              page’s code and list every place it asked a visitor to do
              something. I expected a couple of nitpicks.
            </p>
            <p>
              The list had 13 buttons on it. Worse, they weren’t 13 ways of
              asking for the same thing. They were six different asks, and
              the main one changed halfway down the page.
            </p>
            <p>
              None of it was there by accident. Every button was added for a
              good reason, one at a time, over three months. That’s how it
              happens to most small-business sites, so here is what I found
              and what I did about it.
            </p>

            <h2>The six asks</h2>
            <p>
              The page is supposed to do one job: get a sales team to request
              ten free researched leads for their territory. Here is what it
              was actually asking for.
            </p>
            <ol>
              <li>
                <strong>Request 10 free leads.</strong> The one I care about.
              </li>
              <li>
                <strong>Book a 15-minute call.</strong> Twice, top and bottom.
              </li>
              <li>
                <strong>Read how it works.</strong> A link out to the case
                study.
              </li>
              <li>
                <strong>Download a checklist.</strong> A free guide about a
                different service entirely.
              </li>
              <li>
                <strong>Start a custom project.</strong> A second, longer
                form at the bottom, with five fields.
              </li>
              <li>
                <strong>Go try my other products.</strong> Two buttons that
                sent people off the site altogether.
              </li>
            </ol>
            <p>
              Each of those is a reasonable thing to offer. Together they ask
              a stranger to make a decision I should have made for them.
            </p>

            <h2>Four ways it got confusing</h2>

            <h3>1. A button that pointed at the thing next to it</h3>
            <p>
              The top of the page had a short form on the right: name, email,
              who you sell to. On the left were three buttons. The first one,
              “Get 10 free leads,” did nothing except jump to the form
              sitting beside it. The other two competed with that form for
              attention. So the most valuable spot on the site had four
              things to press and only one of them mattered.
            </p>

            <h3>2. One offer, two names, two destinations</h3>
            <p>
              The same free sample was called “Get 10 free leads” in four
              places and “Get a sample for my market” in a fifth. Some of
              those buttons went to the form on the homepage. Others went to
              a different form on another page. A visitor has no way to know
              those are the same offer. I barely did.
            </p>

            <h3>3. The page changed its mind at the bottom</h3>
            <p>
              The top of the page sold prospect lists. The bottom said
              “Start a project” and asked for a message about custom
              software. Someone who read all the way down looking for leads
              ended up at a pitch for something else. The last thing on a
              page is where people who are nearly convinced end up, and I was
              handing them a new question.
            </p>

            <h3>4. Everything looked equally important</h3>
            <p>
              Links to my other products, the checklist, even “Back to top”
              were all styled as the same rounded button. When everything
              looks like the main action, nothing does.
            </p>

            <h2>What I changed</h2>
            <p>
              I picked the one ask and made every button serve it. The page
              went from 13 buttons to five, and all five now say “Get 10
              free leads” and go to the same form.
            </p>
            <ul>
              <li>
                <strong>The form is the only button at the top.</strong> The
                call booking and the “how it works” link are still there, as
                small text links underneath.
              </li>
              <li>
                <strong>One name, one destination.</strong> Same words
                everywhere, same form everywhere.
              </li>
              <li>
                <strong>The bottom repeats the top.</strong> It asks for the
                free leads again. Custom projects got one line and a link to
                the proposal page.
              </li>
              <li>
                <strong>The checklist left the homepage.</strong> It still
                lives in the footer for anyone looking for it.
              </li>
              <li>
                <strong>Everything else became a plain link.</strong> Still
                reachable, no longer competing.
              </li>
            </ul>
            <p>
              I didn’t delete any offer. I just stopped giving them all the
              same volume. One primary ask, one quieter backup for people who
              would rather talk first, and text links for the rest.
            </p>

            <h2>Then I looked at it on a phone</h2>
            <p>
              The desktop version looked fine, so I nearly stopped there.
              On a phone-sized screen two more problems showed up.
            </p>
            <p>
              The new text links were 19 pixels tall. The usual guideline for
              something you tap with a thumb is about 44. And the form, the
              whole point of the page, started most of the way down the first
              screen. With the cookie notice covering the bottom on a first
              visit, a new visitor saw the form’s heading and nothing else.
              No field to type in.
            </p>
            <p>
              The fixes were small: taller tap areas, less empty space above
              the headline, a more compact cookie notice. That nearly doubled
              how much of the form shows on a first visit. If most of your
              visitors arrive on a phone, the first screen there is your real
              homepage.
            </p>

            <h2>A 20-minute version for your own site</h2>
            <ol>
              <li>
                <strong>List everything clickable on your homepage.</strong>{" "}
                Top to bottom, including the header and the phone number.
              </li>
              <li>
                <strong>Group the list by what each one asks for.</strong>{" "}
                Call, quote, booking, newsletter, download, social. Count the
                groups, not the buttons.
              </li>
              <li>
                <strong>Pick the one that leads most directly to paid work.</strong>{" "}
                For a contractor that’s probably “request a quote.” For a
                restaurant it’s “book a table.” That one gets the button.
              </li>
              <li>
                <strong>Give it one name and one destination.</strong> If it
                says “free estimate” in one place and “get a quote” in
                another, choose.
              </li>
              <li>
                <strong>Turn the rest into plain links.</strong> Keep one
                backup for people who aren’t ready, and make it visibly
                quieter.
              </li>
              <li>
                <strong>Open it on your phone.</strong> Look only at the
                first screen. Can you see what to do, and can you hit it with
                your thumb?
              </li>
            </ol>

            <h2>What I don’t know yet</h2>
            <p>
              I made these changes this week, so I have no numbers to show
              you, and I’m not going to pretend a tidier page is the same as
              a page that converts better. What I can say is that the old
              page made every visitor work out what I wanted from them, and
              the new one tells them.
            </p>
            <p>
              I’m also not finished. My older blog posts still end with three
              separate sections of offers. This one ends with a single ask,
              and the rest are next on the list.
            </p>

            <blockquote>
              Count the asks, not the buttons. If there’s more than one,
              your visitor is doing a job that was yours.
            </blockquote>
          </div>
        </section>

        <section className="band" id="contact">
          <div className="wrap contact-inner">
            <div className="eyebrow">START WITH A SAMPLE</div>
            <h2>Get 10 free leads for your territory.</h2>
            <p className="lede">
              Tell us who you sell to and where. You’ll get ten ranked,
              researched businesses, each with a contact and a reason to
              call. Free, no commitment.
            </p>
            <div className="contact-actions">
              <Link className="btn btn-primary" href="/work/call-list#get-a-list">
                Get 10 free leads
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
