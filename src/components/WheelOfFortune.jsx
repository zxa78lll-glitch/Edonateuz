import React, { useState, useRef, useEffect } from 'react';
import { Disc, Coins, Trophy, Sparkles, Gift, Zap, RefreshCw, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { WHEEL_PRIZES } from '../data/mockData';

export default function WheelOfFortune({ tokens, setTokens, addWinNotification }) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([
    { name: "Sardor_99", prize: "500 TOKEN JACKPOT", time: "2 daqiqa oldin" },
    { name: "Bekzod_Gamer", prize: "Telegram Premium 1 Oy", time: "5 daqiqa oldin" },
    { name: "Jasur_FF", prize: "60 PUBG UC", time: "12 daqiqa oldin" }
  ]);

  const canvasRef = useRef(null);

  // Play audio synthesizers
  const playSpinSound = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
      // Audio context fallbacks
    }
  };

  const playWinSound = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.12);
        osc.stop(ctx.currentTime + i * 0.12 + 0.3);
      });
    } catch (e) {}
  };

  // Trigger spin logic
  const spinWheel = () => {
    if (spinning) return;
    if (tokens < 100) {
      alert("Baraban aylantirish uchun kamida 100 Token kerak! O'yinlar yoki ilovalarga donat qilib 100 token to'plang.");
      return;
    }

    // Deduct 100 tokens
    setTokens(prev => prev - 100);
    setSpinning(true);
    setWinner(null);

    // Pick random prize index
    const prizeIndex = Math.floor(Math.random() * WHEEL_PRIZES.length);
    const prize = WHEEL_PRIZES[prizeIndex];

    const numSlices = WHEEL_PRIZES.length;
    const sliceDegree = 360 / numSlices;
    
    // Target rotation (at least 5 full spins + slice offset)
    const extraRotations = 5 * 360;
    // Align pointer to top center
    const targetSliceDegree = 360 - (prizeIndex * sliceDegree) - (sliceDegree / 2);
    const newRotation = rotation + extraRotations + (targetSliceDegree - (rotation % 360));

    setRotation(newRotation);

    // Spin tick sound effect interval
    const soundInterval = setInterval(() => {
      playSpinSound();
    }, 150);

    setTimeout(() => {
      clearInterval(soundInterval);
      setSpinning(false);
      setWinner(prize);
      playWinSound();

      // Confetti burst
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });

      // Handle token reward auto-claim
      if (prize.type === 'token') {
        setTokens(prev => prev + prize.amount);
      }

      // Add to history
      setHistory(prev => [
        { name: "Siz (Bugun)", prize: prize.label, time: "Hozirgina" },
        ...prev.slice(0, 5)
      ]);

      addWinNotification(`Siz Barabandan "${prize.label}" yutib oldingiz! 🎉`);

    }, 4500);
  };

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-8 max-w-6xl mx-auto">
      
      {/* Header Banner */}
      <div className="text-center space-y-3 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <Zap className="w-4 h-4 fill-amber-400" />
          <span>Omadli Baraban (Wheel of Fortune)</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          100 Token Evaziga <span className="gradient-text-gold">Barabanni Aylantiring!</span>
        </h1>

        <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto">
          Har bir donat va xaridingiz uchun sizga **100 Token** beriladi. 
          Tokenlaringiz evaziga Barabandan Telegram Premium, Tokenlar, Chegirmalar va Jackpot yutib oling!
        </p>

        <div className="flex items-center justify-center gap-3 pt-2">
          <div className="bg-slate-900 border border-amber-500/40 px-5 py-2 rounded-2xl flex items-center gap-2">
            <Coins className="w-6 h-6 text-amber-400" />
            <span className="text-sm font-semibold text-slate-300">Sizdagi Balans:</span>
            <span className="text-xl font-black text-amber-400">{tokens} Token</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Wheel Canvas & Pointer */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
          
          {/* Wheel Pointer Arrow */}
          <div className="z-20 -mb-6 w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-t-[36px] border-t-amber-400 drop-shadow-[0_0_12px_rgba(245,158,11,0.8)]" />

          {/* Wheel Container */}
          <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full p-3 bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-600 shadow-[0_0_60px_rgba(245,158,11,0.3)]">
            <div 
              className="w-full h-full rounded-full overflow-hidden relative shadow-inner transition-transform duration-[4500ms] cubic-bezier(0.15, 0.99, 0.18, 1)"
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              {/* Render wheel slices with SVG */}
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                {WHEEL_PRIZES.map((prize, i) => {
                  const numSlices = WHEEL_PRIZES.length;
                  const sliceAngle = 360 / numSlices;
                  const startAngle = i * sliceAngle;
                  const endAngle = (i + 1) * sliceAngle;
                  
                  const startRad = (startAngle * Math.PI) / 180;
                  const endRad = (endAngle * Math.PI) / 180;

                  const x1 = 50 + 50 * Math.cos(startRad);
                  const y1 = 50 + 50 * Math.sin(startRad);
                  const x2 = 50 + 50 * Math.cos(endRad);
                  const y2 = 50 + 50 * Math.sin(endRad);

                  const pathData = `M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`;

                  // Text angle center
                  const midAngle = startAngle + sliceAngle / 2;
                  const midRad = (midAngle * Math.PI) / 180;
                  const textX = 50 + 32 * Math.cos(midRad);
                  const textY = 50 + 32 * Math.sin(midRad);

                  return (
                    <g key={prize.id}>
                      <path d={pathData} fill={prize.color} stroke="#0a0c14" strokeWidth="0.8" />
                      <text
                        x={textX}
                        y={textY}
                        fill={prize.textColor}
                        fontSize="3.2"
                        fontWeight="bold"
                        textAnchor="middle"
                        alignmentBaseline="middle"
                        transform={`rotate(${midAngle + 90}, ${textX}, ${textY})`}
                      >
                        {prize.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Wheel Center Button */}
            <div className="absolute inset-0 m-auto w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-slate-950 border-4 border-amber-400 flex flex-col items-center justify-center text-center shadow-2xl z-10">
              <Disc className={`w-6 h-6 text-amber-400 ${spinning ? 'animate-spin' : ''}`} />
              <span className="text-[10px] font-bold text-slate-300 uppercase mt-0.5">EDonate</span>
            </div>
          </div>

          {/* Spin CTA Button */}
          <button
            onClick={spinWheel}
            disabled={spinning}
            className={`mt-8 btn-gold px-8 py-4 rounded-2xl text-base font-black uppercase tracking-wider flex items-center gap-3 shadow-2xl ${
              spinning ? 'opacity-50 cursor-not-allowed' : 'animate-bounce'
            }`}
          >
            <RefreshCw className={`w-5 h-5 ${spinning ? 'animate-spin' : ''}`} />
            <span>{spinning ? 'Aylanmoqda...' : 'Aylantirish (100 Token)'}</span>
          </button>

        </div>

        {/* Right Column: Prizes List & Recent Winners History */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Winner Modal alert if won */}
          {winner && (
            <div className="glass-card p-6 rounded-3xl border-2 border-amber-400 bg-gradient-to-br from-amber-950/60 to-slate-900 animate-pulse-glow">
              <div className="flex items-center gap-3 mb-2">
                <Trophy className="w-8 h-8 text-amber-400" />
                <div>
                  <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider">TABRIKLAYMIZ!</h3>
                  <h2 className="text-xl font-black text-white">{winner.label}</h2>
                </div>
              </div>
              <p className="text-xs text-slate-300">
                Sovg'angiz hisobingizga avtomatik qo'shildi / promokod sifatida saqlandi!
              </p>
            </div>
          )}

          {/* Wheel Prizes Table */}
          <div className="glass-card p-5 rounded-3xl space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Gift className="w-4 h-4 text-amber-400" />
              <span>Barabandan Yutib Olish Mumkin Bo'lgan Sovg'alar:</span>
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {WHEEL_PRIZES.map((p) => (
                <div key={p.id} className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
                  <span className="font-semibold text-slate-200 truncate">{p.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Winners Log */}
          <div className="glass-card p-5 rounded-3xl space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Oxirgi G'oliblar Ro'yxati</span>
            </h3>

            <div className="space-y-2">
              {history.map((h, i) => (
                <div key={i} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-bold text-slate-200">{h.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-black text-amber-400 block">{h.prize}</span>
                    <span className="text-[10px] text-slate-500">{h.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
