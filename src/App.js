import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Hero Section */}
      <header className="App-header">
        <h1>💻 AI Software Developer Assistant</h1>
        <p className="subtext">
          Chat, debug, and get coding help instantly with your AI Assistant.
        </p>
        <button className="cta-button" onClick={() => alert("Use the chatbot below!")}>
          Open Chat Assistant
        </button>
      </header>

      {/* Features Section */}
      <main>
        <section className="features-section">
          <div className="feature-card">
            <h2>Code Suggestions</h2>
            <p>
              Get real-time coding suggestions, syntax fixes, and best practices
              from your AI Assistant.
            </p>
          </div>

          <div className="feature-card">
            <h2>Debugging Help</h2>
            <p>
              Quickly identify errors, exceptions, and logical bugs in your code.
            </p>
          </div>

          <div className="feature-card">
            <h2>Project Guidance</h2>
            <p>
              Ask about project planning, architecture, or step-by-step
              instructions for your tasks.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="App-footer">
        <p>© 2025 AI Software Developer Assistant. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
