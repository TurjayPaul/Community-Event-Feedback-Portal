import { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";

function FeedbackDisplay() {
  const [feedbackList, setFeedbackList] = useState([]);

  useEffect(() => {
    const savedFeedback =
      JSON.parse(localStorage.getItem("communityFeedback")) || [];

    setFeedbackList(savedFeedback);
  }, []);

  return (
    <div className="app">
      <Navbar />

      <main className="display-page">

        <div className="display-header">
          <div>
            <div className="intro-badge">COMMUNITY VOICE</div>

            <h1>What people are saying</h1>

            <p>
              Feedback shared by members of our community.
            </p>
          </div>

          <div className="feedback-count">
            <strong>{feedbackList.length}</strong>
            <span>
              {feedbackList.length === 1
                ? "Feedback"
                : "Feedbacks"}
            </span>
          </div>
        </div>

        {feedbackList.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✦</div>

            <h2>No feedback yet</h2>

            <p>
              Be the first person to share an experience
              about a community event.
            </p>
          </div>
        ) : (
          <div className="feedback-grid">

            {feedbackList.map((item) => (
              <article className="feedback-card" key={item.id}>

                <div className="card-top">
                  <div>
                    <h2>{item.eventName}</h2>

                    <p className="event-date">
                      {new Date(
                        item.eventDate + "T00:00:00"
                      ).toLocaleDateString("en-US", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div className="rating">
                    {"★".repeat(item.rating)}
                    {"☆".repeat(5 - item.rating)}
                  </div>
                </div>

                <div className="message">
                  "{item.feedback}"
                </div>

                <div className="person">
                  <div className="avatar">
                    {item.firstName.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <strong>
                      {item.firstName} {item.lastName}
                    </strong>

                    <span>{item.email}</span>
                  </div>
                </div>

                <div className="phone">
                  ☎ {item.phone}
                </div>

              </article>
            ))}

          </div>
        )}
      </main>
    </div>
  );
}

export default FeedbackDisplay;