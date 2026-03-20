"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function Success() {
  const params = useSearchParams();
  const score = Number(params.get("score"));
  const [rekening, setRekening] = useState("");

  // 💰 THR SYSTEM
  let thr = 50000;
  if (score >= 12) thr = 100000;
  else if (score >= 8) thr = 75000;

  const handleSubmit = () => {
    const message = `Halo ayang 😚
Aku sudah selesai THR quiz 💖

Score: ${score}/15
THR: Rp${thr}

Rekening: ${rekening}`;

    const url = `https://wa.me/628819609606?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="quiz-wrapper">
      <div className="quiz-box">

        <h2 className="success-title">Yeyy berhasil 💖</h2>

        <p className="score">Score kamu: {score}/15</p>

        <h3>🎁 THR kamu: Rp{thr.toLocaleString()}</h3>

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