"use client";

import { useState } from "react";

export type Step = {
  action: string;
  result: string;
  detail: string;
  records: [string, string][];
};

export default function Workflow({ steps, example }: { steps: Step[]; example: string }) {
  const [index, select] = useState(0);
  const step = steps[index];

  return (
    <section id="example" className="walkthrough">
      <div className="shell section">
        <p className="eyebrow">Interactive concept · Sample data</p>
        <h2>{example}</h2>
        <div className="step-controls" role="group" aria-label="Choose a step">
          {steps.map(({ action }, i) => (
            <button key={action} type="button" aria-pressed={i === index} onClick={() => select(i)}>
              <span aria-hidden="true">0{i + 1}</span> {action}
            </button>
          ))}
        </div>
        <div className="step-result" aria-live="polite" aria-atomic="true">
          <div>
            <h3>{step.result}</h3>
            <p>{step.detail}</p>
          </div>
          <dl>
            {step.records.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
