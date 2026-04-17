import FeedbackForm from "./components/FeedbackForm";
import "./index.css";

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Smart Feedback App</h1>
      </header>
      <main>
        <FeedbackForm />
      </main>
    </div>
  );
}

export default App;
