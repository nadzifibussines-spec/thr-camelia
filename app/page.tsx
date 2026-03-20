"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

type Ripple = {
  x: number;
  y: number;
  id: number;
};

export default function Home() {
  const [stage, setStage] = useState("opening");
  const [showName, setShowName] = useState(false);

  const [index, setIndex] = useState(0);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);

  const [target, setTarget] = useState(0);
  const [catchScore, setCatchScore] = useState(0);

  const messages = [
    "Minal aidzin wal faidzin, mohon maaf lahir dan batin ya sayang... 🤍",
    "Camelia Medina... akhir-akhir ini kita sering banget berantem, dan jujur itu bikin aku kepikiran terus setiap hari.",
    "Kadang aku mikir... apa aku terlalu egois? apa aku kurang ngerti kamu?",
    "I know I haven’t been the best version of myself lately, dan itu bener-bener aku sadari.",
    "Kadang aku terlalu keras kepala, kadang aku ngomong tanpa mikir perasaan kamu.",
    "And for that... I'm really, really sorry.",
    "Aku nggak mau hubungan ini rusak cuma karena hal-hal yang harusnya bisa kita lewatin bareng.",
    "Because honestly... you mean so much to me, lebih dari yang bisa aku jelasin pake kata-kata.",
    "Kamu itu bukan cuma pasangan aku... kamu itu rumah buat aku.",
    "Tempat aku cerita, tempat aku pulang, tempat aku ngerasa tenang.",
    "Even when we fight... deep inside, I still choose you.",
    "Aku mau kita jadi lebih baik, lebih sabar, dan lebih ngerti satu sama lain.",
    "Let’s fix this... pelan-pelan, bareng-bareng 🤍"
  ];

  // 🎬 OPENING
  useEffect(() => {
    if (stage !== "opening") return;

    const t1 = setTimeout(() => setShowName(true), 1500);
    const t2 = setTimeout(() => setStage("story"), 4000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [stage]);

  // 🎵 MUSIC FADE (FIXED 🔥)
  useEffect(() => {
    const audio = document.querySelector("audio") as HTMLAudioElement | null;
    if (!audio) return;

    audio.volume = 0;

    let vol = 0;
    const fade = setInterval(() => {
      vol = Math.min(vol + 0.05, 1); // 🔥 FIX DI SINI
      audio.volume = vol;

      if (vol >= 1) {
        clearInterval(fade);
      }
    }, 200);

    return () => clearInterval(fade);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    const x = e.clientX;
    const y = e.clientY;

    const newRipple: Ripple = { x, y, id: Date.now() };
    setRipples((prev) => [...prev, newRipple]);

    setTimeout(() => {
      setRipples((prev) => prev.filter(r => r.id !== newRipple.id));
    }, 600);

    if (stage === "story") {
      if (index < messages.length - 1) {
        setIndex(index + 1);
      } else {
        setStage("choice");
      }
    }
  };

  // ⏱ TIMER GAME 1
  useEffect(() => {
    if (stage !== "game1") return;

    if (timeLeft <= 0) {
      const t = setTimeout(() => setStage("game2"), 300);
      return () => clearTimeout(t);
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [stage, timeLeft]);

  // 🎯 RANDOM GAME 2
  useEffect(() => {
    if (stage !== "game2") return;

    const interval = setInterval(() => {
      setTarget(Math.floor(Math.random() * 3));
    }, 800);

    return () => clearInterval(interval);
  }, [stage]);

  return (
    <main onClick={handleClick} className="main-container">

      {/* MUSIC */}
      <audio autoPlay loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {/* RIPPLE */}
      {ripples.map(r => (
        <span key={r.id} className="ripple" style={{ left: r.x, top: r.y }} />
      ))}

      {/* OPENING */}
      {stage === "opening" && (
        <div className="opening">
          <h1 className="moon">🌙</h1>
          {showName && (
            <h2 className="fade-name">Camelia Medina 💖</h2>
          )}
        </div>
      )}

      {/* STORY */}
      {stage === "story" && (
        <div className="message fade-up">
          {messages[index]}
        </div>
      )}

      {/* CHOICE */}
      {stage === "choice" && (
        <div className="choice fade-up">
          <p>Masih mau sama aku? 🥺</p>

          <button className="btn" onClick={(e) => {
            e.stopPropagation();
            setStage("game1");
          }}>
            Iya 💖
          </button>

          <button className="btn" onClick={(e) => {
            e.stopPropagation();
            alert("yah jangan gitu 😭");
          }}>
            Engga 😡
          </button>
        </div>
      )}

      {/* GAME 1 */}
      {stage === "game1" && (
        <div className="game fade-up">
          <p>Tap love sebanyak mungkin! 💖</p>
          <p>{timeLeft}s</p>
          <p>{score}</p>

          <button className="love-btn" onClick={(e) => {
            e.stopPropagation();
            setScore(score + 1);
          }}>
            💖
          </button>
        </div>
      )}

      {/* GAME 2 */}
      {stage === "game2" && (
        <div className="game fade-up">
          <p>Pilih hati yang benar 💖</p>

          {[0,1,2].map(i => (
            <button
              key={i}
              className="love-btn"
              onClick={(e) => {
                e.stopPropagation();
                if (i === target) setStage("game3");
                else alert("salah 😆");
              }}
            >
              💖
            </button>
          ))}
        </div>
      )}

      {/* GAME 3 */}
      {stage === "game3" && (
        <div className="game">
          <p>Tangkap love 💖</p>
          <p>{catchScore}/10</p>

          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="falling-heart"
              onClick={(e) => {
                e.stopPropagation();
                const newScore = catchScore + 1;
                setCatchScore(newScore);
                if (newScore >= 10) setStage("final");
              }}
            >
              💖
            </span>
          ))}
        </div>
      )}

      {/* FINAL */}
      {stage === "final" && (
        <div className="fade-up">
          <div className="message glow-text">
            I love you, more than you know... always 🤍
          </div>

          <Link href="/quiz">
            <button className="btn mt-6">Claim THR 💸</button>
          </Link>
        </div>
      )}
    </main>
  );
}