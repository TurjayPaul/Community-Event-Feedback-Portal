import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Navbar from "../Components/Navbar";

const validationSchema = Yup.object({
  firstName: Yup.string()
    .trim()
    .required("First name is required"),

  lastName: Yup.string()
    .trim()
    .required("Last name is required"),

  phone: Yup.string()
    .matches(/^[0-9]+$/, "Phone number must contain digits only")
    .required("Phone number is required"),

  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email address is required"),

  eventName: Yup.string()
    .trim()
    .required("Event name is required"),

  eventDate: Yup.string()
    .required("Event date is required"),

  rating: Yup.number()
    .typeError("Rating is required")
    .integer("Rating must be a whole number")
    .min(1, "Rating must be between 1 and 5")
    .max(5, "Rating must be between 1 and 5")
    .required("Rating is required"),

  feedback: Yup.string()
    .trim()
    .required("Feedback message is required"),
});

function FeedbackForm() {
  const [successMessage, setSuccessMessage] = useState("");

  const initialValues = {
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    eventName: "",
    eventDate: "",
    rating: "",
    feedback: "",
  };

  const handleSubmit = (values, { resetForm }) => {
    const oldFeedback =
      JSON.parse(localStorage.getItem("communityFeedback")) || [];

    const emailExists = oldFeedback.some(
      (item) => item.email.toLowerCase() === values.email.toLowerCase()
    );

    if (emailExists) {
      alert("This email address has already been used for feedback.");
      return;
    }

    const newFeedback = {
      id: Date.now(),
      firstName: values.firstName,
      lastName: values.lastName,
      phone: values.phone,
      email: values.email,
      eventName: values.eventName,
      eventDate: values.eventDate,
      rating: Number(values.rating),
      feedback: values.feedback,
    };

    const updatedFeedback = [...oldFeedback, newFeedback];

    localStorage.setItem(
      "communityFeedback",
      JSON.stringify(updatedFeedback)
    );

    setSuccessMessage("Your feedback has been saved successfully!");

    resetForm();

    setTimeout(() => {
      setSuccessMessage("");
    }, 4000);
  };

  return (
    <div className="app">
      <Navbar />

      <main className="form-page">
        <section className="intro">
          <div className="intro-badge">COMMUNITY VOICE</div>

          <h1>
            Tell us about
            <br />
            <span>your experience.</span>
          </h1>

          <p>
            Every event becomes better when the community speaks.
            Share your experience and help organizers create better
            events in the future.
          </p>

          <div className="intro-note">
            <span>✦</span>
            Your feedback is stored safely in this browser.
          </div>
        </section>

        <section className="form-card">
          <div className="form-header">
            <h2>Event Feedback</h2>
            <p>All fields are required.</p>
          </div>

          {successMessage && (
            <div className="success-message">
              ✓ {successMessage}
            </div>
          )}

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ values, setFieldValue }) => (
              <Form>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="firstName">First Name</label>

                    <Field
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder="e.g. Rahim"
                    />

                    <ErrorMessage
                      name="firstName"
                      component="div"
                      className="error"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="lastName">Last Name</label>

                    <Field
                      type="text"
                      id="lastName"
                      name="lastName"
                      placeholder="e.g. Ahmed"
                    />

                    <ErrorMessage
                      name="lastName"
                      component="div"
                      className="error"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="phone">Phone Number</label>

                    <Field
                      type="text"
                      id="phone"
                      name="phone"
                      inputMode="numeric"
                      placeholder="e.g. 01712345678"
                      onChange={(e) => {
                        const value = e.target.value;

                        if (/^\d*$/.test(value)) {
                          setFieldValue("phone", value);
                        }
                      }}
                    />

                    <ErrorMessage
                      name="phone"
                      component="div"
                      className="error"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="email">Email Address</label>

                    <Field
                      type="email"
                      id="email"
                      name="email"
                      placeholder="e.g. rahim@gmail.com"
                    />

                    <ErrorMessage
                      name="email"
                      component="div"
                      className="error"
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="eventName">Event Name</label>

                  <Field
                    type="text"
                    id="eventName"
                    name="eventName"
                    placeholder="e.g. Community Clean-Up Day"
                  />

                  <ErrorMessage
                    name="eventName"
                    component="div"
                    className="error"
                  />
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="eventDate">Event Date</label>

                    <Field
                      type="date"
                      id="eventDate"
                      name="eventDate"
                    />

                    <ErrorMessage
                      name="eventDate"
                      component="div"
                      className="error"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="rating">Rating</label>

                    <div className="rating-input">
                      <Field
                        type="number"
                        id="rating"
                        name="rating"
                        min="1"
                        max="5"
                        placeholder="1 - 5"
                      />

                      <span>/ 5</span>
                    </div>

                    <ErrorMessage
                      name="rating"
                      component="div"
                      className="error"
                    />

                    {values.rating >= 1 && values.rating <= 5 && (
                      <div className="rating-preview">
                        {"★".repeat(Number(values.rating))}
                        {"☆".repeat(5 - Number(values.rating))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="feedback">Feedback Message</label>

                  <Field
                    as="textarea"
                    id="feedback"
                    name="feedback"
                    rows="5"
                    placeholder="What did you like? What could be improved?"
                  />

                  <ErrorMessage
                    name="feedback"
                    component="div"
                    className="error"
                  />
                </div>

                <button type="submit" className="save-button">
                  Save Feedback
                  <span>→</span>
                </button>

              </Form>
            )}
          </Formik>
        </section>
      </main>
    </div>
  );
}

export default FeedbackForm;
