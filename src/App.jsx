import { useState, useEffect, useRef } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:ital,wght@0,400;0,500;1,400&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #0a0a0f;
    min-height: 100vh;
    overflow-x: hidden;
  }

  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }

  /* === ANIMATED BG BLOBS === */
  .blob {
    position: fixed;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.18;
    pointer-events: none;
    z-index: 0;
    animation: blobFloat 8s ease-in-out infinite;
  }
  .blob-1 { width: 500px; height: 500px; background: #ff6b6b; top: -120px; left: -120px; animation-delay: 0s; }
  .blob-2 { width: 400px; height: 400px; background: #a78bfa; bottom: -100px; right: -80px; animation-delay: 2.5s; }
  .blob-3 { width: 300px; height: 300px; background: #34d399; top: 40%; left: 50%; animation-delay: 5s; }

  @keyframes blobFloat {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(20px, -30px) scale(1.05); }
    66% { transform: translate(-15px, 20px) scale(0.97); }
  }

  /* === PARTICLE STARS === */
  .particle {
    position: fixed;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    animation: twinkle var(--dur) ease-in-out infinite;
  }
  @keyframes twinkle {
    0%, 100% { opacity: 0.1; transform: scale(1); }
    50% { opacity: 0.7; transform: scale(1.4); }
  }

  /* === CONTENT === */
  .content {
    position: relative;
    z-index: 10;
    width: 100%;
    max-width: 680px;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    align-items: center; 
    text-align: center;   
    margin: 0 auto;     
  }

  /* === SPLASH === */
  .splash-wrapper { animation: fadeUp 0.8s ease both; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }

  .badge {
    display: inline-block;
    background: rgba(167,139,250,0.15);
    border: 1px solid rgba(167,139,250,0.4);
    color: #a78bfa;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    padding: 6px 18px;
    border-radius: 999px;
    margin-bottom: 2rem;
    animation: fadeUp 0.8s 0.1s ease both;
  }

  .splash-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2.8rem, 8vw, 5rem);
    font-weight: 800;
    line-height: 1.05;
    color: #ffffff;
    margin-bottom: 1.2rem;
    animation: fadeUp 0.8s 0.2s ease both;
  }

  .splash-title span {
    background: linear-gradient(135deg, #ff6b6b, #fbbf24, #a78bfa);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .splash-sub {
    font-size: 1.05rem;
    color: rgba(255,255,255,0.5);
    max-width: 420px;
    line-height: 1.7;
    margin-bottom: 2.5rem;
    animation: fadeUp 0.8s 0.3s ease both;
  }

  .hearts {
    font-size: 1.4rem;
    margin-bottom: 2.5rem;
    animation: fadeUp 0.8s 0.35s ease both;
    letter-spacing: 0.3rem;
  }

  .btn-primary {
    background: linear-gradient(135deg, #ff6b6b, #a78bfa);
    color: #fff;
    border: none;
    padding: 1rem 2.5rem;
    border-radius: 999px;
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
    letter-spacing: 0.05em;
    transition: transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 0 40px rgba(255,107,107,0.25);
    animation: fadeUp 0.8s 0.5s ease both;
  }
  .btn-primary:hover { transform: translateY(-3px) scale(1.03); box-shadow: 0 0 60px rgba(255,107,107,0.4); }
  .btn-primary:active { transform: scale(0.97); }

  /* floating emoji around splash */
  .floatie {
    position: fixed;
    font-size: 1.8rem;
    pointer-events: none;
    z-index: 5;
    animation: floatAround var(--fdur) ease-in-out infinite;
    opacity: 0.6;
  }
  @keyframes floatAround {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-18px) rotate(8deg); }
  }

  /* === QUESTION SCREEN === */
  .q-screen { animation: fadeUp 0.6s ease both; }

  .q-label {
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.35);
    margin-bottom: 1.2rem;
  }

  .q-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(1.8rem, 5vw, 2.8rem);
    font-weight: 800;
    color: #fff;
    line-height: 1.15;
    margin-bottom: 0.6rem;
  }

  .q-sub {
    font-size: 0.95rem;
    color: rgba(255,255,255,0.4);
    margin-bottom: 2.5rem;
    font-style: italic;
  }

  .options-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.9rem;
    width: 100%;
  }

  .option-btn {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.1);
    color: rgba(255,255,255,0.85);
    padding: 1.1rem 1rem;
    border-radius: 16px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.25s;
    text-align: left;
    line-height: 1.5;
    backdrop-filter: blur(4px);
  }
  .option-btn:hover {
    background: rgba(255,255,255,0.09);
    border-color: rgba(167,139,250,0.5);
    transform: translateY(-3px);
    box-shadow: 0 8px 30px rgba(0,0,0,0.2);
  }
  .option-btn .opt-emoji { display: block; font-size: 1.5rem; margin-bottom: 0.4rem; }
  .option-btn .opt-text { display: block; font-weight: 500; color: #fff; font-size: 0.88rem; }
  .option-btn .opt-sub { display: block; font-size: 0.78rem; color: rgba(255,255,255,0.35); margin-top: 2px; }

  /* staggered entry */
  .option-btn:nth-child(1) { animation: fadeUp 0.5s 0.05s ease both; }
  .option-btn:nth-child(2) { animation: fadeUp 0.5s 0.1s ease both; }
  .option-btn:nth-child(3) { animation: fadeUp 0.5s 0.15s ease both; }
  .option-btn:nth-child(4) { animation: fadeUp 0.5s 0.2s ease both; }
  .option-btn:nth-child(5) { animation: fadeUp 0.5s 0.25s ease both; }

  /* === RESPONSE SCREEN === */
  .res-screen { animation: fadeUp 0.6s ease both; }

  .res-tag {
    display: inline-block;
    padding: 6px 18px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-bottom: 1.5rem;
    position: relative;
    z-index: 5;
    clear: both;
  }

  .res-big {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2rem, 6vw, 3.2rem);
    font-weight: 800;
    color: #fff;
    line-height: 1.1;
    margin-bottom: 1.4rem;
  }

  .res-big .hl {
    display: inline-block;
    padding: 0 4px;
    border-radius: 6px;
  }

  .res-body {
    font-size: 1.05rem;
    color: rgba(255,255,255,0.6);
    line-height: 1.8;
    max-width: 500px;
    margin: 0 auto 2rem auto;
    text-align: center;
  }

  .res-body strong { color: rgba(255,255,255,0.9); }

  .quote-card {
    background: rgba(255,255,255,0.05);
    border-left: 3px solid;
    border-radius: 0 12px 12px 0;
    padding: 1rem 1.4rem;
    text-align: center; 
    font-style: italic;
    font-size: 0.95rem;
    color: rgba(255,255,255,0.55);
    width: 100%;
    max-width: 450px; 
    margin: 0 auto 2rem auto; 
  }

  .confetti-piece {
    position: fixed;
    width: 8px;
    height: 8px;
    border-radius: 2px;
    pointer-events: none;
    z-index: 20;
    animation: confettiFall var(--cfDur) ease-in forwards;
  }
  @keyframes confettiFall {
    0% { transform: translateY(var(--startY)) translateX(0) rotate(0deg); opacity: 1; }
    100% { transform: translateY(calc(var(--startY) + 100vh)) translateX(var(--drift)) rotate(720deg); opacity: 0; }
  }

  .res-footer {
    font-size: 0.82rem;
    color: rgba(255,255,255,0.25);
    margin-top: 0.5rem;
  }

  .btn-ghost {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.2);
    color: rgba(255,255,255,0.5);
    padding: 0.7rem 1.8rem;
    border-radius: 999px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.88rem;
    cursor: pointer;
    transition: all 0.2s;
    margin-top: 1rem;
  }
  .btn-ghost:hover { border-color: rgba(255,255,255,0.4); color: #fff; }

  /* pulse ring */
  @keyframes pulse-ring {
    0% { transform: scale(0.8); opacity: 0.8; }
    100% { transform: scale(1.5); opacity: 0; }
  }
  .pulse-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 3.5rem;
  }
  .pulse-ring {
    position: absolute;
    width: 80px; height: 80px;
    border-radius: 50%;
    border: 2px solid;
    animation: pulse-ring 1.5s ease-out infinite;
  }
  .pulse-ring:nth-child(2) { animation-delay: 0.5s; }
  .pulse-icon { font-size: 2.2rem; position: relative; z-index: 2; }

  @keyframes bounce-in {
    0% { transform: scale(0.3); opacity: 0; }
    50% { transform: scale(1.08); }
    100% { transform: scale(1); opacity: 1; }
  }
  .bounce-in { animation: bounce-in 0.6s 0.2s ease both; }

  @media (max-width: 480px) {
    .options-grid { grid-template-columns: 1fr; }
    .splash-title { font-size: 2.5rem; }
  }
`;

const RESPONSES = {
  give_up: {
    tag: "hey listen up",
    tagColor: { bg: "rgba(255,107,107,0.2)", color: "#ff6b6b", border: "rgba(255,107,107,0.4)" },
    pulseColor: "#ff6b6b",
    icon: "🔥",
    headline: <>DON'T YOU <span className="hl" style={{background:"rgba(255,107,107,0.25)",color:"#ff9b9b"}}>DARE</span> GIVE UP, BITCH!</>,
    body: <>Listen to me. You’re working too hard and you've come too far to let some temporary bullshit stop you. Study hard, work harder, and remember <strong>we will always be here</strong> even in the hardest times. You are built for this. Now take a breath and get back in the game. Hahaha love you!</>,
    quote: "Quitting is a permanent solution to a temporary problem. Don't do it.",
    confetti: true,
  },
  exhausted: {
    tag: "take a break, bestie",
    tagColor: { bg: "rgba(167,139,250,0.2)", color: "#a78bfa", border: "rgba(167,139,250,0.4)" },
    pulseColor: "#a78bfa",
    icon: "🌙",
    headline: <>Resting is NOT<br/><span className="hl" style={{background:"rgba(167,139,250,0.2)",color:"#c4b5fd"}}>quitting.</span></>,
    body: <>Your brain is fried because <strong>you've been giving it 110%.</strong> That’s not weakness—it’s proof you're a beast. Go take a nap, eat something that isn't instant ramen, and turn off your brain for a second. <strong>We’ll be right here</strong> when you wake up. You aren't falling behind, you're just refueling for the win. Hahaha now go sleep!</>,
    quote: "Even the sun sets to rise brighter. Rest, then rise.",
    confetti: false,
  },
  cant_do_it: {
    tag: "oh yes you can",
    tagColor: { bg: "rgba(52,211,153,0.15)", color: "#34d399", border: "rgba(52,211,153,0.4)" },
    pulseColor: "#34d399",
    icon: "💪",
    headline: <>You. <span className="hl" style={{background:"rgba(52,211,153,0.15)",color:"#6ee7b7"}}>Can.</span> Do. This.</>,
    body: <>I know the self-doubt is loud right now, but it’s literally lying to you. We've seen you pull off miracles before, so don't act like you aren't <strong>that person.</strong> The version of you that thinks you'll fail is a hater. <strong>We believe in you</strong> even when you don't. Messy, tired, and stressed—you’re still a legend in our eyes. Get it done!</>,
    quote: "The fact that you're still trying makes you stronger than you know.",
    confetti: true,
  },
  everything_hard: {
    tag: "we’re in the trenches with you",
    tagColor: { bg: "rgba(251,191,36,0.15)", color: "#fbbf24", border: "rgba(251,191,36,0.4)" },
    pulseColor: "#fbbf24",
    icon: "✨",
    headline: <>Hard things are hard.<br/><span className="hl" style={{background:"rgba(251,191,36,0.15)",color:"#fcd34d"}}>That's the point.</span></>,
    body: <>If it was easy, everyone would do it. But it's hard, and <strong>you’re doing it anyway.</strong> That’s the difference. Every mental breakdown and "I can't do this" text is just part of the plot. <strong>We aren't going anywhere.</strong> Hard times, ugly cries, 2am study sessions—we're in this together. Always. Hahaha we got you!</>,
    quote: "The mountain is hard to climb, but the view at the top is worth every step.",
    confetti: false,
  },
  doing_okay: {
    tag: "main character energy",
    tagColor: { bg: "rgba(255,107,107,0.15)", color: "#fb923c", border: "rgba(251,146,60,0.4)" },
    pulseColor: "#fb923c",
    icon: "🎉",
    headline: <>YOU'RE DOING <span className="hl" style={{background:"rgba(251,146,60,0.2)",color:"#fdba74"}}>amazing</span> and we're obsessed</>,
    body: <>Look at you, absolutely <strong>KILLING IT.</strong> Staying "okay" when life is chaotic is actually a superpower. Don't stop now—keep that same energy and keep making us proud. <strong>Your crew is right here</strong> celebrating every win with you, no matter how small. Hahaha keep being the icon you are! ❤️</>,
    quote: "You are the energy you've been looking for. Keep shining.",
    confetti: true,
  },
};

const OPTIONS = [
  { id: "give_up", emoji: "😮‍💨", text: "I want to give up", sub: "it's getting too much" },
  { id: "exhausted", emoji: "😴", text: "I'm exhausted", sub: "physically and mentally drained" },
  { id: "cant_do_it", emoji: "😟", text: "I don't think I can do it", sub: "self-doubt is hitting hard" },
  { id: "everything_hard", emoji: "🌧️", text: "Everything feels hard", sub: "nothing seems to go right" },
  { id: "doing_okay", emoji: "🙂", text: "I'm actually okay!", sub: "just need a little boost" },
];

const FLOATIES = [
  { emoji: "⭐", top: "8%", left: "6%", dur: "5s" },
  { emoji: "💫", top: "15%", right: "8%", dur: "6.5s" },
  { emoji: "🌙", top: "72%", left: "4%", dur: "7s" },
  { emoji: "✨", top: "80%", right: "5%", dur: "4.5s" },
  { emoji: "💛", top: "45%", left: "2%", dur: "8s" },
  { emoji: "🌟", top: "35%", right: "3%", dur: "5.5s" },
];

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  size: Math.random() * 3 + 1.5,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  color: ["#a78bfa","#ff6b6b","#34d399","#fbbf24","#60a5fa"][Math.floor(Math.random() * 5)],
  dur: `${Math.random() * 3 + 2}s`,
  delay: `${Math.random() * 3}s`,
}));

function Confetti() {
  const pieces = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    color: ["#ff6b6b","#a78bfa","#fbbf24","#34d399","#60a5fa","#f472b6"][Math.floor(Math.random() * 6)],
    dur: `${Math.random() * 1.5 + 1.5}s`,
    drift: `${(Math.random() - 0.5) * 200}px`,
    delay: `${Math.random() * 0.8}s`,
    startY: `-${Math.random() * 50 + 20}px`,
  }));
  return <>
    {pieces.map(p => (
      <div key={p.id} className="confetti-piece" style={{
        left: p.left,
        background: p.color,
        "--cfDur": p.dur,
        "--drift": p.drift,
        "--startY": p.startY,
        animationDelay: p.delay,
        borderRadius: Math.random() > 0.5 ? "50%" : "2px",
      }} />
    ))}
  </>;
}

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [chosen, setChosen] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  function handleOption(id) {
    setChosen(id);
    setScreen("response");
    if (RESPONSES[id].confetti) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }

  function reset() {
    setChosen(null);
    setScreen("question");
    setShowConfetti(false);
  }

  const res = chosen ? RESPONSES[chosen] : null;

  return (
    <>
      <style>{style}</style>
      <div className="app">
        {/* background blobs */}
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        {/* particles */}
        {PARTICLES.map(p => (
          <div key={p.id} className="particle" style={{
            width: p.size, height: p.size,
            top: p.top, left: p.left,
            background: p.color,
            "--dur": p.dur,
            animationDelay: p.delay,
          }} />
        ))}

        {/* floating emoji */}
        {FLOATIES.map((f, i) => (
          <div key={i} className="floatie" style={{
            top: f.top, left: f.left, right: f.right,
            "--fdur": f.dur,
            animationDelay: `${i * 0.7}s`,
          }}>{f.emoji}</div>
        ))}

        {showConfetti && <Confetti />}

        <div className="content">

          {/* === SPLASH === */}
          {screen === "splash" && (
            <div className="splash-wrapper">
              <div className="badge">✦ for my favorite people ✦</div>
              {/* Headline and subtext removed */}
              <div className="hearts">💛 🧡 ❤️ 💜 💙</div>
              <button className="btn-primary" onClick={() => setScreen("question")}>
                Open this, bestie →
              </button>
            </div>
          )}

          {/* === QUESTION === */}
          {screen === "question" && (
            <div className="q-screen" key="q">
              <p className="q-label">✦ From Meeee!!! ✦</p>
              <h2 className="q-title">Hey — what's going on with you?</h2>
              <p className="q-sub">✦ Quick Check-In ✦</p>
              <div className="options-grid">
                {OPTIONS.map(o => (
                  <button key={o.id} className="option-btn" onClick={() => handleOption(o.id)}>
                    <span className="opt-emoji">{o.emoji}</span>
                    <span className="opt-text">{o.text}</span>
                    <span className="opt-sub">{o.sub}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* === RESPONSE === */}
          {screen === "response" && res && (
            <div className="res-screen" key="r">
              <div className="pulse-wrapper bounce-in">
                <div className="pulse-ring" style={{ borderColor: res.pulseColor }} />
                <div className="pulse-ring" style={{ borderColor: res.pulseColor, animationDelay: "0.5s" }} />
                <div className="pulse-icon">{res.icon}</div>
              </div>

              <span className="res-tag" style={{
                background: res.tagColor.bg,
                color: res.tagColor.color,
                border: `1px solid ${res.tagColor.border}`,
              }}>{res.tag}</span>

              <h2 className="res-big">{res.headline}</h2>

              <p className="res-body">{res.body}</p>

              <div className="quote-card" style={{ borderColor: res.pulseColor }}>
                "{res.quote}"
              </div>

              <button className="btn-primary" onClick={reset} style={{ marginBottom: "0.6rem" }}>
                ← Ask again
              </button>
              <p className="res-footer">Sent With Love 💛</p>
            </div>
          )}

        </div>
      </div>
    </>
  );
}
