import React from 'react';

const QuestionSection = ({
  question, setQuestion, loading, askQuestion, clearConversation, conversation
}) => {
  return (
    <div className="question-section">
      <form onSubmit={askQuestion} className="question-form">
        <div className="input-group">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask a question..."
            className="question-input"
            disabled={loading}
          />
          <button type="submit" disabled={loading} className="ask-btn">
            {loading ? "Asking..." : "Ask"}
          </button>
        </div>
      </form>

      {conversation.length > 0 && (
        <button onClick={clearConversation} className="clear-btn">
          Clear Conversation
        </button>
      )}
    </div>
  );
};

export default QuestionSection;
