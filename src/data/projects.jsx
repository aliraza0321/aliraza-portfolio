export const projects = [
  {
    title: "BookMind: Document Q&A Assistant with RAG",
    subtitle: "AI assistant for students to chat with their textbooks",
    description:
      "An AI study assistant that answers questions from uploaded PDF textbooks with page citations and chapter filters, generates chapter and whole-book summaries, and creates auto-graded MCQs or short-answer quizzes with a crash-safe index for large books.",
    problem:
      "Students waste hours searching textbooks page by page, and general chatbots can invent answers not found in the material.",
    solution:
      "Uses Retrieval-Augmented Generation so answers come from the uploaded PDF with page citations, chapter filters, summaries, auto-graded quizzes, and refusals when coverage is missing.",
    tags: ["Python", "RAG", "LangChain", "Groq", "ChromaDB", "Streamlit", "Pydantic", "pypdf"],
    github: "https://github.com/aliraza0321/bookmind-q-a-assistant",
    demo: "https://bookmind-q-a-assistant-ljd45d9szn6jyjdmj5fyee.streamlit.app/",
  },
  {
    title: "NovaDesk: Agentic RAG Assistant",
    subtitle: "AI assistant for company HR and IT questions",
    description:
      "An agentic RAG assistant for company HR and IT workflows that searches policy documents with source citations, calls live tools for leave balances and tickets with code-level access control, and displays agent reasoning steps.",
    problem:
      "Company knowledge is split across policy documents and live HR/IT systems, forcing repeated lookups while generic chatbots lack internal data and risk inventing policies.",
    solution:
      "Combines vector search over documents with live HR and IT API tools, per-user code-level access control, honest 'not found' responses, and visible agent reasoning steps.",
    tags: ["Python", "LangChain", "RAG", "AI Agents", "ChromaDB", "Groq", "Streamlit"],
    github: "https://github.com/aliraza0321/novadesk-agentic-system",
    demo: "https://novadesk-agentic-system-dvifsokhstm69tpnxt3h2k.streamlit.app/",
  },
  {
    title: "Emotion Detection System",
    description:
      "A real-time facial emotion recognition system built with a convolutional neural network trained on the FER2013 dataset. Classifies live webcam input into seven emotional states with a confidence score, deployed as an interactive web application.",
    tags: ["Python", "TensorFlow", "CNN", "Streamlit"],
    github: "https://github.com/aliraza0321",
    demo: "https://emotion-detection-system-pryamhevxcxvxkfj97sl6p.streamlit.app/",
  },
  {
    title: "Spam Detection System",
    description:
      "A text classification system that distinguishes spam from legitimate SMS and email messages using natural language processing and a trained scikit-learn model.",
    tags: ["Python", "Scikit-Learn", "NLP"],
    github: "https://github.com/aliraza0321",
    demo: "https://spam-checker-sms-email-nos9om7vwprsinzjgmlbgt.streamlit.app/",
  },
  {
    title: "Employee Management App",
    description:
      "A responsive employee management interface supporting full CRUD operations, built with vanilla JavaScript and designed for clarity and ease of use across devices.",
    tags: ["JavaScript", "CRUD", "Responsive Design"],
    github: "https://github.com/aliraza0321",
    demo: "https://employee-management-app-orpin-seven.vercel.app/",
  },
  {
    title: "Titanic Survival Prediction",
    description:
      "A predictive model that estimates the survival probability of passengers aboard the Titanic, utilizing historical data and machine learning classification algorithms to analyze factors influencing survival rates.",
    tags: ["Python", "Scikit-Learn", "Pandas", "Classification"],
    github: "https://github.com/aliraza0321/titanic-survival-prediction",
    demo: "https://titanic-survival-prediction-ce83x7bptpi9vgn3kgttyy.streamlit.app/",
  },
  {
    title: "Receipt Calculator App",
    description:
      "A billing and receipt generation tool that automates itemized calculations, built with JavaScript for fast, dependency-free client-side processing.",
    tags: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/aliraza0321",
    demo: "https://receipt-bill-calculator-app.vercel.app/",
  },
  {
    title: "MediFlow System",
    description:
      "A full-stack web application designed to streamline and digitize hospital operations. It manages patient records, scheduling appointments, handling prescriptions, managing hospital staff, and tracking medicine inventory.",
    tags: ["Full Stack", "Hospital Management", "Database", "Web App"],
    github: "https://github.com/aliraza0321/Mediflow-system",
    demo: "",
  },
  {
    title: "Hostel Booking Cancellation Prediction",
    description:
      "A machine learning model that predicts the likelihood of hostel booking cancellations from historical booking data, applying feature engineering and classification techniques to support data-driven decision-making.",
    tags: ["Python", "Scikit-Learn", "Pandas", "Classification"],
    github: "https://github.com/aliraza0321/hotel-booking-cancellation-prediction",
    demo: "",
  },
];
