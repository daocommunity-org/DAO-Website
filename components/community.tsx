"use client";
import Image from "next/image";
import { CrewPhoto, crewPhoto } from "./crew-photo";
import type { GalleryItem } from "@/lib/gallery";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import * as React from "react";

const logo = "/images/rtdSA8siK0ZxzxBGq3phpl4opw.png";
const [mic, solidity, hackers, mentors, stage] = [
  "/images/IKRhVix8Bh4ndgGvkVsVzn4T6U0.jpg",
  "/images/NfAftUvjSsuWimQsMAJwxVfKc.jpg",
  "/images/Gnwahc1fhwWvHmQG0sPt2PNgQ.jpg",
  "/images/XYv0j8YlLPyxErU4woZdoFZPI.jpg",
  "/images/SPna7VE2FbOFKMwHj5bG8xk8M.jpg",
];
const email = "chennai.daocommunity@vit.ac.in",
  mail = "mailto:" + email,
  git = "https://github.com/daocommunity-org/",
  ig = "https://www.instagram.com/daocommunity_/";

const nav = [
  "About",
  "Teams",
  "Events",
  "Gallery",
  "Resources",
  "Board",
  "FAQ",
];

const introText = "A student-led blockchain and Web3 community at VIT Chennai.";
const registerURL = "https://unstop.com/o/d7bXJy5";

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      className="arrow"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d={down ? "M12 2v19M4 13l8 8 8-8" : "M5 19 19 5M5 5h14v14"} />
    </svg>
  );
}
const CTA = ({ href, label }: { href: string; label: string }) => (
  <Button asChild className="cta h-auto rounded-full">
    <a href={href}>
      {label}
      <Arrow />
    </a>
  </Button>
);

const activities = [
  [
    "Workshops",
    "Start with a wallet and follow along as a student mentor walks through a smart contract. You can try our NFT workshop code at your own pace.",
    solidity,
    "Solidity on the big screen",
  ],
  [
    "Hackathons",
    "At DeFy, programmers, designers and business students have 24 hours to build a working prototype and pitch it to a panel.",
    hackers,
    "A team at DeFy ’25",
  ],
  [
    "Community writing",
    "We write about what we’re learning, from how a transaction gets confirmed to what went wrong in a first deployment. Bring a draft to the team.",
    mentors,
    "Comparing notes at DeFy ’25",
  ],
];
function Underline() {
  return (
    <svg
      className="scrawl"
      viewBox="0 0 310 26"
      strokeWidth="5"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M4 19Q121 -3 303 8Q142 9 65 22" />
    </svg>
  );
}
function About() {
  const [idx, choose] = React.useState(0),
    [open, setOpen] = React.useState(true);
  return (
    <section className="about">
      <div className="lead rise">
        <div>
          <h2 style={{ font: "inherit", textTransform: "none" }}>
            <span className="pen hand">About us</span>
          </h2>
        </div>
        <p>
          At{" "}
          <span className="mark">
            VIT Chennai
            <Underline />
          </span>
          , we teach each other how blockchains work. You can join us for your
          first smart contract, then find teammates for DeFy, our annual
          hackathon.
        </p>
      </div>
      <div className="practice">
        <figure className="print">
          <img
            src={activities[idx][2]}
            key={idx}
            alt={activities[idx][3]}
            loading="lazy"
          />
          <figcaption className="pen">{activities[idx][3]}</figcaption>
        </figure>
        <div>
          <h2>What we do</h2>
          {activities.map(([label, body], i) => (
            <div className="entry" key={label}>
              <button
                aria-expanded={idx === i && open}
                onClick={() => {
                  choose(i);
                  setOpen(i !== idx || !open);
                }}
              >
                {label}
                <span>{idx === i && open ? "−" : "+"}</span>
              </button>
              <div
                className={"fold" + (idx === i && open ? " active" : "")}
                aria-hidden={idx !== i || !open}
              >
                <div>
                  <p className="bodycopy">{body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function EventTicket() {
  return (
    <section className="upcoming">
      <h2>Upcoming events</h2>
      <div className="ticket">
        <div className="info">
          <div className="date">9–10 Jan 2027　/　VIT Chennai</div>
          <h3>DeFy ’27</h3>
          <p className="bodycopy">
            A 24-hour Web3 hackathon. Bring a team of 4–6 to build a prototype
            and pitch your business idea. Entry is free.
          </p>
          <div className="actions">
            <CTA href={registerURL} label="Register on Unstop" />
            <a className="link" href="https://defy.daocommunity.in/">
              Event details <Arrow />
            </a>
          </div>
        </div>
        <div className="strip">
          <img
            alt="Opening remarks on the DeFy stage"
            src={stage}
            loading="lazy"
          />
        </div>
        <div className="stub" aria-hidden="true">
          <span>VITC</span>
          <svg viewBox="0 0 70 200" preserveAspectRatio="none">
            {Array.from({ length: 68 }, (_, i) => (
              <rect
                key={i}
                x="0"
                width="70"
                y={i * 2.94}
                height={[2, 1.4, 2.3, 0.7, 1, 0.7, 2.1][(i * i + 3 * i) % 7]}
                fill="currentColor"
              />
            ))}
          </svg>
          <span>JAN 27</span>
        </div>
      </div>
    </section>
  );
}
const defy = (key: string) => "/images/defy26-" + key + ".jpg";
const originals = [
  "/images/2SfV4puxx2tNF0ypEIwcUBxdiQ.png",
  "/images/TeLAYi2COMxxF7SG7NaiYnRh2Io.png",
  "/images/fanF39cKHyPwn3BOoUh7YRvhzw.png",
  "/images/wHhUSOK5F34tatlULP02n6zB588.png",
  "/images/5s7eXPEDj7K4yit5w5D429qVeA.png",
  "/images/TJ3qh3irc8BDCZGa2iiYBjl7Q.png",
  "/images/RD1jvOtAy9bh1Hs1C0rleEuAbU.png",
  "/images/FxhA73pBT2o7hT0H2rFx2gJO2og.png",
];
const previousEdition: GalleryItem[] = [
  { src: hackers, caption: "A break between builds" },
  { src: mic, caption: "Presenting to the room" },
  { src: mentors, caption: "Conversations on the floor" },
  { src: stage, caption: "Opening night" },
  { src: originals[6], caption: "Participants at MG Auditorium" },
];

type EventAlbum = {
  title: string;
  date: string;
  items: GalleryItem[];
  note?: string;
};

function reportPhoto(file: string, caption: string): GalleryItem {
  return { src: "/gallery/events/" + file + ".jpg", caption };
}

function eventAlbums(
  gallery: GalleryItem[],
  neural: GalleryItem[],
): EventAlbum[] {
  const events: EventAlbum[] = [
    {
      title: "NeuralDAO 2.0",
      date: "Oct 2026",
      items: neural,
    },
    {
      title: "CodeMafia 2026",
      date: "Sep 2026",
      items: [
        reportPhoto("codemafia26-winners", "The winning team"),
        reportPhoto("codemafia26", "Teams solving capture the flag challenges"),
        reportPhoto("codemafia26-poster", "CodeMafia 2026 poster"),
      ],
    },
    {
      title: "BluePrint",
      date: "Jul 2026",
      items: [
        reportPhoto("blueprint", "The organising team"),
        reportPhoto("blueprint-session", "The speaker session"),
        reportPhoto("blueprint-poster", "BluePrint poster"),
      ],
    },
    {
      title: "Vibrance Events",
      date: "Feb 2026",
      items: [],
      note: "50 students competed in an AI prompting challenge at Netaji Auditorium.",
    },
    {
      title: "The Great Prompt Off",
      date: "Feb 2026",
      items: [reportPhoto("prompt-off", "Opening presentation")],
    },
    {
      title: "Valorant Premier Tour",
      date: "Feb 2026",
      items: [reportPhoto("premier-tour", "Players at the tournament")],
    },
    { title: "DeFy ’26", date: "Jan 2026", items: gallery },
    {
      title: "The Project X",
      date: "Nov 2025",
      items: [reportPhoto("project-x", "Participants at The Project X")],
    },
    {
      title: "CodeMafia 2025",
      date: "Oct 2025",
      items: [reportPhoto("codemafia25", "Participants at CodeMafia")],
    },
    {
      title: "Blocktalk",
      date: "Oct 2025",
      items: [
        reportPhoto("blocktalk-workshop", "The hands-on session"),
        reportPhoto("blocktalk-speaker", "The speaker at Blocktalk"),
        reportPhoto("blocktalk-session", "A presentation at Blocktalk"),
      ],
    },
    {
      title: "NeuralDAO",
      date: "Sep 2025",
      items: [reportPhoto("neuraldao", "Organisers and participants")],
    },
  ];
  return events.concat(
    records
      .map(([title, date], i) => ({
        title,
        date,
        items:
          i === 6
            ? previousEdition
            : [{ src: originals[i], caption: title + " · " + date }],
      }))
      .reverse(),
  );
}

function Photos({
  gallery,
  neuralMedia,
}: {
  gallery: GalleryItem[];
  neuralMedia: GalleryItem[];
}) {
  const neural = [
    ...neuralMedia.slice(0, 8),
    {
      ...reportPhoto("neuraldao2", "Opening session at Netaji Auditorium"),
      portrait: true,
    },
    {
      ...reportPhoto("neuraldao2-poster", "NeuralDAO 2.0 poster"),
      portrait: true,
    },
    ...neuralMedia.slice(8),
  ];
  const [view, select] = React.useState(0);
  const [active, pick] = React.useState<number | null>(null);
  const box = React.useRef<HTMLDialogElement>(null);
  const touch = React.useRef<React.Touch | null>(null);
  const editions = [
    { title: "DeFy ’26", items: gallery },
    { title: "DeFy ’25", items: previousEdition },
    { title: "NeuralDAO 2.0", items: neural },
  ];
  const tabs = [...editions.map((album) => album.title), "All events"];
  const allEvents = view === editions.length;
  const [eventIndex, setEventIndex] = React.useState(0);
  const events = eventAlbums(gallery, neural);
  const label = tabs[view];
  const album = allEvents ? events[eventIndex] : editions[view];
  const items = album.items;
  const current = active === null ? null : items[active];

  function move(by: number) {
    pick((i) => (i === null ? null : (i + items.length + by) % items.length));
  }

  return (
    <section
      className="archive"
      aria-label="Community gallery"
      data-album={label}
    >
      <header>
        <h2>
          {allEvents ? "Event" : label} <span>Gallery</span>
        </h2>
        <div className="switch" role="group" aria-label="Choose a gallery">
          {tabs.map((edition, i) => (
            <button
              key={edition}
              aria-pressed={i === view}
              onClick={() => select(i)}
            >
              {edition}
            </button>
          ))}
        </div>
      </header>
      {allEvents ? (
        <div className="eventAlbums">
          {events.map(({ title, date, items, note }, index) => {
            const cover = items[0];
            return (
              <article key={title}>
                {cover ? (
                  <button
                    aria-label={"Open " + title + " gallery"}
                    onClick={() => {
                      setEventIndex(index);
                      pick(0);
                      box.current?.showModal();
                    }}
                  >
                    <Image
                      src={cover.src}
                      alt={cover.caption}
                      fill
                      sizes="(max-width:700px) 46vw, 23vw"
                    />
                    {items.length > 1 && <span>{items.length} items</span>}
                  </button>
                ) : (
                  <p>{note}</p>
                )}
                <h3>{title}</h3>
                <time>{date}</time>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="photoGrid" key={label}>
          {items.map(({ src, poster, caption, portrait }, i) => (
            <button
              key={src}
              className={portrait ? "verticalShot" : undefined}
              aria-label={
                (poster ? "Play video — " : "Enlarge photo — ") + caption
              }
              onClick={() => {
                pick(i);
                box.current?.showModal();
              }}
            >
              <Image
                src={poster ?? src}
                alt={caption}
                fill
                sizes={
                  i === 0 || i === 16
                    ? "(max-width:700px) 92vw, 46vw"
                    : "(max-width:700px) 46vw, 24vw"
                }
              />
              {poster && (
                <span aria-hidden="true">
                  <Play size={16} fill="currentColor" />
                </span>
              )}
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={box}
        aria-label={album.title + " gallery"}
        onClose={() => pick(null)}
        onClick={(e) => {
          if (e.target === box.current) box.current.close();
        }}
        onKeyDown={(e) => {
          if (e.target instanceof HTMLVideoElement) return;
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onTouchStart={(e) => {
          touch.current = e.touches.length === 1 ? e.touches[0] : null;
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.clientX;
          const dy = e.changedTouches[0].clientY - touch.current.clientY;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <div className="row flex items-center justify-between">
          <strong>
            {album.title}{" "}
            {items.length > 1 && (
              <>
                · {(active ?? 0) + 1} / {items.length}
              </>
            )}
          </strong>
          <button className="close" onClick={() => box.current?.close()}>
            Close ×
          </button>
        </div>
        {current &&
          (current.poster ? (
            <video
              key={current.src}
              controls
              autoPlay
              playsInline
              src={current.src}
              poster={current.poster}
              aria-label={current.caption}
            />
          ) : (
            <img key={current.src} src={current.src} alt={current.caption} />
          ))}
        <div className="row flex items-center justify-between gap-4">
          <span aria-live="polite">{current?.caption}</span>
          {items.length > 1 && (
            <div className="barrow">
              {[-1, 1].map((by) => (
                <button
                  key={by}
                  className="round"
                  aria-label={by === 1 ? "Next item" : "Previous item"}
                  onClick={() => move(by)}
                >
                  <Arrow down />
                </button>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}

function Impact() {
  return (
    <section className="impact">
      <img src={crewPhoto} alt="" loading="lazy" />
      <strong>1,500+</strong>
      <div>
        <h2>Community impact</h2>
        <p>team submissions at DeFy ’26, the third edition of our hackathon.</p>
      </div>
    </section>
  );
}

const partners = [
  ["PurpleRain", "current/purplerain.png", "https://purplerain.tech/"],
  ["BharatLiquid", "current/bharatliquid.svg", "https://bharatliquid.xyz/"],
  ["Unity", "current/unity.svg", "https://unity.com/"],
  ["ElevenLabs", "current/elevenlabs.svg", "https://elevenlabs.io/"],
  ["Crouton Digital", "current/crouton.png", "https://crouton.digital/"],
  ["Adaption", "current/adaption.svg", "https://adaptionlabs.ai/"],
  ["CodeCrafters", "current/codecrafters.svg", "https://codecrafters.io/"],
];
function Partners() {
  return (
    <section className="partners">
      <h2>DeFy ’27 company partners</h2>
      <div className="logos">
        {partners.map(([name, src, url]) => (
          <a key={name} href={url}>
            <img loading="lazy" src={"/logos/" + src} alt={name} />
          </a>
        ))}
      </div>
    </section>
  );
}
function Contact() {
  return (
    <footer>
      <div className="closeup">
        <h2>Join the DAO</h2>
        <div>
          <p className="bodycopy">
            Studying at VIT Chennai? Tell us what you’d like to work on and ask
            about the next recruitment round.
          </p>
          <CTA
            href={mail + "?subject=Joining%20The%20DAO%20Community"}
            label="Email the team"
          />
        </div>
      </div>
      <nav className="bottomLinks" aria-label="More from the club">
        {[
          ["Events", "events"],
          ["Club archive", "archive"],
          ["Gallery", "gallery"],
          ["Start here", "resources"],
          ["Our board", "board"],
          ["Partners", "partners"],
          ["FAQ", "faq"],
        ].map(([label, id]) => (
          <a className="link" key={id} href={"#" + id}>
            {label}
          </a>
        ))}
      </nav>
      <div className="socials">
        {[
          [email, mail],
          ["Instagram", ig],
          ["LinkedIn", "https://www.linkedin.com/company/daovitcc/"],
          ["GitHub", git],
          ["X", "https://x.com/daocommunity_"],
        ].map(([title, url]) => (
          <a key={title} href={url} className="link">
            {title}
          </a>
        ))}
      </div>
      <div className="row flex items-center justify-between gap-6 meta">
        <span>© The DAO Community · VIT Chennai</span>
        <a className="link" href="#home">
          Back to top <Arrow down />
        </a>
      </div>
    </footer>
  );
}

type Officer = {
  name: string;
  role: string;
  group: string;
  bio: string;
  note?: string;
  photo?: { src: string; alt?: string } | string;
  link?: string;
};
const defaults: Officer[] = [
  [
    "Ananya Rao",
    "President",
    "Leadership",
    "Sets the club calendar and brings the teams together for DeFy. Talk to Ananya about a new campus collaboration.",
    "Which ideas should make it onto next semester’s calendar?",
  ],
  [
    "Arjun Nair",
    "Vice President",
    "Leadership",
    "Pairs new members with project teams and checks in with the leads each week. Arjun can help you find a first project.",
    "How do I find a teammate outside my department?",
  ],
  [
    "Diya Menon",
    "General Secretary",
    "Leadership",
    "Keeps meeting notes, room bookings and sign-ups in order. Diya knows the route from a rough proposal to a booked venue.",
    "What does it take to host a workshop on campus?",
  ],
  [
    "Kavin Raj",
    "Treasurer",
    "Leadership",
    "Plans event budgets and keeps track of purchases. Kavin works with every team on what they need for an event.",
    "How do we budget for a hackathon?",
  ],
  [
    "Ishaan Shah",
    "Technical Lead",
    "Tech",
    "Maintains club projects and runs code reviews. Ishaan can help you set up a development environment or pick a first issue.",
    "Can we pair on my first pull request?",
  ],
  [
    "Meera Krishnan",
    "Research Lead",
    "Tech",
    "Turns dense protocol papers into reading sessions and small experiments. Meera collects questions for the next study group.",
    "What should I read before trying Solidity?",
  ],
  [
    "Tanvi Iyer",
    "Design Lead",
    "Creative",
    "Designs the visual identity for club events and works with developers on interfaces. Bring a rough sketch to Tanvi’s next critique.",
    "Could we test a new wallet interface with students?",
  ],
  [
    "Ayaan Mathew",
    "Social Media Lead",
    "Creative",
    "Plans announcements, short videos and event recaps. Ayaan coordinates the team behind the camera on hackathon night.",
    "Can I help shoot the next event?",
  ],
  [
    "Nila Suresh",
    "Editorial Lead",
    "Creative",
    "Pairs writers with technical reviewers and edits the club blog. Nila can help turn your first project into a tutorial.",
    "How do I pitch a story for the blog?",
  ],
  [
    "Rohan Das",
    "Events Lead",
    "Operations",
    "Runs the schedule from check-in to final pitches. Rohan matches volunteers to stage, registration and participant support roles.",
    "Where can I volunteer at DeFy?",
  ],
  [
    "Sana Ali",
    "Partnerships Lead",
    "Operations",
    "Works with other student clubs, speakers and sponsors to plan joint sessions. Sana is the first stop for partnership ideas.",
    "Could our clubs run a build night together?",
  ],
  [
    "Aditya Sen",
    "Community Lead",
    "Operations",
    "Welcomes new members and organises introductions across batches. Aditya gathers feedback after each workshop.",
    "Is there a beginner group I can join?",
  ],
].map(([name, role, group, bio, note]) => ({ name, role, group, bio, note }));

const colourWays = [
  "#b9d1ff",
  "#ffb897",
  "#ffe277",
  "#a5dacc",
  "#cec4fa",
  "#ffc3d6",
];
function Drawing({ n }: { n: number }) {
  const black = "#16191f",
    cream = "#fffaf0",
    blue = "#1e4bef";
  const hair = n % 12,
    long = [0, 2, 5, 6, 8, 10].includes(hair),
    spec = [0, 3, 5, 7, 11].includes(hair),
    cap = [4, 9].includes(hair);
  const skin = [
    "#f5bd8f",
    "#bf7650",
    "#df9468",
    "#f8ca9a",
    "#e6a36c",
    "#9f5e44",
  ][n % 6];
  const shirt = [
    blue,
    cream,
    black,
    blue,
    cream,
    "#ff793e",
    blue,
    black,
    cream,
    blue,
    black,
    "#fbd149",
  ][hair];
  const top = [
    "M76 90Q50 18 121 15Q178 8 166 93L155 76Q133 69 115 40Q108 61 77 67Z",
    "M76 94L62 63Q47 48 66 39Q62 18 81 24Q87 6 105 16Q120 1 134 13Q159 7 162 28Q184 32 170 53L164 90L154 74L148 48Q136 60 121 51Q106 64 97 54L83 59Z",
    "M72 88Q59 12 120 17Q174 15 166 88L157 85L150 59L128 60L121 45L120 60L83 60L79 90Z",
    "M72 92L66 47L77 23Q117 1 158 27L168 54L162 88L153 77L150 52Q109 56 85 43L81 78Z",
    "M72 91Q51 28 119 24Q180 21 167 91L155 79L147 58L130 62L87 52L81 83Z",
    "M73 95C54 35 83 10 123 16Q177 17 167 89L160 90Q155 68 144 55Q118 67 91 45L78 87Z",
    "M75 87Q55 25 101 22Q115 12 128 18Q172 16 168 88L157 80L150 54Q123 53 120 37Q119 53 87 56L81 85Z",
    "M74 91L69 66L57 47L75 49L65 26L93 34L98 9L113 23L135 6L138 22L159 17L155 29L178 29L165 50L173 58L162 94L155 82L150 49L130 53L125 46L102 55L87 52L80 85Z",
    "M75 93Q59 13 125 15Q180 23 162 99L151 84L145 41Q111 65 84 66L80 85Z",
    "M73 91Q58 23 120 17Q172 26 165 96L155 85L145 42L80 55Z",
    "M76 95Q53 26 110 19L144 17Q176 38 164 99L153 75Q130 64 103 34Q106 53 82 65Z",
    "M73 88L63 43L69 44Q64 21 90 25Q114 1 153 20Q188 34 162 90L153 74L148 45Q133 59 85 58L80 86Z",
  ];
  return (
    <svg
      viewBox="0 0 240 188"
      aria-hidden="true"
      fill="none"
      stroke={black}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g
        transform={
          "rotate(" +
          [-4, 5, -3, 3, -6, 4, 3, -2, -5, 4, 2, -3][hair] +
          " 120 94)"
        }
      >
        {long && (
          <path
            fill={black}
            d={
              hair === 5
                ? "M74 89Q61 34 102 26L156 47L159 124L75 130Z"
                : hair === 2
                  ? "M65 70Q65 19 118 23Q169 16 173 70L177 126Q128 147 61 124Z"
                  : "M69 80Q64 27 119 20Q174 18 171 90Q170 114 192 154L52 165Q67 122 69 80Z"
            }
          />
        )}
        {hair === 5 && <circle cx="94" cy="23" r="21" fill={black} />}
        {hair === 10 &&
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <circle
              key={i}
              cx={119 + 53 * Math.cos(i * 0.65)}
              cy={85 + 51 * Math.sin(i * 0.65)}
              r="24"
              fill={black}
            />
          ))}
        <path
          fill={skin}
          d="M102 104L101 137L73 151L120 177L168 145L138 135L137 104Z"
        />
        <path fill={black} d="M102 110L137 107L138 128Q125 139 102 140Z" />
        <path
          fill={skin}
          d="M78 81Q56 67 63 93Q69 107 82 101Q95 125 120 125Q146 126 158 100Q180 103 176 82Q173 74 161 80L159 60Q152 21 119 25Q75 25 78 81Z"
        />
        <path fill={black} d={top[hair]} />
        {cap && (
          <g>
            <path
              fill={hair === 4 ? blue : "#f55238"}
              d="M65 50Q65 9 115 7Q162 4 167 48Q138 40 65 50Z"
            />
            <path
              fill={hair === 4 ? cream : black}
              d="M67 49Q144 31 188 56Q123 49 67 55Z"
            />
            <path d="M108 10Q121 12 119 43" />
          </g>
        )}
        {hair === 8 && (
          <path d="M70 53Q118 -8 165 45" stroke="#ff633e" strokeWidth="7" />
        )}
        <path d="M91 69Q100 65 107 68M131 68Q139 65 147 69" strokeWidth="3.5" />
        {spec && (
          <g strokeWidth="3.3">
            <path d="M78 78L85 80M113 81Q120 77 127 81M154 80L162 77" />
            {[99, 141].map((cx) =>
              hair % 2 ? (
                <rect
                  key={cx}
                  x={cx - 14}
                  y="73"
                  rx="6"
                  width="28"
                  height="19"
                />
              ) : (
                <circle key={cx} cx={cx} cy="82" r="13" />
              ),
            )}
          </g>
        )}
        {[100, 140].map((x) => (
          <ellipse
            key={x}
            cx={x}
            cy="81"
            rx="2.3"
            ry="3.8"
            fill={black}
            stroke="none"
          />
        ))}
        <path strokeWidth="2.4" d="M119 83L115 94L122 95" />
        {[1, 9, 11].includes(hair) && (
          <path
            fill={black}
            d="M84 103Q118 137 155 101Q146 130 119 129Q94 126 84 103Z"
          />
        )}
        <path
          fill={hair % 3 === 1 ? cream : "none"}
          d={
            hair % 3 === 1
              ? "M106 102Q118 105 134 101Q120 121 106 102Z"
              : hair % 3 === 0
                ? "M108 104Q119 114 131 103"
                : "M112 106Q124 107 129 102"
          }
        />
        {long &&
          [71, 169].map((x) => (
            <circle
              key={x}
              cx={x}
              cy="104"
              r="5"
              fill="#ffe071"
              strokeWidth="2.4"
            />
          ))}
        {hair === 7 && (
          <path
            d="M72 81C52 -8 189 -15 166 87M68 81L70 104M169 80L169 103"
            strokeWidth="9"
            stroke={blue}
          />
        )}
        <path
          d="M23 207Q36 149 95 135Q117 159 144 135Q208 146 220 207Z"
          fill={shirt}
        />
        {n % 3 === 0 ? (
          <path
            d="M97 132L117 146L95 162L80 140ZM140 132L119 146L142 164L158 140Z"
            fill={cream}
          />
        ) : n % 3 === 1 ? (
          <g>
            <path
              fill={shirt}
              d="M70 143Q70 119 100 132L120 153L141 131Q178 119 169 147L120 166Z"
            />
            <path
              d="M105 161L104 189M134 162L135 180"
              stroke={shirt === black ? cream : black}
            />
          </g>
        ) : (
          <path
            d="M90 141Q118 174 151 139"
            stroke={shirt === black ? cream : black}
            strokeWidth="5"
          />
        )}
        {n % 3 !== 1 && (
          <path
            stroke={shirt === black || shirt === blue ? cream : blue}
            d="M156 177l5-17m-11 6l17 5m-17 2l16-10m-13-1l10 14"
            strokeWidth="3"
          />
        )}
      </g>
    </svg>
  );
}
function Portrait({ person, i }: { person: Officer; i: number }) {
  const src =
    typeof person.photo === "string" ? person.photo : person.photo?.src;
  return (
    <div className="portrait" style={{ background: colourWays[i % 6] }}>
      {src ? (
        <img src={src} alt={person.name} loading="lazy" />
      ) : (
        <Drawing n={i} />
      )}
    </div>
  );
}
function BoardPasses({
  people = defaults,
  sample = true,
  term = "2026–27",
}: {
  people?: Officer[];
  sample?: boolean;
  term?: string;
}) {
  const [tab, filter] = React.useState("All"),
    [idx, select] = React.useState(0);
  const modal = React.useRef<HTMLDialogElement>(null);
  const rows = people.filter((p) => p?.name && p?.role),
    groups = [
      "All",
      ...Array.from(new Set(rows.map((p) => p.group).filter(Boolean))),
    ],
    active = groups.includes(tab) ? tab : "All",
    member = rows[idx] || rows[0];
  return (
    <section className="passes">
      <div className="row flex items-center justify-between gap-6">
        <h2>Our board</h2>
        <p className="draft">
          {sample
            ? "Sample roster for " + term + ". "
            : "Committee · " + term + ". "}
          Open a pass to meet the person behind the role.
        </p>
      </div>
      <div className="filter" role="group" aria-label="Filter board by team">
        {groups.map((g) => (
          <button key={g} aria-pressed={active === g} onClick={() => filter(g)}>
            {g}
          </button>
        ))}
      </div>
      <div className="idGrid" key={active}>
        {rows.map((p, i) =>
          active === "All" || p.group === active ? (
            <button
              type="button"
              className="pass"
              key={i}
              onClick={() => {
                select(i);
                modal.current?.showModal();
              }}
              aria-label={p.name + ", " + p.role}
            >
              <span className="passHead">
                <span>DAO / VITC</span>
                <span className="slot" />
                <span>{term}</span>
              </span>
              <Portrait person={p} i={i} />
              <span className="passText">
                <span>
                  <strong>{p.name}</strong>
                  <small>{p.role}</small>
                </span>
                <span className="plus" aria-hidden="true">
                  +
                </span>
              </span>
            </button>
          ) : null,
        )}
      </div>
      {!rows.length && <p>The new board will be announced here.</p>}
      <dialog
        ref={modal}
        className="pop"
        aria-label="Board profile"
        onClick={(e) => {
          if (e.target === modal.current) modal.current?.close();
        }}
      >
        <button
          className="x"
          aria-label="Close profile"
          onClick={() => modal.current?.close()}
        >
          ×
        </button>
        {member && (
          <div className="person">
            <Portrait person={member} i={idx} />
            <div className="bio">
              {sample && <p className="test">Sample profile · {term}</p>}
              <h3>{member.name}</h3>
              <b>{member.role}</b>
              <p>{member.bio}</p>
              {member.note && (
                <>
                  <span className="pen hint">Ask me</span>
                  <p>{member.note}</p>
                </>
              )}
              <a
                className="link"
                href={
                  member.link ||
                  mail +
                    "?subject=" +
                    encodeURIComponent("For the " + member.role)
                }
              >
                {member.link ? "View profile" : "Email the team"} <Arrow />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
const records = [
  [
    "Solidity 101",
    "Jul 2024",
    "Workshop",
    "Students wrote a smart contract together in a live session. The group covered Solidity syntax and took questions as they went.",
    "#b9d1ff",
    "#183abc",
  ],
  [
    "Entropy",
    "Aug 2024",
    "VOYAGE ’24",
    "Teams spent 24 hours prototyping solutions to environmental problems with IEEE, Team Movis, C.S.E.D. and FYI.",
    "#f76d38",
    "#201614",
  ],
  [
    "Onchained",
    "Sep 2024",
    "Digital art",
    "Jheyanth CS walked artists and developers through minting an NFT on a test network, from choosing an artwork to creating the token.",
    "#193ef0",
    "#edffab",
  ],
  [
    "Work in Web3",
    "Oct 2024",
    "Career Q&A",
    "Students asked people working in Web3 about internships, remote teams and getting a first job in the industry.",
    "#ffd5e3",
    "#81295d",
  ],
  [
    "Supermove",
    "Nov 2024",
    "Aptos workshop",
    "In a workshop with Spheron, students used the Move language to explore how decentralised apps work on Aptos.",
    "#16181a",
    "#f8f5ed",
  ],
  [
    "I ♥ Hackathon",
    "Dec 2024",
    "Chennai edition",
    "Hack Club and The DAO Community brought teams to Kasturba Hall for a two-day build with a prize pool of over ₹80,000.",
    "#ffcebd",
    "#c12a11",
  ],
  [
    "DeFy ’25",
    "Jan 2025",
    "Hackathon",
    "With the Business Innovations Club, students explored what it would take to turn a working Web3 project into a business at MG Auditorium.",
    "#ffdd48",
    "#121317",
  ],
  [
    "Valorant Clash",
    "Feb 2025",
    "Esports",
    "After online qualifiers with 60 teams, 16 reached the campus finals. The DAO Community and Hack Club hosted the last matches at MG Auditorium.",
    "#b7e3cf",
    "#18463c",
  ],
];
function PressMark({ n }: { n: number }) {
  const turns = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg viewBox="0 0 300 205" aria-hidden="true" fill="currentColor">
      {n === 0 ? (
        <g>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              transform={"translate(" + (i * 68 - 5) + " 0)"}
              d="M119 13L65 102L120 102L68 192L167 86H112L156 13Z"
            />
          ))}
        </g>
      ) : n === 1 ? (
        <g>
          {turns.map((i) => (
            <ellipse
              key={i}
              transform={"rotate(" + i * 12.86 + " 150 103)"}
              cx="150"
              cy="103"
              rx="96"
              ry="32"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
            />
          ))}
        </g>
      ) : n === 2 ? (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="22"
          transform="rotate(-29 150 102)"
        >
          <rect x="20" y="59" width="140" height="86" rx="43" />
          <rect x="140" y="59" width="140" height="86" rx="43" />
        </g>
      ) : n === 3 ? (
        <g transform="translate(40 10)">
          <path d="M0 0H220V144H105L40 187V144H0Z" />
          <path
            fill="var(--sheet)"
            d="M35 40H185V54H35ZM35 70H145V84H35ZM35 100H164V114H35Z"
          />
        </g>
      ) : n === 4 ? (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              transform={"translate(0 " + i * 30 + ")"}
              d="M7 21Q45 -12 96 10T196 11T293 18V39Q242 13 194 33T94 31T7 40Z"
            />
          ))}
        </g>
      ) : n === 5 ? (
        <path d="M150 195L43 96C-8 23 89 -30 150 44C214 -30 307 25 257 96Z" />
      ) : n === 6 ? (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              transform={"translate(" + i * 42 + " 0)"}
              d="M19 186L78 14H113L54 186Z"
            />
          ))}
        </g>
      ) : (
        <path d="M25 17L155 184H96L25 92ZM274 17L169 144H221L274 89Z" />
      )}
    </svg>
  );
}
function Poster({ n }: { n: number }) {
  let [title, date, kind, , bg, fg] = records[n];
  return (
    <div
      className="posterPrint"
      style={{ "--sheet": bg, color: fg } as React.CSSProperties}
    >
      <div>
        <span>THE DAO COMMUNITY</span>
        <span>VITC</span>
      </div>
      <PressMark n={n} />
      <strong
        style={{
          fontSize:
            title.length >= 12
              ? "13.3cqw"
              : title.length >= 9
                ? "18cqw"
                : "22cqw",
        }}
      >
        {title}
      </strong>
      <div>
        <span>{kind}</span>
        <span>{date}</span>
      </div>
    </div>
  );
}
function Prints() {
  const swipe = React.useRef(0),
    suppress = React.useRef(false);
  const [n, pick] = React.useState(2),
    box = React.useRef<HTMLDialogElement>(null);
  const [name, date, kind, story] = records[n],
    step = (v: number) =>
      pick((i) => (i + v + records.length) % records.length);
  return (
    <section
      className="press"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div className="desk">
        <div className="deck" key={n}>
          {[2, 1, 0].map((v) => (
            <div key={v} className="page">
              <Poster n={(n + v) % 8} />
            </div>
          ))}
        </div>
        <button
          className="turnPage"
          aria-label="Turn to next print"
          onClick={(e) => {
            if (!e.detail || !suppress.current) step(1);
            suppress.current = false;
          }}
          onPointerDown={(e) => {
            suppress.current = false;
            swipe.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={(e) => {
            let d = e.clientX - swipe.current;
            if (Math.abs(d) > 38) {
              suppress.current = true;
              step(d < 0 ? 1 : -1);
            }
          }}
        />
      </div>
      <div className="printStory">
        <h2>Club archive</h2>
        <div className="recap" aria-live="polite">
          <p>
            {date}　/　{kind}
          </p>
          <h3>{name}</h3>
          <p className="bodycopy">{story}</p>
          <button className="link" onClick={() => box.current?.showModal()}>
            View event photo <Arrow />
          </button>
        </div>
        <div className="row flex items-center justify-between gap-6">
          <div className="barrow">
            <button
              className="round"
              aria-label="Previous event"
              onClick={() => step(-1)}
            >
              <Arrow down />
            </button>
            <button
              className="round"
              aria-label="Next event"
              onClick={() => step(1)}
            >
              <Arrow down />
            </button>
          </div>
          <div className="indexMarks">
            {records.map((r, i) => (
              <button
                key={i}
                aria-label={r[0]}
                aria-pressed={n === i}
                onClick={() => pick(i)}
                style={{ "--chip": r[4] } as React.CSSProperties}
              />
            ))}
          </div>
        </div>
      </div>
      <dialog
        className="historic"
        ref={box}
        aria-label="Archive photograph"
        onClick={(e) => {
          if (e.target === box.current) box.current?.close();
        }}
      >
        <div className="row flex items-center justify-between gap-6">
          <strong>
            {name} · {date}
          </strong>
          <button className="close" onClick={() => box.current?.close()}>
            Close ×
          </button>
        </div>
        <img
          src={originals[n]}
          alt={name + " event record from The DAO Community"}
          loading="lazy"
        />
        <div className="row flex items-center justify-between gap-6">
          <button onClick={() => step(-1)}>← Previous</button>
          <button onClick={() => step(1)}>Next →</button>
        </div>
      </dialog>
    </section>
  );
}

const tracks = [
  [
    "Technology",
    "Developer",
    "Build the tools behind DeFy and help new members get their first smart contract running.",
    "Run the NFT workshop app locally and write down the first step that trips you up.",
    "#1c45e9",
  ],
  [
    "Design",
    "Designer",
    "Give the next campus event a visual identity. Work on posters, stickers and interfaces with the web team.",
    "Take one of the club’s archived events and sketch a ticket for it.",
    "#cc401b",
  ],
  [
    "Editorial",
    "Writer",
    "Interview teams, edit member stories and explain a technical idea in words a first-year student can follow.",
    "Explain a wallet to a friend in 100 words. Ask which sentence they’d cut.",
    "#126147",
  ],
  [
    "Media",
    "Storyteller",
    "Plan a shoot, record a quick interview and turn a day on campus into a story for our social channels.",
    "Storyboard a 20-second recap of a workshop using just three shots.",
    "#663dba",
  ],
  [
    "Events",
    "Organiser",
    "Help speakers, run check-in and make sure teams have what they need from the first briefing to the final pitch.",
    "Draft a schedule for a 90-minute build session, including a break and two demos.",
    "#192333",
  ],
  [
    "Partnerships",
    "Connector",
    "Find other student groups working on similar problems and pitch sessions we could run together.",
    "Pick a club at VIT Chennai and write a short invitation to co-host an event.",
    "#b12f5a",
  ],
];
function Teams() {
  const [chosen, set] = React.useState(0),
    [alias, type] = React.useState(""),
    [error, fail] = React.useState(false);
  const [team, role, body, task, ink] = tracks[chosen];
  const name = alias.trim() || role;
  function save() {
    const c = document.createElement("canvas");
    c.width = 1440;
    c.height = 880;
    const g = c.getContext("2d");
    if (!g) return;
    g.fillStyle = ink;
    g.beginPath();
    g.roundRect(0, 0, 1440, 880, 64);
    g.fill();
    g.fillStyle = "white";
    g.textAlign = "center";
    g.font = "900 100px DAOtext, Arial";
    g.fillText("HELLO", 720, 122);
    g.font = "500 49px DAOtext, Arial";
    g.fillText("my name is", 720, 184);
    g.fillRect(0, 225, 1440, 485);
    g.fillStyle = "#16171a";
    g.font = "700 230px DAOpen, cursive";
    g.save();
    g.translate(720, 530);
    g.rotate(-0.055);
    g.fillText(name, 0, 0, 1290);
    g.restore();
    g.fillStyle = "white";
    g.font = "700 54px DAOtext, Arial";
    g.textAlign = "left";
    g.fillText(team, 60, 817);
    g.textAlign = "right";
    g.fillText("The DAO Community", 1380, 817);
    c.toBlob((blob) => {
      if (!blob) {
        fail(true);
        return;
      }
      const url = URL.createObjectURL(blob),
        a = document.createElement("a");
      a.href = url;
      a.download = "DAO-" + team + "-sticker.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    });
  }
  return (
    <section className="teams pad">
      <h2>Find your team</h2>
      <div className="filter" role="group" aria-label="Explore teams">
        {tracks.map(([label], i) => (
          <button
            key={label}
            aria-pressed={chosen === i}
            onClick={() => set(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="try">
        <div className="role" aria-live="polite" key={team}>
          <h3>
            {
              [
                "Build a club tool",
                "Design the next event",
                "Write for the blog",
                "Cover a hackathon",
                "Run a workshop",
                "Bring clubs together",
              ][chosen]
            }
          </h3>
          <p className="bodycopy">{body}</p>
          <b className="pen">Try this first</b>
          <p className="bodycopy">{task}</p>
          <CTA
            href={
              mail +
              "?subject=" +
              encodeURIComponent("Joining the " + team + " team")
            }
            label={"Ask about " + team.toLowerCase()}
          />
        </div>
        <div className="maker">
          <div className="sticker" style={{ background: ink }}>
            <strong>HELLO</strong>
            <span>my name is</span>
            <div>
              <b
                style={{
                  fontSize:
                    Math.min(16, 122 / Math.max(1, Array.from(name).length)) +
                    "cqw",
                }}
              >
                {name}
              </b>
            </div>
            <small>
              <span>{team}</span>The DAO Community
            </small>
          </div>
          <div className="makeLine">
            <input
              type="text"
              value={alias}
              autoComplete="off"
              maxLength={20}
              aria-label="Name for your sticker"
              placeholder="Your name"
              onChange={(e) => type(e.target.value)}
            />
            <button className="link" onClick={save}>
              Save sticker <Arrow down />
            </button>
          </div>
          {error && <p>Couldn’t save the sticker. Try a different browser.</p>}
        </div>
      </div>
    </section>
  );
}
const faq = [
  [
    "Can I join if I’ve never coded?",
    "Yes. You can help run events, design an interface, edit the blog or photograph a workshop. If you want to code, ask to pair with someone at the next lab.",
  ],
  [
    "How do I apply?",
    "Email the team from your VIT address. Include your name, year and the group you’d like to try. The committee can tell you when recruitment opens and what to prepare.",
  ],
  [
    "Do I need a wallet or any crypto?",
    "You don’t need either to contact the club. For a workshop, follow the setup notes for that session. Never share a recovery phrase or private key.",
  ],
  [
    "Can I bring a project I’ve already started?",
    "Yes. Send a short demo or repository link and describe what you need help with. For hackathons, check the event’s rules on pre-existing work.",
  ],
  [
    "Where do I sign up for DeFy?",
    "Open Upcoming events and use the Unstop link on the DeFy ticket. The organiser’s page has the registration deadline, eligibility and team requirements.",
  ],
  [
    "Can another club co-host a session?",
    "Email a topic, a preferred week and the audience you have in mind. Tell us what your team can bring and what you need from ours.",
  ],
];
function Questions() {
  return (
    <section className="questions pad">
      <div>
        <h2>Questions?</h2>
        <a className="link" href={mail}>
          Ask the team <Arrow />
        </a>
      </div>
      <Accordion type="single" collapsible>
        {faq.map(([q, a]) => (
          <AccordionItem className="entry border-b-0" key={q} value={q}>
            <AccordionTrigger className="group rounded-none hover:no-underline">
              {q}
            </AccordionTrigger>
            <AccordionContent className="pr-[2em] pb-[1.6em] max-sm:pr-1">
              <p className="bodycopy">{a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
function Resources() {
  return (
    <section className="shelf pad">
      <div>
        <h2>Start here</h2>
        <p className="bodycopy">
          Choose a Web3 topic and try a beginner guide.
        </p>
      </div>
      <div className="books">
        {[
          [
            "Ethereum.org",
            "Ethereum",
            "Learn how ETH and smart contracts work.",
            "https://ethereum.org/developers/docs/intro-to-ethereum/",
          ],
          [
            "Solana Docs",
            "Solana",
            "Send your first transaction on Devnet.",
            "https://solana.com/developers/docs/quickstart",
          ],
          [
            "Ethereum.org",
            "Zero-knowledge proofs",
            "See how to prove a claim while keeping the details private.",
            "https://ethereum.org/zero-knowledge-proofs/",
          ],
        ].map(([source, title, desc, url], i) => (
          <a className="zine" href={url} key={title}>
            <div className="row flex items-center justify-between gap-6">
              <span>{source}</span>
              <Arrow />
            </div>
            <PressMark n={[1, 3, 6][i]} />
            <div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Clip() {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "") + "clip",
    metal = "url(#" + id + ")";
  return (
    <svg className="joint" viewBox="0 0 108 108" aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop stopColor="#454b57" />
          <stop offset=".08" stopColor="white" />
          <stop offset=".17" stopColor="#696e78" />
          <stop offset=".23" stopColor="#e2eaf3" />
          <stop offset=".39" stopColor="#fff" />
          <stop offset=".56" stopColor="#a9b3c3" />
          <stop offset=".7" stopColor="#5a626f" />
          <stop offset=".78" stopColor="#fff" />
          <stop offset=".9" stopColor="#8694a8" />
          <stop offset=".97" stopColor="#343b4d" />
          <stop offset="1" stopColor="#dae3f1" />
        </linearGradient>
      </defs>
      <rect
        x="18"
        y="5"
        width="72"
        height="32"
        rx="10"
        stroke="#202936"
        strokeWidth="10"
        fill="none"
      />
      <rect
        x="18"
        y="5"
        width="72"
        height="32"
        rx="10"
        stroke={metal}
        strokeWidth="8"
        fill="none"
      />
      <rect x="22" y="-1" width="64" height="24" rx="4" fill="#142eb4" />
      <path
        d="M24 10H84M24 19H84"
        stroke="#0e2777"
        strokeWidth="2"
        strokeDasharray="2 1"
      />
      <rect
        x="41"
        y="33"
        width="26"
        height="31"
        rx="5"
        stroke="#444d61"
        fill={metal}
      />
      <path d="M42 47H66" stroke="#39444f" strokeWidth="2" />
      <path
        d="M38 55H70L76 94Q76 102 69 102H39Q32 102 32 94Z"
        stroke="#434c62"
        fill={metal}
      />
      <circle cx="54" cy="68" r="6" fill="#374251" />
      <circle cx="54" cy="68" r="5" fill={metal} />
      <path
        d="M34 92H74M35 96H73"
        stroke="#252f42"
        strokeOpacity=".65"
        strokeWidth="2"
      />
    </svg>
  );
}
function Bars() {
  return (
    <svg
      className="bars"
      aria-hidden="true"
      viewBox="0 0 330 32"
      preserveAspectRatio="none"
    >
      {Array.from({ length: 100 }, (_, i) => (
        <rect
          key={i}
          x={i * 3.3}
          y="0"
          width={[1, 2.5, 1.5, 3, 0.8, 2][(i * 13 + Math.floor(i / 8)) % 6]}
          height="32"
          fill="#111623"
        />
      ))}
    </svg>
  );
}
function FrontPrint() {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "") + "pic";
  return (
    <svg className="sky" viewBox="0 0 420 430" aria-hidden="true">
      <defs>
        <linearGradient id={id + "b"} x1="0" x2=".5" y1="0" y2="1">
          <stop stopColor="#112bdb" />
          <stop offset=".5" stopColor="#174bfc" />
          <stop offset="1" stopColor="#709dff" />
        </linearGradient>
        <pattern
          id={id + "p"}
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r=".68" fill="#fff" opacity=".5" />
        </pattern>
      </defs>
      <rect width="420" height="430" fill={"url(#" + id + "b)"} />
      <path fill={"url(#" + id + "p)"} d="M0 8L420 222V430H0Z" />
      <g
        stroke="#fff"
        opacity=".39"
        strokeWidth=".85"
        fill="none"
        transform="translate(211 230) rotate(-24)"
      >
        {Array.from({ length: 13 }, (_, i) => (
          <ellipse key={i} cx="0" cy="0" rx={228 - i * 4} ry={85 - i * 4} />
        ))}
      </g>
      <text
        x="48"
        y="264"
        fill="white"
        style={{
          font: "400 233px DAOtitle,Impact,sans-serif",
          letterSpacing: "-4px",
        }}
        textLength="326"
        lengthAdjust="spacingAndGlyphs"
      >
        DAO
      </text>
      <path
        fill="#e4ff54"
        d="M362 57Q368 94 398 96Q368 99 362 135Q356 100 325 96Q357 91 362 57Z"
      />
      <g transform="translate(0 264) scale(.2625)">
        <CrewPhoto border="white" />
      </g>
    </svg>
  );
}
function Badge({ mark, config }: { mark: string; config: Design }) {
  const [back, turn] = React.useState(false);
  React.useEffect(() => turn(false), [config]);
  const rig = React.useRef<HTMLDivElement>(null),
    grip = React.useRef<HTMLButtonElement>(null),
    blocked = React.useRef(false);
  React.useEffect(() => {
    const el = rig.current,
      btn = grip.current;
    if (!el || !btn) return;
    let down = false,
      angle = 9,
      v = 0,
      anim = 0,
      last = 0,
      x = 0,
      y = 0,
      start = 9;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    function display() {
      el!.style.transform = "rotate(" + angle + "deg)";
    }
    function swing(t: number) {
      const dt = Math.min(0.033, Math.max(0.001, (t - last) * 0.001));
      last = t;
      v += (-(angle - 9) * 64 - 6.3 * v) * dt;
      angle += v * dt;
      if (reduce.matches || Math.abs(angle - 9) + Math.abs(v) < 0.04) {
        angle = 9;
        v = 0;
        display();
        return;
      }
      display();
      anim = requestAnimationFrame(swing);
    }
    const release = () => {
      if (!down) return;
      down = false;
      btn.style.transform = "";
      btn.style.setProperty("--glint", "46%");
      last = performance.now();
      anim = requestAnimationFrame(swing);
    };
    btn.onpointerdown = (e) => {
      if (e.button !== 0) return;
      cancelAnimationFrame(anim);
      start = angle;
      down = true;
      blocked.current = false;
      x = e.clientX;
      y = e.clientY;
      v = 0;
      btn.setPointerCapture(e.pointerId);
    };
    btn.onpointermove = (e) => {
      if (reduce.matches) {
        if (down && Math.hypot(e.clientX - x, e.clientY - y) > 6)
          blocked.current = true;
        return;
      }
      if (down) {
        const dx = e.clientX - x,
          dy = e.clientY - y;
        if (Math.hypot(dx, dy) > 6) blocked.current = true;
        const aim = Math.max(
          -12,
          Math.min(23, start - (dx * 32) / btn.offsetWidth),
        );
        v = Math.max(-45, Math.min(45, (aim - angle) * 14));
        angle = aim;
        display();
        btn.style.transform =
          "rotateX(" + Math.max(-14, Math.min(14, -dy * 0.17)) + "deg)";
      } else if (e.pointerType === "mouse") {
        const r = btn.getBoundingClientRect(),
          hx = (e.clientX - r.left) / r.width - 0.5,
          hy = (e.clientY - r.top) / r.height - 0.5;
        btn.style.transform =
          "rotateX(" + -hy * 11 + "deg) rotateY(" + hx * 19 + "deg)";
        btn.style.setProperty("--glint", 48 - hx * 100 + "%");
      }
    };
    btn.onpointerleave = () => {
      if (!down) {
        btn.style.transform = "";
        btn.style.setProperty("--glint", "46%");
      }
    };
    btn.onlostpointercapture = release;
    btn.onpointercancel = release;
    btn.onpointerup = release;
    if (!reduce.matches) {
      angle = 2;
      v = 56;
      last = performance.now();
      anim = requestAnimationFrame(swing);
    }
    return () => {
      cancelAnimationFrame(anim);
      btn.onpointerdown =
        btn.onpointerup =
        btn.onpointermove =
        btn.onpointerleave =
        btn.onlostpointercapture =
        btn.onpointercancel =
          null;
    };
  }, []);
  const tail = (text: string) => (
    <span className="metal">
      <span>
        <strong>{text}</strong>
        <Bars />
      </span>
      <span className="crest">
        <img alt="" src={mark} draggable={false} />
      </span>
    </span>
  );
  return (
    <div className="pendulum">
      <div className="pivot" ref={rig}>
        <div className="reel">
          <div className="nylon" aria-hidden="true">
            <b>
              THE DAO COMMUNITY　✳　VIT CHENNAI　✳　THE DAO COMMUNITY　✳　VIT
              CHENNAI
            </b>
          </div>
          <button
            ref={grip}
            className="hanger"
            aria-pressed={back}
            aria-label={
              back
                ? "Flip back to the community pass"
                : "Flip the community pass to see DeFy ’27"
            }
            onClick={(e) => {
              if (!blocked.current || e.detail === 0) turn(!back);
            }}
          >
            <span className={"tumble" + (back ? " turned" : "")}>
              <span className="faceplate" aria-hidden={back}>
                {config.label ? (
                  <CustomPrint config={config} />
                ) : (
                  <span className="core">
                    <FrontPrint />
                    <span className="eyelet" />
                    <span className="idline">
                      <span>VIT CHENNAI</span>
                      <span>2026 — 27</span>
                    </span>
                    {tail("COMMUNITY PASS")}
                  </span>
                )}
              </span>
              <span className="faceplate reverse" aria-hidden={!back}>
                <span className="core">
                  <span className="idline">
                    <span>VIT CHENNAI</span>
                    <span>HACKATHON</span>
                  </span>
                  <span className="eyelet" />
                  <span className="reverseArt">
                    <PressMark n={6} />
                    <strong>DEFY ’27</strong>
                    <span>
                      24 hours to build and pitch.
                      <br />
                      Teams of 4–6 · Free entry
                    </span>
                  </span>
                  {tail("09–10 JAN 2027")}
                </span>
              </span>
            </span>
          </button>
          <Clip />
        </div>
      </div>
      <button
        className="pen flipTag"
        aria-label={back ? "Flip to the community pass" : "Flip to DeFy ’27"}
        onClick={() => turn(!back)}
      >
        {back ? "DeFy ’27" : config.label ? "Your pass" : "Our crew"}
        <svg
          className="scrawl"
          viewBox="0 0 94 65"
          strokeWidth="4"
          fill="none"
          aria-hidden="true"
        >
          <path d="M86 58Q26 62 9 8M5 36 8 6 37 21" />
        </svg>
      </button>
    </div>
  );
}
function Star() {
  return (
    <g
      transform="translate(632 119) rotate(12)"
      fill="none"
      stroke="#2049f5"
      strokeWidth="8"
    >
      <ellipse rx="101" ry="81" />
      <ellipse rx="49" ry="81" />
      <path d="M0-80V80M-101 0H101M-81-47Q0-23 81-47M-81 47Q0 23 81 47" />
      <ellipse
        rx="141"
        ry="35"
        transform="rotate(-41)"
        stroke="#f7f8f5"
        strokeWidth="14"
      />
      <ellipse rx="141" ry="35" transform="rotate(-41)" strokeWidth="7" />
      <path
        stroke="none"
        fill="#2049f5"
        d="M98-113Q103-78 134-76Q102-71 98-40Q93-70 63-76Q94-80 98-113Z"
      />
    </g>
  );
}
function Film() {
  const viewer = React.useRef<HTMLDialogElement>(null),
    [current, set] = React.useState(0);
  const move = (v: number) => set((i) => (i + v + shots.length) % shots.length);
  const shots = [
    [mic, "DeFy pitch"],
    [hackers, "Team photo"],
    [mentors, "Conversations on the floor"],
    [defy("hacking"), "A late-night code review"],
    [stage, "Opening night"],
    [crewPhoto, "The DAO Community crew"],
    [solidity, "Solidity workshop"],
    [defy("speakers"), "On stage at DeFy"],
    [defy("stage"), "DeFy opening ceremony"],
  ];
  return (
    <div className="film" aria-label="Event photos">
      <div className="filmrail">
        {shots.map(([url, desc], i) => (
          <button
            key={i}
            onClick={() => {
              set(i);
              viewer.current?.showModal();
            }}
            aria-label={"Open photo — " + desc}
          >
            <img src={url} loading="lazy" alt={desc} />
          </button>
        ))}
      </div>
      <dialog
        ref={viewer}
        aria-label="DeFy snapshots"
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="row flex items-center justify-between gap-6">
          <strong>DeFy snapshots</strong>
          <button className="close" onClick={() => viewer.current?.close()}>
            Close ×
          </button>
        </div>
        <img src={shots[current][0]} alt={shots[current][1]} loading="lazy" />
        <div className="row flex items-center justify-between gap-6">
          <span aria-live="polite">{shots[current][1]}</span>
          <div className="barrow">
            <button
              className="round"
              aria-label="Previous image"
              onClick={() => move(-1)}
            >
              <Arrow down />
            </button>
            <button
              className="round"
              aria-label="Next image"
              onClick={() => move(1)}
            >
              <Arrow down />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
function FutureHero({
  intro = introText,
  mark = logo,
}: {
  intro?: string;
  mark?: string;
}) {
  const [config, apply] = React.useState<Design>({
    label: "",
    team: "Technology",
    tone: 0,
    bot: 0,
  });
  const [menu, setMenu] = React.useState(false),
    toggle = React.useRef<HTMLButtonElement>(null),
    editor = React.useRef<HTMLDialogElement>(null);
  return (
    <div className="future">
      <div className="paperField" />
      <header
        className="bar"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setMenu(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setMenu(false);
            toggle.current?.focus();
          }
        }}
      >
        <a href="#home" className="logo">
          <img src={mark} alt="" />
          The DAO
          <br />
          Community
        </a>
        <nav className={"nav" + (menu ? " open" : "")} aria-label="Main">
          {nav.map((n) => (
            <a
              key={n}
              onClick={() => setMenu(false)}
              href={"#" + n.toLowerCase()}
            >
              {n}
            </a>
          ))}
        </nav>
        <CTA href="#contact" label="Join us" />
        <button
          className="menu"
          ref={toggle}
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <i />
          <i />
        </button>
      </header>
      <div className="broadside">
        <h1 aria-label="The DAO Community">
          <svg aria-hidden="true" viewBox="0 0 790 433">
            <text
              x="-3"
              y="207"
              fontSize="237"
              textLength="498"
              lengthAdjust="spacingAndGlyphs"
            >
              THE DAO
            </text>
            <Star />
            <text
              x="-3"
              y="431"
              fontSize="238"
              textLength="792"
              lengthAdjust="spacingAndGlyphs"
            >
              COMMUNITY
            </text>
          </svg>
        </h1>
        <p>{intro}</p>
        <div className="start">
          <Button
            className="cta h-auto rounded-full"
            onClick={() => editor.current?.showModal()}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.8"
            >
              <rect x="4" y="4.5" width="16" height="17" rx="3" />
              <path d="M10 2H14V7H10Z" fill="currentColor" />
              <circle cx="12" cy="12" r="1.8" />
              <path d="M8 18Q12 13 16 18" />
            </svg>
            {config.label ? "Edit your pass" : "Make your pass"}
          </Button>
          <a className="link" href="#events">
            Upcoming events <Arrow down />
          </a>
        </div>
      </div>
      <Badge mark={mark} config={config} />
      <Film />
      <Studio editor={editor} config={config} onApply={apply} />
    </div>
  );
}
const palette = [
  ["Cobalt", "#123cf3", "#95baff", "#d9ff66"],
  ["Tangerine", "#e44118", "#ffb266", "#ffe587"],
  ["Violet", "#672cda", "#cb9bff", "#c1fffa"],
  ["Jade", "#007459", "#59d9b8", "#fff7af"],
  ["Graphite", "#202126", "#737985", "#cef1ff"],
];
function paintPass(
  c: HTMLCanvasElement,
  label: string,
  role: string,
  colour: number,
  avatar: number,
) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const g = ctx,
    [, base, pale, accent] = palette[colour];
  const ink = "#101524",
    cream = "#fffdf4";
  g.setTransform(3, 0, 0, 3, 0, 0);
  g.clearRect(0, 0, 420, 558);
  function box(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    fill: string | CanvasGradient,
  ) {
    g.fillStyle = fill;
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  }
  function grad(x: number, y: number, stops: string[]) {
    const f = g.createLinearGradient(0, 0, x, y);
    stops.forEach((v, i) => f.addColorStop(i / (stops.length - 1), v));
    return f;
  }
  function text(
    str: string,
    x: number,
    y: number,
    font: string,
    color: string,
    max: number,
    align: CanvasTextAlign = "left",
  ) {
    g.fillStyle = color;
    g.font = font;
    g.textAlign = align;
    g.fillText(str, x, y, max);
  }
  const serial = Array.from((label || "DAO") + role).reduce(
    (v, s) => (v * 31 + (s.codePointAt(0) || 0)) % 999983,
    137,
  );
  const metal = grad(420, 415, [
    "#ffffff",
    "#a5b5cb",
    "#e9f2ff",
    "#ffffff",
    "#bdc9e5",
    "#f1f6ff",
    "#b2c6de",
  ]);
  box(0, 0, 420, 558, 24, metal);
  g.save();
  g.beginPath();
  g.roundRect(5, 5, 410, 548, 20);
  g.clip();
  box(0, 0, 420, 406, 0, grad(135, 400, [base, base, pale]));
  for (let j = 4; j < 405; j += 6)
    for (let i = 0; i < 425; i += 6) {
      g.fillStyle = "rgba(255,255,255," + j * 0.00086 + ")";
      g.fillRect(i, j, 1.4, 1.4);
    }
  const mono = "bold 12px monospace";
  text("VIT CHENNAI", 24, 38, mono, cream, 109);
  text("SOUVENIR", 395, 38, mono, cream, 95, "right");
  box(151, 24, 118, 17, 9, "#f4f6ff");
  box(151, 23, 118, 16, 8, "#1b2337");
  text(
    "THE DAO",
    210,
    140,
    "400 99px DAOtitle, Impact, sans-serif",
    cream,
    365,
    "center",
  );
  text(
    "C O M M U N I T Y",
    210,
    165,
    "800 17px DAOtext,Arial",
    cream,
    304,
    "center",
  );
  g.save();
  g.translate(210, 290);
  g.rotate(-0.31);
  g.strokeStyle = "#ffffffb0";
  g.lineWidth = 1.6;
  for (let a = 0; a < 7; a++) {
    g.beginPath();
    g.ellipse(0, 0, 189 - a * 3, 50 + a * 3, 0, 0, Math.PI * 2);
    g.stroke();
  }
  g.restore();
  for (const [x, y, s] of [
    [56, 207, 23],
    [356, 299, 22],
    [78, 347, 12],
    [325, 200, 12],
  ]) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.beginPath();
    g.moveTo(0, -1);
    g.quadraticCurveTo(0.11, -0.11, 1, 0);
    g.quadraticCurveTo(0.11, 0.11, 0, 1);
    g.quadraticCurveTo(-0.11, 0.11, -1, 0);
    g.quadraticCurveTo(-0.11, -0.11, 0, -1);
    g.fillStyle = accent;
    g.fill();
    g.restore();
  }
  // Build the robot in a 24-unit pixel grid so the downloaded pass matches the preview.
  const px = (x: number, y: number, w: number, h: number, fill = ink) => {
    g.fillStyle = fill;
    g.fillRect(90 + x * 10, 173 + y * 10, w * 10, h * 10);
  };
  px(5, 19, 14, 6);
  px(3, 20, 18, 5);
  px(2, 22, 20, 3);
  px(4, 21, 16, 4, base);
  px(8, 20, 8, 4, cream);
  px(9, 20, 6, 2, ink);
  px(6, 5, 12, 14);
  px(4, 7, 16, 10);
  px(5, 6, 14, 12);
  px(3, 9, 18, 6);
  px(6, 7, 12, 10, cream);
  px(7, 6, 10, 12, cream);
  px(5, 8, 14, 7, cream);
  px(7, 17, 10, 1, pale);
  px(6, 16, 2, 1, pale);
  px(16, 16, 2, 1, pale);
  px(4, 10, 16, 5);
  px(5, 9, 14, 7);
  px(6, 10, 12, 1, "#3c4460");
  const mode = avatar % 6;
  if (mode === 0 || mode === 3) {
    px(11, 2, 2, 4);
    px(10, 1, 4, 3);
    px(11, 2, 2, 1, accent);
  }
  if (mode === 1 || mode === 4) {
    for (const x of [5, 15]) {
      px(x, 2, 4, 5);
      px(x + 1, 3, 2, 3, accent);
    }
  }
  if (mode === 2 || mode === 5) {
    px(7, 3, 10, 3);
    px(5, 4, 14, 2);
    px(4, 5, 18, 2);
    px(7, 4, 9, 1, accent);
    px(5, 6, 16, 1, base);
  }
  if (mode % 3 === 0) {
    for (let x of [8, 14]) {
      px(x, 11, 2, 3, accent);
      px(x, 11, 1, 1, "#fff");
    }
  }
  if (mode % 3 === 1) {
    for (let x of [7, 13]) {
      px(x, 12, 4, 1, accent);
      px(x + 1, 11, 2, 1, accent);
    }
  }
  if (mode % 3 === 2) {
    px(7, 11, 3, 3, accent);
    px(13, 12, 4, 1, accent);
    px(8, 11, 1, 1, cream);
  }
  if (mode < 3) {
    for (let x of [2, 19]) {
      px(x, 9, 3, 7);
      px(x + 1, 10, 1, 5, accent);
    }
  } else {
    px(3, 11, 2, 3, base);
    px(19, 11, 2, 3, base);
  }
  px(11, 22, 2, 1, accent);
  box(0, 402, 420, 156, 0, metal);
  text(
    label.trim() || "Your name",
    24,
    461,
    "800 50px DAOtext,Arial",
    ink,
    372,
  );
  text(
    role.toUpperCase() + "   /   COMMUNITY PASS",
    25,
    489,
    "bold 14px monospace",
    ink,
    365,
  );
  for (let i = 0; i < 84; i++)
    box(
      26 + 3 * i,
      511,
      1 + ((serial * (i + 1) + i * i) % 8) * 0.25,
      21,
      0,
      ink,
    );
  text(
    String(serial).padStart(6, "0"),
    392,
    528,
    "bold 18px monospace",
    ink,
    92,
    "right",
  );
  g.restore();
}
function Studio({
  editor,
  config,
  onApply,
}: {
  editor: React.RefObject<HTMLDialogElement | null>;
  config: Design;
  onApply: (d: Design) => void;
}) {
  const [entry, setEntry] = React.useState(config.label),
    [team, pick] = React.useState(config.team),
    [tone, change] = React.useState(config.tone),
    [bot, choose] = React.useState(config.bot),
    [feedback, tell] = React.useState("");
  const canvas = React.useRef<HTMLCanvasElement>(null);
  React.useEffect(() => {
    let live = true;
    const draw = () => {
      if (canvas.current && live)
        paintPass(canvas.current, entry, team, tone, bot);
    };
    draw();
    document.fonts.ready.then(draw);
    return () => {
      live = false;
    };
  }, [entry, team, tone, bot]);
  const apply = () => onApply({ label: entry.trim(), team, tone, bot });
  function download() {
    if (!entry.trim()) {
      tell("Enter a name or nickname first.");
      return;
    }
    apply();
    canvas.current?.toBlob((b) => {
      if (!b) {
        tell("Please try saving again.");
        return;
      }
      const u = URL.createObjectURL(b),
        link = document.createElement("a");
      link.download = "DAO-Community-Pass.png";
      link.href = u;
      link.click();
      setTimeout(() => URL.revokeObjectURL(u), 6000);
      tell("Your PNG is ready. Your pass is now on the lanyard.");
    });
  }
  return (
    <dialog
      ref={editor}
      aria-label="Make your community pass"
      className="passLab"
      onClick={(e) => {
        if (e.target === editor.current) editor.current?.close();
      }}
    >
      <button
        className="dismiss"
        aria-label="Close pass maker"
        onClick={() => editor.current?.close()}
      >
        ×
      </button>
      <div className="labLayout">
        <div
          className="proof"
          style={{ "--lamp": palette[tone][2] } as React.CSSProperties}
        >
          <canvas
            ref={canvas}
            width={1260}
            height={1674}
            aria-label="Custom souvenir preview"
          />
          <div className="robots">
            <button
              aria-label="Previous character"
              onClick={() => choose((bot + 5) % 6)}
            >
              ←
            </button>
            <span>Bot {bot + 1} / 6</span>
            <button
              aria-label="Next character"
              onClick={() => choose((bot + 1) % 6)}
            >
              →
            </button>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            download();
          }}
          className="labForm"
        >
          <h2>Make your pass</h2>
          <p>
            A digital souvenir, made in your browser. It won’t sign you up or
            register you for an event.
          </p>
          <label>
            Name or nickname
            <input
              aria-label="Name or nickname"
              autoComplete="off"
              maxLength={22}
              placeholder="Your name"
              value={entry}
              required
              onChange={(e) => {
                setEntry(e.target.value);
                tell("");
              }}
            />
          </label>
          <label>
            Team
            <select
              aria-label="Choose a team"
              value={team}
              onChange={(e) => {
                pick(e.target.value);
                tell("");
              }}
            >
              {tracks.map(([t]) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <div className="inks" role="group" aria-label="Pass colour">
            {palette.map(([title, col], i) => (
              <button
                type="button"
                aria-label={title}
                aria-pressed={tone === i}
                key={title}
                onClick={() => {
                  change(i);
                  tell("");
                }}
                style={{ backgroundColor: col }}
              />
            ))}
          </div>
          <div className="publishRow">
            <button type="submit" className="cta">
              Save PNG <Arrow down />
            </button>
            <button
              className="link"
              type="button"
              onClick={() => {
                if (!entry.trim()) {
                  tell("Enter a name or nickname first.");
                  return;
                }
                apply();
                editor.current?.close();
              }}
            >
              Try it on
            </button>
          </div>
          <small role="status">{feedback}</small>
        </form>
      </div>
    </dialog>
  );
}
type Design = { label: string; team: string; tone: number; bot: number };
function CustomPrint({ config }: { config: Design }) {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  React.useEffect(() => {
    if (canvas.current)
      paintPass(
        canvas.current,
        config.label,
        config.team,
        config.tone,
        config.bot,
      );
  }, [config]);
  return (
    <canvas
      className="customPrint"
      width={1260}
      height={1674}
      ref={canvas}
      aria-label={config.label + " souvenir pass"}
    />
  );
}

export {
  FutureHero,
  About,
  Teams,
  EventTicket,
  Photos,
  Prints,
  Resources,
  Impact,
  BoardPasses,
  Partners,
  Questions,
  Contact,
};
