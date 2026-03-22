const LectureSlide = ({ topic, showCode, onToggleCode }) => {
  return (
    <div className="slide">
      <div className="slide-header">
        <div className="slide-emoji">{topic.emoji}</div>
        <div>
          <h2 className="slide-title">{topic.title}</h2>
          <span className="slide-duration">⏱ {topic.duration}</span>
        </div>
        <button className="slide-toggle-btn" onClick={onToggleCode}>
          {showCode ? "📋 Show Theory" : "💻 Show Code"}
        </button>
      </div>

      {!showCode ? (
        <ul className="slide-theory">
          {topic.theory.map((point, i) => (
            <li key={i} className="slide-point">
              <span className="slide-bullet">→</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="slide-code-wrap">
          <div className="slide-code-topbar">
            <span className="slide-dot red" />
            <span className="slide-dot yellow" />
            <span className="slide-dot green" />
            <span className="slide-filename">{topic.title.toLowerCase().replace(/ /g, "-")}.jsx</span>
          </div>
          <pre className="slide-code"><code>{topic.code}</code></pre>
        </div>
      )}
    </div>
  );
};

export default LectureSlide;
