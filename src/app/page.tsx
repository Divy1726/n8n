import Link from 'next/link';
import { ArrowRight, BotMessageSquare, BriefcaseBusiness, CalendarClock, LineChart, Sparkles, Users } from 'lucide-react';
import { VibeCoderLogo } from '@/components/ui/VibeCoderLogo';
import pageStyles from './page.module.scss';
import panelStyles from '@/styles/panel.module.scss';

const platformHighlights = [
  { title: 'Realtime enquiries', description: 'Every student enquiry syncs live into the admin pipeline with status tracking and counselor assignment.' },
  { title: 'Demo operations', description: 'Admins schedule demos, students self-book available slots, and both views stay aligned.' },
  { title: 'AI-ready guidance', description: 'Career mapper, skill prediction, and mock interview tools support discovery and conversion.' },
];

export default function HomePage() {
  return (
    <main className={pageStyles.page}>
      <section className={pageStyles.hero}>
        <div className={pageStyles.heroBackdrop} />
        <div className={pageStyles.heroContent}>
          <div className={pageStyles.heroCopy}>
            <div className={pageStyles.heroLogo}>
              <VibeCoderLogo width={300} priority />
            </div>
            <span className={pageStyles.eyebrow}>
              <Sparkles size={16} />
              Smart Enquiry & Demo Management System
            </span>

            <h1 className={pageStyles.title}>
              A complete institute CRM for enquiries, demos, counselors, and student-facing AI journeys.
            </h1>

            <p className={pageStyles.description}>
              Run a polished admin control center while giving students a premium self-serve experience to apply,
              book demos, explore career paths, and track their progress in one connected product.
            </p>

            <div className={pageStyles.ctaRow}>
              <Link href="/student/enquiry" className={pageStyles.primaryCta}>
                Apply Now
                <ArrowRight size={18} />
              </Link>
              <Link href="/admin/dashboard" className={pageStyles.secondaryCta}>
                Open Admin Panel
              </Link>
            </div>

            <div className={pageStyles.trustRow}>
              <div className={pageStyles.trustItem}>
                <Users size={16} />
                <span>Separate admin and student panels</span>
              </div>
              <div className={pageStyles.trustItem}>
                <CalendarClock size={16} />
                <span>Realtime demo operations</span>
              </div>
              <div className={pageStyles.trustItem}>
                <BotMessageSquare size={16} />
                <span>AI-led mentoring workflows</span>
              </div>
            </div>
          </div>

          <div className={pageStyles.heroVisual}>
            <div className={pageStyles.window}>
              <div className={pageStyles.windowTop}>
                <div className={pageStyles.windowDots}>
                  <span />
                  <span />
                  <span />
                </div>
                <div className={pageStyles.windowLabel}>Product preview</div>
              </div>

              <div className={panelStyles.grid2}>
                <article className={panelStyles.statCard}>
                  <span className={panelStyles.statLabel}>Admin view</span>
                  <strong className={panelStyles.statValue}>248</strong>
                  <span className={panelStyles.statMeta}>Live enquiries with conversion insights</span>
                </article>
                <article className={panelStyles.statCard}>
                  <span className={panelStyles.statLabel}>Student journey</span>
                  <strong className={panelStyles.statValue}>12 slots</strong>
                  <span className={panelStyles.statMeta}>Available demo sessions this week</span>
                </article>
                <article className={panelStyles.statCard}>
                  <span className={panelStyles.statLabel}>Career mapper</span>
                  <strong className={panelStyles.statValue}>91%</strong>
                  <span className={panelStyles.statMeta}>Confidence on recommended path</span>
                </article>
                <article className={panelStyles.statCard}>
                  <span className={panelStyles.statLabel}>Counselor ops</span>
                  <strong className={panelStyles.statValue}>34%</strong>
                  <span className={panelStyles.statMeta}>Average enquiry-to-demo lift</span>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={pageStyles.featuresSection}>
        <div className={pageStyles.sectionHeading}>
          <span>Everything connected</span>
          <h2>Built like a production SaaS platform, not a static college form</h2>
          <p>
            The admin side focuses on pipeline control and conversion visibility, while the student side keeps the
            experience clear, fast, and trustworthy.
          </p>
        </div>

        <div className={pageStyles.featureGrid}>
          {platformHighlights.map((item, index) => (
            <article key={item.title} className={pageStyles.featureCard}>
              <div className={pageStyles.featureIcon}>
                {index === 0 && <LineChart size={20} />}
                {index === 1 && <CalendarClock size={20} />}
                {index === 2 && <BriefcaseBusiness size={20} />}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
