
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Dashboard/api";
import { toast } from "react-toastify";
import ConfirmDialog from "./ConfirmDialog";
import NavBar from "../Header/Navbar";
import Loader from "../Header/Loader";
import "../../css/Exam.css";

const Exam = () => {
  const navigate = useNavigate();

  const type_id = localStorage.getItem("type_id");

  const [questionData, setQuestionData] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] =
    useState(0);

  const [answers, setAnswers] = useState({});
  const [showConfirmDialog, setShowConfirmDialog] =
    useState(false);

  const [loading, setLoading] = useState(true);

  // Fetch examination questions.
  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);

      try {
        const response = await api.get(
          "/get_questions/" + type_id
        );

        const initialAnswers = {};

        const questions = response.data.data.map(
          (question, index) => {
            const storageKey =
              `selectedAnswer-${question.order_no}`;

            const savedAnswer =
              localStorage.getItem(storageKey);

            const answer = savedAnswer
              ? savedAnswer
              : question.attempted_answer;

            initialAnswers[question.order_no] = answer;

            localStorage.setItem(storageKey, answer);

            return {
              ...question,
              index: index + 1,
            };
          }
        );

        setAnswers(initialAnswers);
        setQuestionData(questions);

      } catch (error) {
        console.error("Error fetching questions:", error);

        toast.error("Unable to load examination questions.", {
          autoClose: 2000,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [type_id]);

  // Current question.
  const currentQuestion =
    questionData[currentQuestionIndex];

  // Examination statistics.
  const totalQuestions = questionData.length;

  const attemptedQuestions = questionData.filter(
    (question) => question.attempted
  ).length;

  const remainingQuestions =
    totalQuestions - attemptedQuestions;

  const progress =
    totalQuestions > 0
      ? Math.round(
          (attemptedQuestions / totalQuestions) * 100
        )
      : 0;

  const isLastQuestion =
    totalQuestions > 0 &&
    currentQuestionIndex === totalQuestions - 1;

  // Submit current answer and navigate to next question.
  const handleNextQuestion = async (e) => {
    e.preventDefault();

    if (!currentQuestion || loading) {
      return;
    }

    setLoading(true);

    const answer = localStorage.getItem(
      `selectedAnswer-${currentQuestion.order_no}`
    );

    // Preserve existing final question behaviour.
    if (
      currentQuestion.order_no ===
      questionData[questionData.length - 1]?.order_no
    ) {
      setShowConfirmDialog(true);
      setLoading(false);
      return;
    }

    try {
      const question_id = currentQuestion.id;

      const result = await api.post(
        "/attemptquiz/" + type_id,
        {
          answer,
          question_id,
        }
      );

      if (result.data.status === "Success") {
        toast.success(result.data.data, {
          autoClose: 2000,
        });

        if (answer) {
          setQuestionData((previousData) =>
            previousData.map((question, index) =>
              index === currentQuestionIndex
                ? {
                    ...question,
                    attempted: true,
                    attempted_answer: answer,
                  }
                : question
            )
          );
        }

        setCurrentQuestionIndex(
          (previousIndex) => previousIndex + 1
        );
      }
    } catch (error) {
      if (error.response?.data?.status === "Failed") {
        toast.error(error.response.data.message, {
          autoClose: 2000,
        });
      } else {
        toast.error("Unable to save your answer.", {
          autoClose: 2000,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  // Existing confirmation action.
  const handleConfirm = () => {
    setShowConfirmDialog(false);
    navigate("/thankyou");
  };

  // Continue examination.
  const handleCancel = () => {
    toast.info("You are still on the current question.");
    setShowConfirmDialog(false);
  };

  // Select answer.
  const handleOptionChange = (order_no, option) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [order_no]: option,
    }));

    localStorage.setItem(
      `selectedAnswer-${order_no}`,
      option
    );
  };

  // Previous question.
  const handleBackQuestion = (e) => {
    e.preventDefault();

    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(
        (previousIndex) => previousIndex - 1
      );
    } else {
      alert("No Any Questions.");
    }
  };

  // Navigate to selected question.
  const handleRedirectQuestion = (question) => {
    setCurrentQuestionIndex(question.index - 1);
  };

  return (
    <div className="dce-exam-page">

      <NavBar />

      <Loader visible={loading} />

      <main className="dce-exam-main">

        {/* Examination Progress Banner */}
        <section className="dce-exam-banner">

          <div className="dce-exam-banner-header">

            <div>
              <span className="dce-exam-eyebrow">
                DCE Online Examination
              </span>

              <h1>Examination in progress</h1>

              <p>
                Read each question carefully and select
                the correct answer.
              </p>
            </div>

            <div className="dce-exam-banner-icon">
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect
                  x="5"
                  y="4"
                  width="14"
                  height="18"
                  rx="2"
                />
                <rect
                  x="9"
                  y="2"
                  width="6"
                  height="4"
                  rx="1"
                />
                <path d="M9 11h6M9 15h6M9 19h4" />
              </svg>
            </div>

          </div>

          {/* Progress Bar */}
          <div className="dce-exam-progress">

            <div className="dce-exam-progress-label">

              <span>Examination progress</span>

              <strong>
                {attemptedQuestions} of {totalQuestions}
                {" "}attempted &middot; {progress}%
              </strong>

            </div>

            <div
              className="dce-exam-progress-track"
              role="progressbar"
              aria-label="Examination progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <div
                className="dce-exam-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

          </div>

        </section>

        {/* Examination Layout */}
        <div className="dce-exam-layout">

          {/* Main Question Card */}
          <section className="dce-exam-question-card">

            {currentQuestion ? (
              <form
                className="dce-exam-form"
                onSubmit={handleNextQuestion}
              >

                {/* Question Header */}
                <div className="dce-exam-question-header">

                  <span className="dce-exam-question-number">
                    Question {currentQuestion.index} of{" "}
                    {totalQuestions}
                  </span>

                  <span className="dce-exam-question-type">
                    Single choice
                  </span>

                </div>

                {/* Question Text */}
                <h2
                  id="dce-current-question"
                  className="dce-exam-question-text"
                >
                  {currentQuestion.question}
                </h2>

                <p className="dce-exam-question-hint">
                  Select one answer from the options below.
                </p>

                {/* Answer Options */}
                <div
                  className="dce-exam-options"
                  role="radiogroup"
                  aria-labelledby="dce-current-question"
                >

                  {currentQuestion.answer?.map(
                    (option, index) => {
                      const isSelected =
                        answers[currentQuestion.order_no] ===
                        option.options;

                      return (
                        <label
                          key={`${currentQuestion.id}-${index}`}
                          className={`dce-exam-option ${
                            isSelected
                              ? "dce-exam-option-selected"
                              : ""
                          }`}
                        >

                          <input
                            className="dce-exam-radio"
                            type="radio"
                            name={`question-${currentQuestion.order_no}`}
                            value={option.options}
                            checked={isSelected}
                            onChange={() =>
                              handleOptionChange(
                                currentQuestion.order_no,
                                option.options
                              )
                            }
                          />

                          <span
                            className="dce-exam-option-letter"
                            aria-hidden="true"
                          >
                            {String.fromCharCode(65 + index)}
                          </span>

                          <span className="dce-exam-option-text">
                            {option.options}
                          </span>

                          {isSelected && (
                            <span
                              className="dce-exam-option-check"
                              aria-hidden="true"
                            >
                              <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <circle
                                  cx="12"
                                  cy="12"
                                  r="9"
                                />
                                <path d="m8 12 3 3 5-6" />
                              </svg>
                            </span>
                          )}

                        </label>
                      );
                    }
                  )}

                </div>

                {/* Question Navigation */}
                <div className="dce-exam-question-actions">

                  <button
                    type="button"
                    className="dce-exam-back"
                    onClick={handleBackQuestion}
                    disabled={
                      currentQuestionIndex === 0 || loading
                    }
                  >
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>

                    Back
                  </button>

                  <span className="dce-exam-position">
                    {currentQuestionIndex + 1} /{" "}
                    {totalQuestions}
                  </span>

                  <button
                    type="submit"
                    className="dce-exam-next"
                    disabled={loading}
                  >
                    {isLastQuestion
                      ? "Submit Examination"
                      : "Submit & Next"}

                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>

                  </button>

                </div>

              </form>
            ) : (
              <div className="dce-exam-empty">
                <h2>
                  {loading
                    ? "Loading questions..."
                    : "No questions available"}
                </h2>

                <p>
                  {loading
                    ? "Please wait while we prepare your examination."
                    : "Please contact your institute for assistance."}
                </p>
              </div>
            )}

          </section>

          {/* Right Sidebar */}
          <aside className="dce-exam-sidebar">

            <div className="dce-exam-navigator">

              <div className="dce-exam-navigator-header">

                <div className="dce-exam-navigator-icon">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                  </svg>
                </div>

                <div>
                  <h2>Question Navigator</h2>
                  <p>Jump to any question</p>
                </div>

              </div>

              {/* Examination Statistics */}
              <div className="dce-exam-stats">

                <div className="dce-exam-stat dce-exam-stat-total">
                  <strong>{totalQuestions}</strong>
                  <span>Total</span>
                </div>

                <div className="dce-exam-stat dce-exam-stat-attempted">
                  <strong>{attemptedQuestions}</strong>
                  <span>Attempted</span>
                </div>

                <div className="dce-exam-stat dce-exam-stat-remaining">
                  <strong>{remainingQuestions}</strong>
                  <span>Remaining</span>
                </div>

              </div>

              {/* Question Numbers */}
              <div className="dce-exam-question-grid">

                {questionData.map((question, index) => {
                  const isCurrent =
                    index === currentQuestionIndex;

                  const statusClass = isCurrent
                    ? "dce-exam-grid-current"
                    : question.attempted
                      ? "dce-exam-grid-attempted"
                      : "dce-exam-grid-pending";

                  return (
                    <button
                      key={question.id}
                      type="button"
                      className={`dce-exam-grid-button ${statusClass}`}
                      onClick={() =>
                        handleRedirectQuestion(question)
                      }
                      disabled={loading}
                      aria-current={
                        isCurrent ? "step" : undefined
                      }
                      aria-label={`Question ${index + 1}, ${
                        isCurrent
                          ? "current question"
                          : question.attempted
                            ? "attempted"
                            : "not attempted"
                      }`}
                    >
                      {index + 1}
                    </button>
                  );
                })}

              </div>

              {/* Question Status Legend */}
              <div className="dce-exam-legend">

                <h3>Question status</h3>

                <div className="dce-exam-legend-item">
                  <span className="dce-exam-legend-color dce-exam-grid-current" />
                  <span>Current Question</span>
                </div>

                <div className="dce-exam-legend-item">
                  <span className="dce-exam-legend-color dce-exam-grid-attempted" />
                  <span>Attempted</span>
                </div>

                <div className="dce-exam-legend-item">
                  <span className="dce-exam-legend-color dce-exam-grid-pending" />
                  <span>Not Attempted</span>
                </div>

              </div>

            </div>

            {/* Information Card */}
            <div className="dce-exam-information">

              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5M12 8h.01" />
              </svg>

              <div>
                <h3>Examination tip</h3>

                <p>
                  Review your answers before submitting
                  your examination.
                </p>
              </div>

            </div>

          </aside>

        </div>

      </main>

      {/* Existing Confirmation Dialog */}
      <ConfirmDialog
        isVisible={showConfirmDialog}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />

    </div>
  );
};

export default Exam;
