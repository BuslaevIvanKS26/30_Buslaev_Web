import React, { useState } from "react";
import { useAppStore } from "../store";
import type { Joke } from "../types";

const Advice: React.FC = () => {
  const { currentAdvice, currentJoke, setCurrentAdvice, setCurrentJoke } =
    useAppStore();
  const [localLoading, setLocalLoading] = useState(false);

  const fetchAdvice = async () => {
    setLocalLoading(true);
    try {
      const res = await fetch("https://api.adviceslip.com/advice");
      const data = await res.json();
      setCurrentAdvice(data.slip.advice);
    } catch (e) {
      console.error(e);
    } finally {
      setLocalLoading(false);
    }
  };

  const fetchJoke = async () => {
    setLocalLoading(true);
    try {
      const res = await fetch(
        "https://official-joke-api.appspot.com/random_joke",
      );
      const jokeData: Joke = await res.json();
      setCurrentJoke(jokeData);
    } catch (e) {
      console.error(e);
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <section className="section active">
      <h1>Советы и шутки</h1>
      <div className="controls">
        <button
          onClick={fetchAdvice}
          disabled={localLoading}
          className="btn btn-primary"
        >
          Получить совет
        </button>
        <button
          onClick={fetchJoke}
          disabled={localLoading}
          className="btn btn-secondary"
        >
          Получить шутку
        </button>
      </div>

      <div className="result">
        {localLoading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Загрузка...</p>
          </div>
        )}

        {currentAdvice && !localLoading && (
          <div className="card">
            <h3>Совет дня</h3>
            <p>{currentAdvice}</p>
          </div>
        )}

        {currentJoke && !localLoading && (
          <div className="card">
            <h3>Шутка</h3>
            <p>
              <strong>{currentJoke.setup}</strong>
            </p>
            <p
              style={{
                color: "#667eea",
                fontWeight: "bold",
                marginTop: "10px",
              }}
            >
              {currentJoke.punchline}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Advice;
