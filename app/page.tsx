

import {
  Heading,
  Text,
  Button,
  Column,
  Badge,
  Logo,
  Line,
  LetterFx,
  CodeBlock,
  Row,
  Background,
  OgCard,
  CursorCard,
  Card,
  IconButton,
  SmartLink,
  Kbar,
} from "@once-ui-system/core";
const kbarItems = [
  {
    id: 'home',
    name: 'Home',
    section: 'Navigation',
    shortcut: ['H'],
    keywords: 'home main start',
    href: '/',
    icon: 'home'
  },
  {
    id: 'docs',
    name: 'Documentation',
    section: 'Navigation',
    shortcut: ['D'],
    keywords: 'docs guide help',
    href: '/docs',
    icon: 'document'
  }
];
export default function Home() {
  return (

    <Background
      fill
      // height={16}
      gradient={{
        display: true,
        opacity: 100,
        x: 50,
        y: 0,
        colorStart: "brand-background-strong",
        colorEnd: "accent-background-weak"
      }}
    >
      <Column fillWidth center padding="l" style={{ minHeight: "100vh" }}>
        <main style={{ minHeight: "100svh", background: "var(--surface)" }}>
          {/* Header / Nav */}
          <header
            style={{
              maxWidth: 1120,
              margin: "0 auto",
              padding: "1.25rem 1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Kbar items={kbarItems}>
              <Button prefixIcon="command">Search</Button>
            </Kbar>
          </header>

          <Line />

          {/* Hero */}
          <section
            style={{
              maxWidth: 1120,
              margin: "0 auto",
              padding: "4rem 1rem 3rem",
              display: "grid",
              gap: "2rem",
            }}
          >
            <Heading>We build reliable software, fast.</Heading>
            <p style={{ maxWidth: 720, lineHeight: 1.6, opacity: 0.9 }}>
              Kyfton.tech helps startups and teams ship production-grade products—AI features, cloud
              platforms, and modern frontends—without the drag.
            </p>

            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <SmartLink href="#contact">
                <Button>Get a proposal</Button>
              </SmartLink>
              <SmartLink href="#work">
                <Button>See our work</Button>
              </SmartLink>
            </div>
          </section>

          <Line />

          {/* Services */}
          <section id="services" style={{ maxWidth: 1120, margin: "0 auto", padding: "3rem 1rem" }}>
            <Heading>What we do</Heading>

            <div
              style={{
                marginTop: "1.25rem",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1rem",
              }}
            >
              <Card>
                <div style={{ padding: "1rem" }}>
                  <Heading>AI & Automation</Heading>
                  <p style={{ marginTop: "0.5rem", opacity: 0.9 }}>
                    Integrate LLMs, RAG, and workflow automations that actually move KPIs.
                  </p>
                </div>
              </Card>

              <Card>
                <div style={{ padding: "1rem" }}>
                  <Heading>Cloud & Platforms</Heading>
                  <p style={{ marginTop: "0.5rem", opacity: 0.9 }}>
                    Well-architected services on AWS/GCP with observability and cost control.
                  </p>
                </div>
              </Card>

              <Card>
                <div style={{ padding: "1rem" }}>
                  <Heading>Product Engineering</Heading>
                  <p style={{ marginTop: "0.5rem", opacity: 0.9 }}>
                    Frontend + backend squads that ship continuously with high quality.
                  </p>
                </div>
              </Card>
            </div>
          </section>

          <Line />



          {/* Footer */}
          <footer
            style={{
              maxWidth: 1120,
              margin: "0 auto",
              padding: "1.5rem 1rem 3rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: 0.85,
            }}
          >
            <span>© {new Date().getFullYear()} Kyfton Technologies</span>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <SmartLink href="https://x.com/kyfton" target="_blank" rel="noreferrer">
                X/Twitter
              </SmartLink>
              <SmartLink href="https://www.linkedin.com/company/kyfton" target="_blank" rel="noreferrer">
                LinkedIn
              </SmartLink>
              <SmartLink href="/privacy">Privacy</SmartLink>
            </div>
          </footer>
        </main>
      </Column>
    </Background>
  );
}
