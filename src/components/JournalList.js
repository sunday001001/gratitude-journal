"use client";

export default function JournalList({ journals }) {
  if (!journals || journals.length === 0) {
    return (
      <div className="text-center text-muted mt-8 animate-fade-in delay-200">
        최근 작성된 일기가 없습니다. 첫 감사일기를 남겨보세요!
      </div>
    );
  }

  return (
    <div className="animate-fade-in delay-200">
      {journals.map((journal) => (
        <div key={journal.id} className="glass journal-item" style={{ marginBottom: "20px" }}>
          <div className="journal-date">
            {new Date(journal.created_at).toLocaleDateString('ko-KR', {
              year: 'numeric', month: 'long', day: 'numeric',
              hour: '2-digit', minute: '2-digit'
            })}
          </div>
          <div className="journal-content">
            {journal.content.split('\n').map((line, i) => (
               <span key={i}>{line}<br/></span>
            ))}
          </div>
          {journal.ai_response && (
            <div className="ai-response">
              <div className="ai-icon-wrapper">
                ✨ Groq 다정한 AI 친구
              </div>
              <div className="ai-text">
                {journal.ai_response}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
