/* Shared building blocks for the redesigned pages. Each one maps 1:1 to a
   component on the Figma "Style Guide & Components" page. */

export function Eyebrow({ children, dark = false }) {
  return <span className={`glz-eyebrow${dark ? ' glz-eyebrow--dark' : ''}`}>{children}</span>;
}

export function StatStrip({ stats }) {
  return (
    <div className="glz-stats">
      {stats.map((stat, i) => (
        <div key={stat.label} style={{ display: 'contents' }}>
          {i > 0 && <span className="glz-stats__divider" aria-hidden="true" />}
          <div className="glz-stat">
            <span className="glz-stat__num">{stat.value}</span>
            <span className="glz-stat__label">{stat.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* One hero pattern for every page: photo + forest scrim, eyebrow, headline
   with an italic green accent line, lead text, optional actions and stats. */
export function PageHero({ image, eyebrow, title, accent, description, actions, stats, short = false }) {
  return (
    <header
      className={`glz-hero${short ? ' glz-hero--short' : ''}`}
      style={{ backgroundImage: `url(${image})` }}
      data-navbar-theme="dark"
    >
      <div className="glz-container glz-hero__inner">
        <div className="glz-hero__content">
          {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
          <h1 className="glz-display glz-hero__title">
            {title}
            {accent && <span className="glz-hero__accent">{accent}</span>}
          </h1>
          {description && <p className="glz-hero__desc">{description}</p>}
          {actions && <div className="glz-hero__actions">{actions}</div>}
          {stats && <StatStrip stats={stats} />}
        </div>
      </div>
    </header>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, align = 'center' }) {
  return (
    <div className={`glz-sh${align === 'center' ? ' glz-sh--center' : ''}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="glz-h2">{title}</h2>
      {subtitle && <p className="glz-sh__sub">{subtitle}</p>}
    </div>
  );
}

export function FeatureCard({ icon, title, description }) {
  const IconComponent = icon;
  return (
    <div className="glz-card glz-feature">
      <span className="glz-icon-tile">
        <IconComponent size={26} strokeWidth={2} />
      </span>
      <h3 className="glz-h4">{title}</h3>
      <p className="glz-small">{description}</p>
    </div>
  );
}
