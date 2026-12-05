import React from 'react';
import Image from 'next/image';
import styles from '@/styles/Index.module.scss';
import { Footer } from '@/components/Footer';
import { CardData, CardGrid } from '@/components/ExpandableCard';
import type { NextPage } from 'next';
import { PageHead } from '@/components/Head';

const aerospace: CardData[] = [
  {
    logo: '/logos/dpi.png',
    title: 'Resonance',
    subtitle: 'rotating detonation rocket engine · founder',
    description: 'Founded Detonation Propulsion at Illinois and lead the development of Resonance, a 2 kN-class liquid-oxygen / liquid-methane rotating detonation rocket engine. I own the architecture and work across the design with the team: a 48-element injector tuned with OpenFOAM spray CFD, water-cooled copper walls checked with FEA, a hydrogen-oxygen torch igniter, and the engine CAD. The engine went through its preliminary design review in December 2026.',
    stats: [
      { value: '~340', label: 'cloud simulation runs' },
      { value: '18', label: 'engineering studies written up' },
      { value: '2,670 m/s', label: 'detonation wave held in the 3D model' },
    ],
    links: [
      { label: 'full engineering showcase', href: 'https://www.rdrelab.com/showcase' },
      { label: 'Detonation Propulsion at Illinois', href: 'https://www.rdrelab.com' },
    ],
    media: [
      {
        src: '/media/resonance/engine-render.webp', width: 1600, height: 900, alt: 'Render of the assembled Resonance engine with its propellant and water lines', caption: 'Resonance · assembled engine render',
      },
      {
        src: '/media/resonance/detonation-three-waves-temperature.mp4', type: 'loop', poster: '/media/resonance/detonation-three-waves-temperature.webp', width: 1280, height: 680, alt: 'Simulation of three detonation waves circling the annular chamber, coloured by gas temperature', caption: '3D simulation · three detonation waves circling the chamber',
      },
      {
        src: '/media/resonance/injector-spray-single-element.mp4', type: 'loop', poster: '/media/resonance/injector-spray-single-element.webp', width: 1280, height: 720, alt: 'Spray simulation of liquid oxygen and liquid methane jets meeting and atomising at one injector element', caption: 'Spray CFD · LOX and methane jets at one injector element',
      },
      {
        src: '/media/projects/resonance-gen1-pid.jpg', width: 1888, height: 1622, alt: 'Resonance Gen 1 propulsion and cooling system piping and instrumentation diagram', caption: 'Resonance Gen 1 · fluid-system P&ID',
      },
      {
        src: '/media/resonance/pdr-review.jpg', width: 1600, height: 1015, alt: 'A team member presenting the injector at the Resonance preliminary design review, with me marked at the review table', caption: 'Preliminary design review · December 2026',
      },
    ],
  },
  {
    logo: '/logos/airwatch.svg',
    title: 'AirWatch',
    subtitle: 'low-altitude air traffic map · DFW + Austin',
    description: 'Built a Python/Polars/rasterio pipeline and MapLibre/deck.gl map from one week of public ADS-B archives across DFW and Austin. Terrain-corrected heights to AGL, then grouped traffic by H3 cell, altitude band, aircraft type, and hour. In DFW, 82% of 1,275 observed aircraft-hours below 1,200 ft fell within 3 NM of a public-use runway. The map generates a 10-mile traffic brief for any point.',
    links: [
      { label: 'open the live map', href: 'https://zipline-airspace.vercel.app' },
      { label: 'methodology and source', href: 'https://github.com/GitBolt/zipline-airspace' },
    ],
    media: [{
      src: '/media/projects/airwatch-dfw-map.jpg',
      width: 1503,
      height: 900,
      alt: 'Zipline Airspace interactive map and traffic summary for the Dallas–Fort Worth area',
      caption: 'AirWatch · DFW low-altitude traffic map and 10-mile brief',
    }],
  },
  {
    logo: '/logos/lri.png',
    title: 'Liquid Rocketry at Illinois',
    subtitle: 'RAND-E feed system · build to cold flow',
    description: 'Built and tested the feed system for RAND-E, our IPA/LOX liquid bipropellant engine test stand. I cut, bent and flared tubing, oxygen-cleaned wetted parts, installed valves and pneumatic actuators to torque, and remade fittings until every section passed bubble and pressure-decay leak checks. I also rebuilt the team website and served as Administrative Director.',
    links: [
      { label: 'team website', href: 'https://www.liquidrocket.org' },
    ],
    media: [
      {
        src: '/media/lri/rande-cold-flow.mp4',
        type: 'video',
        poster: '/media/lri/rande-cold-flow-poster.jpg',
        captions: '/captions/rande-cold-flow.vtt',
        alt: 'The RAND-E feed system venting during a cold-flow test',
        caption: 'RAND-E cold-flow test · Apr. 14, 2026',
      },
      {
        src: '/media/lri/rande-feed-panel.jpg', width: 1300, height: 1141, alt: 'RAND-E feed panel with valves, pneumatic actuators and tubing on the test stand', caption: 'RAND-E feed panel · valves, actuators and tubing',
      },
      {
        src: '/media/lri/rande-water-flow-checks.jpg', width: 1536, height: 899, alt: 'Team members running pre-test checks during a RAND-E water flow test', caption: 'Pre-test checks during a RAND-E water flow test',
      },
    ],
  },
  {
    logo: '/logos/quadcopter.jpg',
    title: 'Carbon-fiber quadcopter',
    subtitle: 'personal build · 2 kg · flight tested',
    description: 'Built a roughly 2 kg carbon-fiber quadcopter: integrated the airframe, motors, power, radio and flight controller, configured it with ArduPilot over MAVLink, then iterated through bench and outdoor flight tests.',
    links: [],
    media: [
      {
        src: '/media/drone/quadcopter-display.jpg',
        width: 1612,
        height: 1614,
        alt: 'The carbon-fiber quadcopter on display in Miami Beach',
        caption: 'Carbon-fiber quadcopter on display · Consensus Miami Conference · May 2026',
      },
      {
        src: '/media/drone/quadcopter-night-flight-web.mp4',
        type: 'video',
        poster: '/media/drone/quadcopter-night-flight-poster.jpg',
        captions: '/captions/quadcopter-night-flight.vtt',
        alt: 'The carbon-fiber quadcopter hovering during a night flight test',
        caption: 'Night flight test · Feb. 27, 2026',
      },
      {
        src: '/media/drone/quadcopter-workshop-build.jpg', width: 1542, height: 1508, alt: 'The bare carbon-fiber quadcopter frame held up during the workshop build', caption: 'Workshop build · bare airframe and motors',
      },
    ],
  },
  {
    logo: '/logos/anduril.png',
    title: 'Anduril AI Grand Prix',
    subtitle: 'autonomous drone racing · cleared round 1',
    description: 'Built a GPS-denied perception and control stack for Anduril’s autonomous drone-racing competition: OpenCV gate detection and PnP pose from a 30 Hz FPV camera, a 400 Hz gate-relative state estimate, and a 50 to 60 Hz control loop running a gated PPO policy. Cleared Round 1 at about 7 m/s with zero crashes.',
    stats: [
      { value: '100%', label: 'easy-course completion' },
      { value: '88%', label: 'medium-course completion' },
      { value: '62%', label: 'hard-course completion' },
    ],
    links: [{ label: 'ai grand prix', href: 'https://www.anduril.com/news/anduril-launches-the-ai-grand-prix-a-global-autonomous-drone-race' }],
    media: [{
      src: '/media/projects/anduril-gate-view.jpg', width: 1920, height: 720, alt: 'Gate detections overlaid on the racing view in Anduril’s simulator', caption: 'Gate detection in Anduril’s racing simulator',
    }],
  },
  {
    logo: '/logos/nmcad.png',
    title: 'NMCAD Lab',
    subtitle: 'aerospace materials research · IISc',
    description: 'Research intern under Prof. Dineshkumar Harursampath in the aerospace department of the Indian Institute of Science while still in high school. Built a Python kNN model on syntactic-foam impact data that groups samples by filler fraction, evaluates absorbed energy and coefficient of restitution, and flags nonphysical predictions such as a COR above 1. Also built a data-entry interface and helped rebuild the lab website.',
    links: [],
    media: [
      {
        src: '/media/projects/nmcad-impact-data.jpg', width: 2048, height: 1199, alt: 'Plots of absorbed energy and coefficient of restitution against impact energy by filler fraction', caption: 'Syntactic-foam impact data by filler fraction',
      },
      {
        src: '/media/projects/nmcad-interface.jpg', width: 1541, height: 901, alt: 'Web interface flagging a data point whose coefficient of restitution is not physical', caption: 'Interface flagging a nonphysical COR prediction',
      },
    ],
  },
];

const experience: CardData[] = [
  {
    logo: '/logos/spacexsi.jpg',
    title: 'SpaceXSI',
    subtitle: '1 of 40 campus leads · UIUC',
    description: 'Selected for SpaceXSI’s campus program in a cohort drawn from 20 top US universities. Ran hands-on technical workshops, hackathons and build nights at UIUC for students building with AI.',
    links: [{ label: 'role announcement', href: 'https://x.com/aabisbuilds/status/2091614481860231402' }],
  },
  {
    logo: '/logos/spicenet.jpg',
    title: 'Spicenet',
    subtitle: 'founding engineer · $5M+ raised · 30k+ users',
    description: 'Built Rust trading vaults, rollup infrastructure, and the TypeScript SDK for the core product, SpiceFlow. The SDK powered applications for 30,000+ users.',
    links: [
      { label: 'spicenet', href: 'https://spicenet.io' },
      { label: 'spiceflow package', href: 'https://www.npmjs.com/package/@spicenet-io/spiceflow-ui' },
    ],
    media: [
      {
        src: '/media/work/spiceflow-deposit.png',
        width: 1280,
        height: 800,
        alt: 'SpiceFlow network selector',
        caption: 'SpiceFlow funding flow',
      },
    ],
  },
  {
    logo: '/logos/stellarsol.jpg',
    title: 'StellarSOL',
    subtitle: 'crypto payments · co-founder · $50k raised',
    description: 'Co-founded a Solana payments product and led its engineering through the Summer Camp hackathon, placing second in the Payments track among 750 submissions. StellarSOL later received a Solana Foundation grant and I was featured by The Information.',
    links: [
      { label: 'stellarsol on x', href: 'https://x.com/stellarsolapp' },
      { label: 'summer camp results', href: 'https://solana.com/news/solana-summer-camp-winners' },
      { label: 'product demo', href: 'https://x.com/aabisbuilds/status/1547898009484402689' },
      { label: 'launch thread', href: 'https://x.com/StellarSolApp/status/1544300773533962240' },
      { label: 'the information', href: 'https://www.theinformation.com/articles/here-come-the-zoomers-silicon-valley-greets-a-new-generation-of-teen-founders' },
    ],
    media: [
      {
        src: '/media/work/the-information-profile.jpg',
        width: 1200,
        height: 988,
        alt: 'The Crypto Prodigies section featuring me',
        caption: 'The Information · “The Crypto Prodigies” · Mar. 2023',
      },
      {
        src: '/media/work/the-information-excerpt.jpg',
        width: 1200,
        height: 406,
        alt: 'The Information excerpt on me',
        caption: 'Article excerpt on me',
      },
      {
        src: '/media/work/stellarsol-demo.mp4',
        type: 'video',
        poster: '/media/work/stellarsol-demo-poster.jpg',
        captions: '/captions/stellarsol-demo.vtt',
        alt: 'StellarSOL browser extension purchasing an item from Flipkart with USDC',
        caption: 'Buying from Flipkart with USDC through StellarSOL · product demo',
        href: 'https://x.com/aabisbuilds/status/1547898009484402689',
      },
    ],
  },
  {
    logo: '/logos/superteam_earn.png',
    title: 'Superteam Earn',
    subtitle: 'founding team · crypto jobs marketplace',
    description: 'Helped build the original frontend for Superteam’s bounties, grants, and jobs platform. The early product reached roughly 1,500 weekly viewers while listing millions of dollars in opportunities.',
    links: [
      { label: 'superteam earn', href: 'https://earn.superteam.fun' },
      { label: 'product hunt', href: 'https://www.producthunt.com/products/superteam-earn' },
    ],
    media: [{
      src: '/media/work/superteam-earn-product-hunt.jpg',
      width: 1400,
      height: 700,
      alt: 'Superteam Earn interface on its Product Hunt launch page',
      caption: 'Superteam Earn launch on Product Hunt',
    }],
  },
  {
    logo: '/logos/summer.svg',
    title: 'Solana Summer Fellowship',
    subtitle: 'builder program mentor · $100k sponsored',
    description: 'Organized and mentored an eight-week program for 42 builders selected from 583 applicants across 15 countries, helping run the curriculum, technical sessions, and project support.',
    links: [{ label: 'fellowship archive', href: 'https://summer.superteam.fun' }],
  },
  {
    logo: '/logos/solana.png',
    title: 'Solana Foundation',
    subtitle: 'devrel intern · 1,000 workshop signups',
    description: 'Designed and delivered four hands-on developer workshops across four universities, drawing 1,000 registrations and helping participants mint more than 300 NFTs. The curriculum included a first Solana program, a bank simulator, and a poll application.',
    links: [
      { label: 'workshop metrics', href: 'https://x.com/aabisbuilds/status/1696191692330676230' },
      { label: 'bank workshop', href: 'https://github.com/GitBolt/solana-bank-workshop' },
      { label: 'poll workshop', href: 'https://github.com/GitBolt/solana-poll' },
    ],
    media: [{
      src: '/media/work/solana-workshop-metrics.jpg',
      width: 1824,
      height: 826,
      alt: 'Metrics from four Solana university workshops',
      caption: '4 university workshops · 1,000 registrations · 300+ NFTs',
    }],
  },
];

const projects: CardData[] = [
  {
    logo: '/logos/pythia.jpg',
    title: 'Pythia Markets',
    subtitle: 'private prediction markets · $18k won',
    description: 'Built the Solana program and led the Arcium confidential-computation integration for private prediction markets. Won the $10,000 University Prize and $8,000 Arcium track among 1,576 submissions.',
    links: [
      { label: 'Colosseum winner announcement', href: 'https://blog.colosseum.com/announcing-the-winners-of-the-solana-cypherpunk-hackathon/#university-award' },
      { label: 'Arcium winner feature', href: 'https://arcium.substack.com/p/introducing-the-winners-of-arciums' },
      { label: 'project entry', href: 'https://arena.colosseum.org/projects/explore/pythia' },
    ],
  },
  {
    logo: '/logos/swift.webp',
    title: 'AsymmED',
    subtitle: 'Apple Swift Student Challenge winner',
    description: 'Built an interactive app explaining asymmetric encryption after learning Swift from scratch in four days, developing remotely on a friend\'s Mac over TeamViewer.',
    links: [
      { label: 'winner profile', href: 'https://www.wwdcscholars.com/s/19C9A545-D5DF-451B-963D-382EC0AFE370/2023' },
      { label: 'source code', href: 'https://github.com/GitBolt/AsymmED' },
    ],
    media: [
      {
        src: '/media/projects/asymmed-award.jpg', width: 1200, height: 900, alt: 'The WWDC23 Swift Student Challenge award, AirPods Pro, pins, and Apple letter', caption: 'Apple Swift Student Challenge winner package · 2023',
      },
      {
        src: '/media/projects/asymmed-wwdc23.jpg', width: 900, height: 1200, alt: 'WWDC23 winner hoodie photographed after the Swift Student Challenge', caption: 'WWDC23 winner hoodie',
      },
    ],
  },
  {
    logo: '/logos/superteam-ctf-36.png',
    title: 'Superteam CTF',
    subtitle: 'designed all challenges · $10k+ prizes',
    description: 'Designed all 14 cryptography, smart-contract, reverse-engineering, and systems challenges for the first in-person competition at Microsoft Bengaluru, then returned as an organizer for the second edition.',
    links: [
      { label: 'play ctf', href: 'https://superteamctf.vercel.app' },
      { label: 'event recap', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7487727447392829440/' },
    ],
    media: [{
      src: '/media/projects/superteam-ctf-v2.jpg',
      width: 1200,
      height: 630,
      alt: 'Official Superteam CTF v2 event artwork',
      caption: 'Superteam CTF v2 · 76 attendees · Localhost Bengaluru',
    }, {
      src: '/media/projects/superteam-ctf-live.mp4',
      type: 'video',
      poster: '/media/projects/superteam-ctf-live-poster.jpg',
      captions: '/captions/superteam-ctf-live.vtt',
      alt: 'Participants solving challenges at the first Superteam CTF',
      caption: 'Live competition floor · first Superteam CTF · 5 sec',
      href: 'https://x.com/aabisbuilds/status/1948962210811687093',
    }],
  },
  {
    logo: '/logos/catwatch.png',
    title: 'CatWatch',
    subtitle: 'drone inspection toolkit · HackIllinois',
    description: 'Built a Python toolkit for drone and camera-based industrial inspection at HackIllinois, combining real-time vision models with damaged-part detection and a 3D defect viewer.',
    links: [{ label: 'source code', href: 'https://github.com/GitBolt/catwatch' }],
  },
  {
    logo: '/logos/mbc.png',
    title: 'Flume + OptionsFi',
    subtitle: 'DeFi tools · 2 hackathon prizes · $5k',
    description: 'Built Flume, a visual interface for composing DeFi actions, and helped ship OptionsFi during the same overnight sprint. The two projects placed fourth and second at Midwest Blockchain Conference 2025.',
    links: [
      { label: 'flume source code', href: 'https://github.com/GitBolt/flume' },
      { label: 'mbc project gallery', href: 'https://mbc.devpost.com/project-gallery?page=3' },
    ],
  },
  {
    logo: '/logos/discord.png',
    title: 'Disbet',
    subtitle: 'discord sports betting · $3k in 4 hours',
    description: 'Built a Discord-native sports-betting experience on Monaco Protocol in four hours. Won the Sandstorm UX track, a $3,000 prize, and two Breakpoint tickets.',
    links: [
      { label: 'my launch thread', href: 'https://x.com/aabisbuilds/status/1621828714152730624' },
      { label: 'PR Newswire release', href: 'https://www.prnewswire.com/news-releases/betdex-announces-disbet-as-winner-of-solana-hackathon-sports-betting-ux-track-301740713.html' },
      { label: 'source code', href: 'https://github.com/GitBolt/disbet' },
    ],
  },
  {
    logo: '/logos/solathon.svg',
    title: 'Solathon',
    subtitle: 'python SDK for Solana · 150k+ downloads',
    description: 'Built and maintained an open-source Python SDK for Solana RPCs and transactions. 150,000+ downloads and a $3,000 development grant.',
    links: [
      { label: 'documentation', href: 'https://solathon.vercel.app' },
      { label: 'source + history', href: 'https://github.com/GitBolt/solathon' },
      { label: 'pypi', href: 'https://pypi.org/project/solathon/' },
    ],
    media: [{
      src: '/media/projects/solathon-docs.jpg', width: 1600, height: 841, alt: 'Solathon documentation and Python SDK branding', caption: 'Solathon Python SDK documentation',
    }],
  },
  {
    logo: '/logos/salt-36.png',
    title: 'Salt Analysis',
    subtitle: 'chemistry lab tool · ~100 daily users',
    description: 'Turned the qualitative salt-analysis flowchart into a guided interactive workflow for chemistry labs. ~100 daily unique users and 23,000+ page views across 102 countries.',
    links: [
      { label: 'open app', href: 'https://saltanalysis.com' },
      { label: 'source code', href: 'https://github.com/GitBolt/saltanalysis' },
    ],
  },
  {
    logo: '/logos/soltrek.png',
    title: 'SOL Trek',
    subtitle: 'no-code Solana playground · $6k grant',
    description: 'Built a block-based environment for learning how Solana programs and transactions fit together. Received a $6,000 Solana Foundation grant.',
    links: [
      { label: 'source code', href: 'https://github.com/GitBolt/soltrek' },
      { label: 'on-chain program', href: 'https://github.com/GitBolt/soltrek-program' },
      { label: 'accelerator acceptance', href: 'https://x.com/aabisbuilds/status/1654358846511501312' },
    ],
  },
];

const Index: NextPage = function Index() {
  return (
    <div className={styles.index}>
      <PageHead
        canonicalPath="/"
        socialImage={{
          path: '/og-card.png',
          alt: 'Syed Aabis Akhtar — into space, software, and startups',
          width: 1200,
          height: 630,
        }}
      />
      <main className={styles.content}>
        <div className={styles.mainBox}>
          <h1>hi, i&apos;m aabis</h1>
          <p className={styles.tagline}>into space, software, and startups</p>
          <p className={styles.uiucLine}>
            aerospace @
            {' '}
            <a href="https://aerospace.illinois.edu" target="_blank" rel="noreferrer" className={styles.uiucLink}>
              <Image src="/logos/uiuc.png" width={14} height={14} sizes="14px" alt="" />
              <span>UIUC</span>
            </a>
          </p>
        </div>

        <section className={styles.section} aria-labelledby="aerospace-heading">
          <h2 id="aerospace-heading" className={styles.sectionLabel}>aerospace</h2>
          <CardGrid cards={aerospace} />
        </section>

        <section className={styles.section} aria-labelledby="work-heading">
          <h2 id="work-heading" className={styles.sectionLabel}>work</h2>
          <CardGrid cards={experience} />
        </section>

        <section className={styles.section} aria-labelledby="projects-heading">
          <h2 id="projects-heading" className={styles.sectionLabel}>projects</h2>
          <CardGrid cards={projects} />
        </section>

        <div className={styles.section}>
          <p className={styles.dmsText}>
            my DMs are always open on
            {' '}
            <a href="https://twitter.com/aabisbuilds" target="_blank" rel="noreferrer">X</a>
            {' · '}
            <a href="mailto:hi@aab.is">hi@aab.is</a>
          </p>
        </div>
      </main>
      <div className={styles.footerWrapper}><Footer /></div>
    </div>
  );
};

export default Index;
