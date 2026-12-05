import type { Metadata } from 'next'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'

const PAGE_TITLE = 'Privacy Policy — Agent DED | Deducia, Inc.'
const PAGE_DESCRIPTION =
  'Official Privacy Policy for Agent DED, the local-first autonomous AI coding agent and engineering workspace for Windows published by Deducia, Inc.'
const PAGE_URL = 'https://www.deducia.com/agent-ded/privacy'

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  robots: 'index, follow',
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
  },
}

const highlights = [
  {
    title: 'Zero Cloud Harvesting',
    body: 'Deducia, Inc. does not collect, store, or train on your source code, prompts, or chat history.',
  },
  {
    title: '100% Local-First Execution',
    body: 'Your projects, local SQLite session database, and CLI engine stay on your Windows PC.',
  },
  {
    title: 'Direct BYOK & Offline LLMs',
    body: 'Run offline with Ollama/LM Studio or connect your own API keys directly to model providers.',
  },
]

const linkClass =
  'text-foreground underline decoration-white/25 underline-offset-4 hover:decoration-white'

const sections = [
  {
    id: 'section-1',
    number: '01',
    title: 'Overview & scope',
    content: (
      <>
        <p>
          This Privacy Policy describes how <strong className="font-medium text-foreground">Deducia, Inc.</strong> (“Deducia,” “we,” “our,” or “us”)
          handles information in connection with <strong className="font-medium text-foreground">Agent DED</strong> (Package Identity:{' '}
          <code>27103DeduciaInc.AgentDED</code>, Microsoft Store ID: <code>9NCSPBJN2HQB</code>), our local-first autonomous AI coding agent and
          engineering desktop workspace for Windows (“Agent DED” or the “Application”), as well as its associated documentation at{' '}
          <a className={linkClass} href="https://www.deducia.com">https://www.deducia.com</a>.
        </p>
        <p>
          Agent DED is engineered around a strict <strong className="font-medium text-foreground">local-first, privacy-by-design architecture</strong>.
          Unlike cloud-hosted AI coding tools, Agent DED runs directly on your Windows computer, requires no mandatory Deducia cloud account or sign-in,
          and never routes your proprietary source code or prompts through Deducia-operated servers.
        </p>
      </>
    ),
  },
  {
    id: 'section-2',
    number: '02',
    title: 'Information we do not collect',
    content: (
      <>
        <p>
          Deducia, Inc. does <strong className="font-medium text-foreground">not</strong> collect, transmit, store, sell, or monetize:
        </p>
        <ul>
          <li>
            <strong className="font-medium text-foreground">Your source code & project files:</strong> files, repositories, diffs, directory trees,
            and workspace configurations opened inside Agent DED remain strictly on your local storage drives.
          </li>
          <li>
            <strong className="font-medium text-foreground">Prompts, completions & session history:</strong> conversations, code generation outputs,
            and agent task logs are stored exclusively on your local machine.
          </li>
          <li>
            <strong className="font-medium text-foreground">API keys & credentials:</strong> any third-party AI provider API keys you enter (Bring Your
            Own Key, or BYOK) are stored locally on your device and are never transmitted to Deducia, Inc.
          </li>
          <li>
            <strong className="font-medium text-foreground">Behavioral analytics or tracking telemetry:</strong> Agent DED contains{' '}
            <strong className="font-medium text-foreground">zero</strong> third-party advertising SDKs, analytics trackers (such as PostHog, Mixpanel,
            or Segment), or covert usage telemetry pings to Deducia servers.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'section-3',
    number: '03',
    title: 'Local data storage on your Windows device',
    content: (
      <>
        <p>
          To function as a persistent engineering workspace, Agent DED creates and manages configuration, cache, and session history files locally on
          your Windows PC under your user profile:
        </p>
        <ul>
          <li>
            <code>%APPDATA%\AgentDED</code>: application configuration settings and provider preferences (<code>agent-ded.json</code>).
          </li>
          <li>
            <code>%LOCALAPPDATA%\AgentDED</code>: local session SQLite database (<code>agent-ded.db</code>), runtime cache, and local diagnostic logs
            (<code>logs\</code>).
          </li>
          <li>
            <code>%USERPROFILE%\.agent-ded</code>: user-level agent rules, custom skills, and workspace-specific metadata.
          </li>
        </ul>
        <p>
          <strong className="font-medium text-foreground">Your control & deletion rights:</strong> you maintain 100% ownership and control over all
          local data. You can inspect, back up, export (as Markdown or JSON), or permanently delete your sessions at any time from within the
          Application, by deleting the local directories listed above, or by uninstalling Agent DED through Windows Settings.
        </p>
      </>
    ),
  },
  {
    id: 'section-4',
    number: '04',
    title: 'Windows desktop capabilities & local system access',
    content: (
      <>
        <p>
          When distributed through the Microsoft Store, Agent DED declares specific Windows Desktop Bridge capabilities strictly necessary to operate as
          a local developer tool:
        </p>
        <ul>
          <li>
            <strong className="font-medium text-foreground">Full-trust desktop execution (<code>runFullTrust</code>):</strong> required to spawn Agent
            DED’s bundled local engine (<code>agent-ded-cli.exe</code>), read and edit source files inside project folders you explicitly open, and run
            user-initiated terminal, Git, and build commands on your computer.
          </li>
          <li>
            <strong className="font-medium text-foreground">Localhost & private network access (<code>privateNetworkClientServer</code>):</strong>{' '}
            used solely to let the Agent DED desktop interface communicate over <code>127.0.0.1</code> (localhost) with its local background CLI
            engine, and with local AI model servers you run on your own machine or LAN, such as Ollama, LM Studio, or llama.cpp.
          </li>
          <li>
            <strong className="font-medium text-foreground">Outbound internet access (<code>internetClient</code>):</strong> used only when you
            explicitly configure a cloud AI provider API key (BYOK) or manually open external documentation links.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'section-5',
    number: '05',
    title: 'Bring Your Own Key (BYOK) & third-party AI providers',
    content: (
      <>
        <p>Agent DED supports two modes of AI model execution, both controlled entirely by you:</p>
        <ul>
          <li>
            <strong className="font-medium text-foreground">100% offline / local models:</strong> when connected to local runtimes such as Ollama (
            <code>http://localhost:11434/v1</code>) or LM Studio (<code>http://localhost:1234/v1</code>), zero prompt or code data ever leaves your
            computer.
          </li>
          <li>
            <strong className="font-medium text-foreground">Third-party cloud API providers (BYOK):</strong> if you voluntarily enter an API key for an
            external model provider, such as OpenAI, Anthropic, Google Gemini, DeepSeek, OpenRouter, Groq, or xAI, Agent DED sends your prompts and
            selected workspace context <strong className="font-medium text-foreground">directly from your computer to that provider’s API endpoint</strong>{' '}
            using your credentials. Your data is never proxied through Deducia, Inc. Processing of data sent to any third-party AI provider is governed
            by that provider’s own privacy policy and API data-usage terms.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'section-6',
    number: '06',
    title: 'Custom URL protocol & open-source components',
    content: (
      <ul>
        <li>
          <strong className="font-medium text-foreground">Custom protocol (<code>agentded://</code>):</strong> Agent DED registers the{' '}
          <code>agentded://</code> URI scheme on Windows solely to support local workspace deep-linking on your device.
        </li>
        <li>
          <strong className="font-medium text-foreground">Open-source software:</strong> Agent DED incorporates permissively licensed open-source
          software components, including MIT-licensed upstream architecture. Full license texts and attributions are bundled inside the Application and
          accessible at any time under <strong className="font-medium text-foreground">Settings → About Agent DED → Open Source Licenses</strong>.
        </li>
      </ul>
    ),
  },
  {
    id: 'section-7',
    number: '07',
    title: 'Microsoft Store & operating system telemetry',
    content: (
      <p>
        If you download and install Agent DED through the <strong className="font-medium text-foreground">Microsoft Store</strong>, Microsoft may
        collect standard installation, crash-reporting, and aggregate usage diagnostics in accordance with your Windows privacy settings and the
        Microsoft Privacy Statement. Deducia, Inc. may receive anonymized, aggregated crash metrics or download statistics through Microsoft Partner
        Center solely to improve application stability, without receiving any personally identifiable information, source code, or prompts.
      </p>
    ),
  },
  {
    id: 'section-8',
    number: '08',
    title: 'Children’s privacy & international users',
    content: (
      <ul>
        <li>
          <strong className="font-medium text-foreground">Children’s privacy:</strong> Agent DED is a software development tool intended for general
          developer and professional audiences. It is not directed to children under the age of 13, and Deducia, Inc. does not knowingly collect
          personal data from children.
        </li>
        <li>
          <strong className="font-medium text-foreground">International users:</strong> because Agent DED stores workspace data locally on your device
          rather than on Deducia servers, your local workspace data remains within your jurisdiction, on your own hardware.
        </li>
      </ul>
    ),
  },
  {
    id: 'section-9',
    number: '09',
    title: 'Changes to this policy & contact us',
    content: (
      <>
        <p>
          We may update this Privacy Policy from time to time to reflect new features, regulatory requirements, or Microsoft Store updates. Any changes
          will be posted at{' '}
          <a className={linkClass} href={PAGE_URL}>{PAGE_URL}</a> with an updated “Last Updated” date.
        </p>
        <p>
          If you have questions, security inquiries, or privacy requests regarding Agent DED, contact us:
        </p>
        <address className="not-italic">
          <p><strong className="font-medium text-foreground">Publisher:</strong> Deducia, Inc.</p>
          <p>
            <strong className="font-medium text-foreground">Email:</strong>{' '}
            <a className={linkClass} href="mailto:support@deducia.com">support@deducia.com</a>
          </p>
          <p>
            <strong className="font-medium text-foreground">Website:</strong>{' '}
            <a className={linkClass} href="https://www.deducia.com">https://www.deducia.com</a>
          </p>
          <p>
            <strong className="font-medium text-foreground">Agent DED privacy URL:</strong>{' '}
            <a className={linkClass} href={PAGE_URL}>{PAGE_URL}</a>
          </p>
        </address>
      </>
    ),
  },
]

function PolicyHeader() {
  return (
    <header className="border-b border-white/10 pb-10 sm:pb-12">
      <p className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] tracking-wide text-zinc-300">
        <span className="mr-2 h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
        Deducia, Inc. Legal <span className="mx-2 text-zinc-600" aria-hidden="true">·</span> Microsoft Store Application
      </p>
      <h1 className="mt-7 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Privacy Policy <span className="text-zinc-500">—</span> Agent DED
      </h1>
      <p className="mt-6 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
        How Agent DED protects your source code, prompts, API keys, and local workspace data on Windows.
      </p>
      <dl className="mt-6 grid gap-x-8 gap-y-3 text-sm leading-7 text-zinc-400 sm:grid-cols-2 sm:text-[15px]">
        <MetaItem label="Effective Date" value="December 5, 2026" />
        <MetaItem label="Last Updated" value="December 5, 2026" />
        <MetaItem label="Publisher" value="Deducia, Inc." />
        <MetaItem label="Platform" value="Windows 10 / Windows 11" />
      </dl>
    </header>
  )
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-1.5">
      <dt className="text-zinc-200">{label}:</dt>
      <dd>{value}</dd>
    </div>
  )
}

function HighlightsStrip() {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {highlights.map((item) => (
        <li key={item.title} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-sm font-medium tracking-tight text-white">{item.title}</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400">{item.body}</p>
        </li>
      ))}
    </ul>
  )
}

function SectionNav() {
  return (
    <nav aria-label="Policy sections" className="rounded-xl border border-white/10 bg-white/[0.02] p-4 lg:border-0 lg:bg-transparent lg:p-0">
      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">On this page</p>
      <ol className="mt-4 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="flex items-baseline gap-3 rounded-md px-2 py-1.5 text-sm leading-6 text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-white"
            >
              <span className="font-mono text-xs text-brand" aria-hidden="true">{section.number}</span>
              {section.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default function AgentDedPrivacyPage() {
  return (
    <>
      <SiteNav />
      <main id="agent-ded-privacy" className="min-h-screen bg-background pb-24 pt-32 text-foreground sm:pt-36">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
          <div className="grid gap-x-16 lg:grid-cols-[13rem_minmax(0,1fr)]">
            <div className="lg:col-start-2 lg:row-start-1 max-w-3xl">
              <PolicyHeader />
            </div>

            <div className="mt-10 lg:col-start-2 lg:row-start-2 max-w-3xl">
              <HighlightsStrip />
            </div>

            <aside className="mt-14 lg:sticky lg:top-28 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:self-start">
              <SectionNav />
            </aside>

            <div className="privacy-copy mt-14 max-w-3xl divide-y divide-white/10 lg:col-start-2 lg:row-start-3 lg:mt-14">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-title`}
                  className="scroll-mt-32 grid gap-3 py-8 sm:grid-cols-[3.5rem_1fr] sm:gap-5 sm:py-9"
                >
                  <p className="font-mono text-xs tracking-wider text-brand">{section.number}</p>
                  <div>
                    <h2 id={`${section.id}-title`} className="text-lg font-medium tracking-tight text-white sm:text-xl">
                      {section.title}
                    </h2>
                    <div className="mt-4 space-y-4 text-sm leading-7 text-zinc-400 sm:text-[15px]">{section.content}</div>
                  </div>
                </section>
              ))}
            </div>
          </div>

          <p className="mt-16 border-t border-white/10 pt-6 text-xs leading-6 text-zinc-500">
            This policy describes Agent DED as designed and published. Optional features and third-party services may have separate terms and data
            practices, as described above.
          </p>
        </div>
        <style>{`
          @media (prefers-reduced-motion: no-preference) {
            html:has(#agent-ded-privacy) { scroll-behavior: smooth; }
          }
          .privacy-copy ul { list-style: none; padding: 0; margin: 0; display: grid; gap: .65rem; }
          .privacy-copy li { position: relative; padding-left: 1.25rem; }
          .privacy-copy li::before { content: ''; position: absolute; left: 0; top: .82em; width: .35rem; height: 1px; background: rgb(113 113 122); }
          .privacy-copy code { border: 1px solid rgb(39 39 42); border-radius: .25rem; background: rgb(24 24 27 / .7); padding: .12rem .35rem; color: rgb(212 212 216); font-family: var(--font-geist-mono); font-size: .85em; }
          .privacy-copy address { display: grid; gap: .25rem; }
        `}</style>
      </main>
      <SiteFooter />
    </>
  )
}
