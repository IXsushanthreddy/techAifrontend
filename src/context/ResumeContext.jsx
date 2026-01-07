import { createContext, useState } from "react";

export const ResumeContext = createContext();

export const ResumeProvider = ({ children }) => {
  const [resumeContent, setResumeContent] = useState("");

  return (
    <ResumeContext.Provider
      value={{ resumeContent, setResumeContent }}
    >
      {children}
    </ResumeContext.Provider>
  );
};
