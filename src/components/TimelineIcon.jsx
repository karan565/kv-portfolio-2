// Circle content for timeline entries: the logo if a path is given in data.js,
// otherwise the initials of the company / institute.
const initialsOf = (text = '') =>
  text
    .replace(/\(.*?\)/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

const TimelineIcon = ({ src, label }) => (
  <div
    className={`flex justify-center items-center w-full h-full ${
      src ? 'rounded-full bg-white' : ''
    }`}>
    {src ? (
      <img src={src} alt={label} className="w-[90%] h-[90%] object-contain" />
    ) : (
      <span className="text-timberWolf font-semibold font-inter text-[16px] tracking-normal">
        {initialsOf(label)}
      </span>
    )}
  </div>
);

export default TimelineIcon;
