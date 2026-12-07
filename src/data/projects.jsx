export const projects = [
  {
    
  title: "NovaDesk: Agentic RAG Assistant",
  subtitle: "AI assistant for company HR and IT questions",
  description:
    "Employees waste time searching policy documents and logging into separate HR and IT systems, and ordinary chatbots cannot answer because they do not know company data and may invent policies. NovaDesk is an agentic RAG assistant that searches the documents, calls HR and IT APIs through tools, and combines both in one answer, with code-level access control so each employee only sees their own data.",
  problem:
    "Company knowledge is split between long policy documents and live HR and IT systems. Finding one answer means reading documents, logging in to several systems and asking HR or IT repeatedly, while generic chatbots do not know company data and may invent answers.",
  solution:
    "An AI agent that searches documents with a vector database (RAG), calls live APIs through tools, combines both in one reply, protects each user's data in code, and shows every tool it used.",
  features: [
    "Semantic document search with source citations (RAG)",
    "7 tools: documents, leave balance, tickets, ticket creation, date helpers",
    "Multi-step agent reasoning",
    "Honest 'not found' answers instead of invented policies",
    "Per-user security: identity bound in code, ownership checks in the API",
    "Agent steps panel for explainability",
  ],
  tags: ["Python", "LangChain", "RAG", "AI Agents", "ChromaDB", "Groq", "Streamlit"],
  demo: "https://novadesk-agentic-system-dvifsokhstm69tpnxt3h2k.streamlit.app/",
  github: "https://github.com/aliraza0321/novadesk-agentic-system",
  date: "Dec 2026",




  }
    ,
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
    demo:"https://titanic-survival-prediction-ce83x7bptpi9vgn3kgttyy.streamlit.app/",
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
  }
  
];
