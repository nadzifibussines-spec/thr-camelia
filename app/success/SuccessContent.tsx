"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function SuccessContent() {
  const params = useSearchParams();
  const score = params.get("score");
  const [rekening, setRekening] = useState("");

  const handleSubmit = () => {
    const message = `Halo ayang 😚
Aku sudah selesai THR quiz 💖
Score: ${score}/15
Rekening: ${rekening}`;

    const url = `https://wa.me/628819609606?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="quiz-wrapper">
      <div className="quiz-box">

        <h2 className="success-title">Yeyy berhasil 💖</h2>

        <p className="score">Score kamu: {score}/15</p>

        <input
          className="input"
          placeholder="Dana / OVO / Rekening"
          value={rekening}
          onChange={(e) => setRekening(e.target.value)}
        />

        <button className="btn" onClick={handleSubmit}>
          Kirim ke Ayang 💌
        </button>

      </div>
    </div>
  );
}