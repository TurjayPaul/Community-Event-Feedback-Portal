import { BrowserRouter, Routes, Route } from "react-router-dom";
import FeedbackForm from "./pages/FeedbackForm";
import FeedbackDisplay from "./pages/FeedbackDisplay";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FeedbackForm />} />
        <Route path="/feedback" element={<FeedbackDisplay />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;