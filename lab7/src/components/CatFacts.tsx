import React from "react";
import { useAppStore } from "../store";

const CatFacts: React.FC = () => {
  const { catFacts } = useAppStore();

  return (
    <section className="section active">
      <h1>Интересные факты о кошках</h1>
      <div className="result">
        {catFacts.length > 0 ? (
          catFacts.map((item, index) => (
            <div key={index} className="card">
              <p>
                <strong>#{index + 1}:</strong> {item.fact}
              </p>
            </div>
          ))
        ) : (
          <p>Нет данных</p>
        )}
      </div>
    </section>
  );
};

export default CatFacts;
