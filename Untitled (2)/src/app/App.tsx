export default function App() {
  const filledSegments = 17;
  const totalSegments = 20;
  const percentage = Math.round(
    (filledSegments / totalSegments) * 100,
  );

  return (
    <div
      className="border-2 rounded-sm p-3"
      style={{
        borderColor: "#1a2a3f",
        backgroundColor: "#1a2a3f",
        maxWidth: "576px",
      }}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-white text-sm font-semibold">
          +25 scavenger xp
        </span>
        <span className="text-white text-sm font-semibold">
          {percentage}%
        </span>
      </div>
      <div
        className="flex gap-px"
        style={{ backgroundColor: "#1a2a3f" }}
      >
        {Array.from({ length: totalSegments }).map(
          (_, index) => (
            <svg
              key={index}
              viewBox="0 0 100 40"
              className="h-4 flex-1"
            >
              <path
                d="M 20 0 L 80 0 L 100 20 L 80 40 L 20 40 L 40 20 Z"
                fill={
                  index < filledSegments ? "#14b8a6" : "#1e3a52"
                }
              />
            </svg>
          ),
        )}
      </div>
    </div>
  );
}