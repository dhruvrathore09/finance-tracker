import { useState } from "react";
import { Calculator as CalcIcon, Delete } from "lucide-react";

const buttons = [
  ["C", "⌫", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
];

const Calculator = () => {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");

  const handlePress = (val) => {
    if (val === "C") {
      setExpression("");
      setResult("0");
      return;
    }

    if (val === "⌫") {
      const next = expression.slice(0, -1);
      setExpression(next);
      evaluate(next);
      return;
    }

    if (val === "=") {
      evaluate(expression, true);
      return;
    }

    const next = expression + val;
    setExpression(next);
    evaluate(next);
  };

  const evaluate = (expr, isFinal = false) => {
    if (!expr) {
      setResult("0");
      return;
    }
    try {
      const sanitized = expr
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
        .replace(/%/g, "/100");

      // Only allow safe characters — numbers and basic operators
      if (!/^[0-9+\-*/.() ]+$/.test(sanitized)) {
        setResult("Error");
        return;
      }

      // eslint-disable-next-line no-new-func
      const value = Function(`"use strict"; return (${sanitized})`)();

      if (value === undefined || Number.isNaN(value) || !Number.isFinite(value)) {
        setResult("Error");
        return;
      }

      const rounded = Math.round(value * 10000) / 10000;
      setResult(rounded.toString());

      if (isFinal) {
        setExpression(rounded.toString());
      }
    } catch {
      setResult("Error");
    }
  };

  const isOperator = (val) => ["÷", "×", "−", "+", "%"].includes(val);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center">
          <CalcIcon size={16} className="text-primary-600" />
        </div>
        <h2 className="font-heading font-semibold text-ink-900">Quick Calculator</h2>
      </div>

      {/* Display */}
      <div className="bg-gray-50 rounded-xl px-4 py-3 mb-3 text-right">
        <p className="text-xs text-gray-400 h-4 truncate">{expression || " "}</p>
        <p className="font-heading text-2xl font-bold text-ink-900 truncate">{result}</p>
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-4 gap-2 flex-1">
        {buttons.flat().map((btn, i) => {
          const isZero = btn === "0";
          const isEquals = btn === "=";
          const isClear = btn === "C" || btn === "⌫";

          return (
            <button
              key={i}
              onClick={() => handlePress(btn)}
              className={`
                rounded-xl text-sm font-semibold transition-colors flex items-center justify-center py-2.5
                ${isZero ? "col-span-2" : ""}
                ${isEquals ? "bg-brand-gradient text-white hover:opacity-90 col-span-1" : ""}
                ${isOperator(btn) ? "bg-primary-50 text-primary-700 hover:bg-primary-100" : ""}
                ${isClear ? "bg-red-50 text-red-500 hover:bg-red-100" : ""}
                ${!isEquals && !isOperator(btn) && !isClear ? "bg-gray-50 text-ink-800 hover:bg-gray-100" : ""}
              `}
            >
              {btn === "⌫" ? <Delete size={15} /> : btn}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Calculator;