export default function AnimatedBackdrop() {
  return <div className="portfolio-backdrop" aria-hidden="true">
    <div className="backdrop-grid" />
    <span className="backdrop-light backdrop-light-one" />
    <span className="backdrop-light backdrop-light-two" />
    <span className="backdrop-light backdrop-light-three" />
    <svg className="backdrop-paths" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M-100 200C180 50 360 440 660 260S1100 80 1540 330" />
        <path d="M-100 620C220 800 400 380 760 620S1200 850 1540 540" />
        <path d="M1100-100C850 220 1350 350 1100 700S890 900 1000 1100" />
      </g>
    </svg>
    <div className="backdrop-vignette" />
  </div>;
}
