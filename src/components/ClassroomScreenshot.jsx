export default function ClassroomScreenshot({ lazy = false }) {
  return (
    <picture className="dashboard-preview">
      <source media="(max-width: 32rem)" srcSet="/classroom-demonstration-mobile.webp" width="780" height="1480" />
      <img
        src="/classroom-demonstration.webp"
        width="1200"
        height="810"
        loading={lazy ? 'lazy' : 'eager'}
        fetchPriority={lazy ? 'auto' : 'high'}
        alt="Teacher Free dashboard with two sample classes, completion and assignments needing attention."
      />
    </picture>
  );
}
