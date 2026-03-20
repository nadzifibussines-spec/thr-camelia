"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Question = {
  q: string;
  options: string[];
  answer: string;
};

const questions: Question[] = [
  { q: "Kalau lagi bete biasanya pengen apa?", options: ["Makan", "Tidur", "Chat aku", "Nonton"], answer: "Chat aku" },
  { q: "Kalau lagi laper paling enak makan apa?", options: ["Ayam", "Mie", "Seblak", "Apa aja asal sama aku"], answer: "Apa aja asal sama aku" },
  { q: "Kalau lagi sedih pengen diapain?", options: ["Didiemin", "Ditinggal", "Dipeluk", "Dimarahin"], answer: "Dipeluk" },
  { q: "Siapa yang paling sering badmood?", options: ["Aku", "Aku banget", "Ya aku lah", "Jelas aku"], answer: "Aku" },
  { q: "Kalau kita berantem harus gimana?", options: ["Diam", "Egois", "Saling ngerti", "Mutusin"], answer: "Saling ngerti" },
  { q: "Kalau aku ga ada kamu bakal?", options: ["Biasa aja", "Sedih", "Bodoamat", "Cari aku"], answer: "Cari aku" },
  { q: "Siapa yang harus lebih sabar?", options: ["Aku", "Kamu", "Kita berdua", "Ga tau"], answer: "Kita berdua" },
  { q: "Kalau lagi kangen biasanya?", options: ["Chat", "Call", "Meet", "Nangis"], answer: "Meet" },
  { q: "Apa yang paling penting di hubungan?", options: ["Uang", "Ego", "Komunikasi", "Drama"], answer: "Komunikasi" },
  { q: "Kamu sayang aku ga?", options: ["Engga", "Dikit", "Banget", "Banget banget"], answer: "Banget banget" },
  { q: "Kalau aku nyebelin harus?", options: ["Marah", "Ninggalin", "Ngertiin", "Blok"], answer: "Ngertiin" },
  { q: "Kalau kita capek harus?", options: ["Putus", "Jauh", "Bicarakan baik baik", "Berantem"], answer: "Bicarakan baik baik" },
  { q: "Hubungan kita harus?", options: ["Main-main", "Serius", "Toxic", "Random"], answer: "Serius" },
  { q: "Aku itu buat kamu?", options: ["Biasa aja", "Temen", "Pasangan", "Ga tau"], answer: "Orang penting" },
  { q: "Terakhir... kamu masih mau sama aku?", options: ["Engga", "Ragu", "Iya", "Iya banget"], answer: "Iya banget" }
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const router = useRouter();

  const handleAnswer = (opt: string) => {
    if (selected) return;

    setSelected(opt);

    const isCorrect = opt === questions[current].answer;
    const newScore = score + (isCorrect ? 1 : 0);

    if (isCorrect) setScore(newScore);

    setTimeout(() => {
      setSelected(null);

      if (current + 1 < questions.length) {
        setCurrent((prev) => prev + 1);
      } else {
        router.push(`/success?score=${newScore}`);
      }
    }, 700);
  };

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="quiz-wrapper">
      <div className="quiz-box">

        <div className="top-bar">
          <span>{current + 1}/{questions.length}</span>
          <span>💖</span>
        </div>

        <div className="progress">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <h2 className="question">{questions[current].q}</h2>

        <div className="options">
          {questions[current].options.map((opt, i) => {
            let cls = "option";

            if (selected) {
              if (opt === questions[current].answer) cls += " correct";
              else if (opt === selected) cls += " wrong";
            }

            return (
              <button key={i} className={cls} onClick={() => handleAnswer(opt)}>
                {opt}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}