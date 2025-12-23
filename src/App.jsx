import React, { useState } from "react";
import data from "./data";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

const App = () => {
  const [showInfo, setShowInfo] = useState(false);
  const [questions, setQuestions] = useState(data);
  return (
    <section className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className=" w-full max-w-2xl bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Questions
        </h2>
        <div className="space-y-4">
          {questions.map((question) => {
            const { id, title, info } = question;
            return (
              <div className="border border-gray-200 rounded-lg p-4" key={id}>
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-gray-700">{title}</h2>
                  <button
                    className="text-indigo-600 text-xl cursor-pointer"
                    onClick={() => setShowInfo(showInfo === id ? null : id)}
                    type="button"
                  >
                    {showInfo === id ? <AiOutlineMinus /> : <AiOutlinePlus />}
                  </button>
                </div>
                {showInfo === id && (
                  <p className="mt-3 text-gray-600 leading-relaxed">{info}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default App;
