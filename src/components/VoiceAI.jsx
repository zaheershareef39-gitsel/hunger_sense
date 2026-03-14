import React, { useState, useEffect, useRef } from 'react';
import { Mic, Phone, MapPin, X, RotateCcw, Volume2, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Vapi from '@vapi-ai/web';

// Vapi Public Key and Assistant ID
const VAPI_PUBLIC_KEY = import.meta.env.VITE_VAPI_PUBLIC_KEY || "YOUR_PUBLIC_KEY";
const VAPI_ASSISTANT_ID = import.meta.env.VITE_VAPI_ASSISTANT_ID || "bc8afcf7-a1b0-4394-a328-dd514b105707";

const VoiceAI = () => {
  const { t, i18n } = useTranslation();
  const [vapi, setVapi] = useState(null);
  const [voiceState, setVoiceState] = useState('idle'); // 'idle', 'listening', 'speaking'
  const [transcript, setTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [result, setResult] = useState(null);
  const [language, setLanguage] = useState(i18n.language || 'en');

  // Multi-language command guide content
  const commandGuides = {
    en: [
      { id: 'food', emoji: '🍽️', keyword: 'FOOD', desc: 'Say this to find free food near you' },
      { id: 'water', emoji: '💧', keyword: 'WATER', desc: 'Say this to find clean drinking water' },
      { id: 'job', emoji: '💼', keyword: 'JOB', desc: 'Say this to find work and earn money' },
      { id: 'medicine', emoji: '💊', keyword: 'MEDICINE', desc: 'Say this to find free health help' },
      { id: 'help', emoji: '🤚', keyword: 'HELP', desc: 'Say this for any emergency help' },
      { id: 'waste', emoji: '♻️', keyword: 'WASTE', desc: 'Say this to donate extra food' },
    ],
    hi: [
      { id: 'food', emoji: '🍽️', keyword: 'खाना', desc: 'आस-पास मुफ्त खाना खोजने के लिए कहें' },
      { id: 'water', emoji: '💧', keyword: 'पानी', desc: 'आस-पास साफ पानी खोजने के लिए कहें' },
      { id: 'job', emoji: '💼', keyword: 'काम', desc: 'काम और पैसे कमाने के लिए कहें' },
      { id: 'medicine', emoji: '💊', keyword: 'दवाई', desc: 'मुफ्त स्वास्थ्य मदद के लिए कहें' },
      { id: 'help', emoji: '🤚', keyword: 'मदद', desc: 'किसी भी आपातकालीन मदद के लिए कहें' },
      { id: 'waste', emoji: '♻️', keyword: 'कचरा', desc: 'अतिरिक्त भोजन दान करने के लिए कहें' },
    ],
    ta: [
      { id: 'food', emoji: '🍽️', keyword: 'உணவு', desc: 'இலவச உணவைக் கண்டுபிடிக்க சொல்லுங்கள்' },
      { id: 'water', emoji: '💧', keyword: 'தண்ணீர்', desc: 'சுத்தமான தண்ணீரைக் கண்டுபிடிக்க சொல்லுங்கள்' },
      { id: 'job', emoji: '💼', keyword: 'வேலை', desc: 'வேலை வாய்ப்புகளைக் கண்டுபிடிக்க சொல்லுங்கள்' },
      { id: 'medicine', emoji: '💊', keyword: 'மருந்து', desc: 'இலவச சுகாதார உதவியைக் கண்டுபிடிக்க சொல்லுங்கள்' },
      { id: 'help', emoji: '🤚', keyword: 'உதவி', desc: 'அவசர உதவிக்கு சொல்லுங்கள்' },
      { id: 'waste', emoji: '♻️', keyword: 'கழிவு', desc: 'உணவு தானம் செய்ய சொல்லுங்கள்' },
    ]
  };

  useEffect(() => {
    const vapiInstance = new Vapi(VAPI_PUBLIC_KEY);
    setVapi(vapiInstance);

    vapiInstance.on('call-start', () => {
      setVoiceState('listening');
      setTranscript('');
      setAiResponse('');
    });

    vapiInstance.on('call-end', () => {
      setVoiceState('idle');
    });

    vapiInstance.on('speech-start', () => {
      setVoiceState('listening');
    });

    vapiInstance.on('speech-end', () => {
      setVoiceState('speaking');
    });

    vapiInstance.on('message', (message) => {
      if (message.type === 'transcript' && message.transcriptType === 'partial') {
        setTranscript(message.transcript);
      }
      if (message.type === 'transcript' && message.transcriptType === 'final') {
        setTranscript(message.transcript);
        processIntent(message.transcript.toLowerCase());
      }
      if (message.type === 'model-output') {
        setAiResponse(message.output);
      }
      if (message.type === 'tool-call' && message.toolCall.function.name === 'show_result') {
        const category = message.toolCall.function.arguments.category;
        showResult(category);
      }
    });

    return () => vapiInstance.stop();
  }, [language]);

  const startCall = () => {
    if (vapi) {
      // User request: "hey do you have an emergency"
      vapi.start(VAPI_ASSISTANT_ID, {
        firstMessage: "Hey! Do you have an emergency?"
      });
    }
  };

  const stopCall = () => vapi && vapi.stop();

  const processIntent = (text) => {
    const currentGuide = commandGuides[language] || commandGuides.en;
    const found = currentGuide.find(g => text.includes(g.keyword.toLowerCase()));
    if (found) showResult(found.id);
  };

  const showResult = (type) => {
    const mockResults = {
      food: { name: "Janaseva Kitchen", address: "Lane 4, Gandhi Market", timing: "10AM-8PM", distance: "1.2km", phone: "+919876543210" },
      water: { name: "Water ATM", address: "Metro Junction", timing: "24/7", distance: "0.5km", phone: "+911122334455" },
      job: { name: "Labor Work", address: "Sector 12", timing: "₹600/day", distance: "3.5km", phone: "+919573453335" },
      medicine: { name: "Health Camp", address: "Ward 15 Hall", timing: "9AM-5PM", distance: "2.1km", phone: "+918978215798" },
      help: { name: "SOS Unit", address: "Emergency Aid", timing: "Active", distance: "En Route", phone: "108" },
      waste: { name: "Food Bank", address: "Donation Center", timing: "Pick-up", distance: "0.8km", phone: "+919515119837" }
    };
    setResult(mockResults[type]);
  };

  return (
    <div className="voice-ai-page">
      {/* Removed Language Header as requested */}
      
      <div className="v-scroll">
         <div className="voice-hero-banner" style={{ backgroundImage: "url('/assets/magical-book.png')" }}>
            <div className="banner-overlay"></div>
            <h2 className="banner-title">What Can You Say?</h2>
         </div>
         <h1 className="v-title">🔊 VOICE HELP</h1>
         
         <section className="c-guide">
            <h2 className="g-title">🗣️ What can you say?</h2>
            <div className="g-grid">
               {(commandGuides[language] || commandGuides.en).map(g => (
                 <div key={g.id} className="g-card" onClick={()=>showResult(g.id)}>
                    <span className="g-emo">{g.emoji}</span>
                    <div className="g-inf">
                       <span className="g-key">{g.keyword}</span>
                       <span className="g-desc">{g.desc}</span>
                    </div>
                 </div>
               ))}
            </div>
         </section>

         {(transcript || aiResponse) && (
            <div className={`t-box ${voiceState === 'speaking' ? 'ai-glow' : ''}`}>
               {transcript && <p className="u-text"><b>You:</b> {transcript}</p>}
               {aiResponse && <p className="a-text"><b>AI:</b> {aiResponse}</p>}
            </div>
         )}

         {result && (
            <div className="res-card">
               <h2>{result.name}</h2>
               <p>📍 {result.address} | ⏰ {result.timing}</p>
               <div className="res-actions">
                  <a href={`tel:${result.phone}`} className="b-call">CALL NOW</a>
                  <a href={`https://maps.google.com/?q=${result.address}`} target="_blank" className="b-map">MAPS</a>
               </div>
               <button className="b-reset" onClick={()=>setResult(null)}>DONE</button>
            </div>
         )}
      </div>

      <footer className="v-footer">
         <div className="v-status">
            <span className={`v-dot ${voiceState}`}></span>
            <b>{voiceState === 'idle' ? 'TAP MIC TO TALK' : voiceState === 'listening' ? 'LISTENING...' : 'SPEAKING...'}</b>
         </div>
         <button className={`v-mic ${voiceState}`} onClick={voiceState==='idle'?startCall:stopCall}>
            {voiceState === 'idle' ? <Mic size={40} /> : <div className="loader"></div>}
         </button>
      </footer>

      <style>{`
        .voice-ai-page { position:fixed; inset:0; background:#0a1f14; color:white; z-index:9000; font-family: 'Outfit', sans-serif; display:flex; flex-direction:column; }
        .v-header { padding:15px; display:flex; justify-content:center; background:rgba(255,255,255,0.05); }
        .l-box { display:flex; gap:10px; }
        .l-btn { padding:8px 15px; border-radius:30px; background:rgba(255,255,255,0.1); font-weight:700; }
        .l-btn.act { background:#f97316; }
        .v-scroll { flex:1; overflow-y:auto; padding:20px; padding-bottom:150px; }
        .v-title { text-align:center; font-size:32px; font-weight:900; margin-bottom:30px; color:#2ecc71; }
        
        .voice-hero-banner {
          height: 250px;
          border-radius: 20px;
          margin-bottom: 30px;
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .banner-overlay {
          position: absolute;
          inset: 0;
          background: rgba(10, 31, 20, 0.7);
          z-index: 1;
        }

        .banner-title {
          position: relative;
          z-index: 2;
          color: white;
          font-size: 32px;
          font-weight: 900;
          text-align: center;
        }

        .g-title { font-size:22px; margin-bottom:15px; font-weight:800; }
        .g-grid { display:grid; grid-template-columns:1fr 1fr; gap:15px; }
        .g-card { background:rgba(255,255,255,0.05); padding:20px; border-radius:15px; display:flex; align-items:center; gap:15px; cursor:pointer; }
        .g-emo { font-size:40px; }
        .g-inf { display:flex; flex-direction:column; }
        .g-key { font-size:24px; font-weight:900; }
        .g-desc { font-size:12px; opacity:0.6; }
        .t-box { background:rgba(255,255,255,0.1); padding:20px; border-radius:20px; margin-top:25px; border:2px solid transparent; }
        .t-box.ai-glow { border-color:#2ecc71; box-shadow:0 0 20px rgba(46,204,113,0.3); }
        .u-text { font-size:18px; margin-bottom:10px; }
        .a-text { font-size:20px; color:#2ecc71; font-weight:700; }
        .v-footer { position:fixed; bottom:0; width:100%; height:140px; background:rgba(0,0,0,0.8); display:flex; flex-direction:column; align-items:center; justify-content:center; backdrop-filter:blur(10px); }
        .v-status { margin-bottom:10px; display:flex; align-items:center; gap:8px; font-size:16px; letter-spacing:1px; }
        .v-dot { width:12px; height:12px; border-radius:50%; background:#95a5a6; }
        .v-dot.idle { background:#2ecc71; box-shadow:0 0 10px #2ecc71; }
        .v-dot.listening { background:#f39c12; animation:p1 1s infinite; }
        .v-dot.speaking { background:#3498db; animation:p1 1s infinite; }
        @keyframes p1 { 0%,100%{opacity:1} 50%{opacity:0.3} }
        .v-mic { width:80px; height:80px; border-radius:40px; background:#2ecc71; color:white; display:flex; align-items:center; justify-content:center; box-shadow:0 10px 30px rgba(0,0,0,0.5); border:none; transition:0.3s; }
        .v-mic.listening { background:#e67e22; transform:scale(1.1); }
        .v-mic.speaking { background:#3498db; }
        .res-card { background:white; color:#0a1f14; padding:25px; border-radius:20px; margin-top:20px; }
        .res-actions { display:flex; flex-direction:column; gap:10px; margin:20px 0; }
        .b-call, .b-map { height:60px; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:20px; border-radius:15px; text-decoration:none; color:white; }
        .b-call { background:#f97316; }
        .b-map { background:#2ecc71; }
        .b-reset { width:100%; height:50px; background:#eee; font-weight:800; color:#333; }
        .loader { width:30px; height:30px; border:4px solid white; border-top-color:transparent; border-radius:50%; animation:spin 1s infinite linear; }
        @keyframes spin { to {transform:rotate(360deg)}}
      `}</style>
    </div>
  );
};

export default VoiceAI;
