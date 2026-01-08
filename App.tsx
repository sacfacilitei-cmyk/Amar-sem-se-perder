
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import { ProfileType } from './types';
import { PROFILES, CHECK_IN_QUESTIONS, EXERCISES, SUPPORT_MESSAGES, DEPENDENCY_QUIZ, SELF_WORTH_TIPS, INSPIRATIONS } from './constants';
import { getEmpatheticGuideResponse } from './geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState<'welcome' | 'quiz' | 'profile' | 'dashboard'>('welcome');
  const [userProfile, setUserProfile] = useState<ProfileType>(ProfileType.EQUILIBRIO);
  const [points, setPoints] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  
  const [checkInIndex, setCheckInIndex] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);
  const [currentExercise, setCurrentExercise] = useState<number | null>(null);
  
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai'; text: string }[]>([]);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const level = Math.floor(points / 100) + 1;
  const nextLevelPoints = level * 100;
  const progressPercent = (points % 100);

  const handleExerciseComplete = (id: string) => {
    if (!completedExercises.includes(id)) {
      setCompletedExercises([...completedExercises, id]);
      setPoints(prev => prev + 25);
    }
    setCurrentExercise(null);
  };

  const handleCheckIn = () => {
    setPoints(prev => prev + 10);
    setCheckInIndex((prev) => (prev + 1) % CHECK_IN_QUESTIONS.length);
  };

  const handleQuizAnswer = (score: number) => {
    const nextScore = quizScore + score;
    if (quizIndex < DEPENDENCY_QUIZ.length - 1) {
      setQuizScore(nextScore);
      setQuizIndex(quizIndex + 1);
    } else {
      if (nextScore < 10) setUserProfile(ProfileType.SEGURA);
      else if (nextScore < 20) setUserProfile(ProfileType.EQUILIBRIO);
      else if (nextScore < 30) setUserProfile(ProfileType.INTENSA);
      else setUserProfile(ProfileType.CUIDADO);
      setStep('profile');
    }
  };

  const handleSendMessage = async () => {
    if (!chatMessage.trim()) return;
    const userText = chatMessage;
    setChatHistory(prev => [...prev, { role: 'user', text: userText }]);
    setChatMessage('');
    setIsLoadingAi(true);
    const response = await getEmpatheticGuideResponse(userText, PROFILES[userProfile].title);
    setChatHistory(prev => [...prev, { role: 'ai', text: response || '' }]);
    setIsLoadingAi(false);
  };

  const goBack = () => {
    if (step === 'dashboard') setStep('profile');
    else if (step === 'profile') setStep('quiz');
    else if (step === 'quiz') setStep('welcome');
  };

  return (
    <Layout onBack={goBack} showBack={step !== 'welcome'}>
      {step === 'welcome' && (
        <div className="fade-in space-y-8 text-center py-6">
          <div className="text-6xl mb-4">🛡️</div>
          <h2 className="serif text-4xl font-black text-slate-900 leading-tight">Sua jornada de autoconhecimento.</h2>
          <div className="space-y-6 text-slate-900 text-lg leading-relaxed max-w-md mx-auto font-bold">
            <p>Olhar para dentro requer coragem e é o primeiro passo para a liberdade.</p>
            <p>Vamos entender seus vínculos para que você possa <span className="text-indigo-600 italic">amar sem se perder</span>.</p>
          </div>
          <button 
            onClick={() => setStep('quiz')}
            className="group relative mt-8 px-12 py-5 bg-gradient-to-r from-slate-900 to-indigo-900 text-white rounded-full font-black text-xl hover:scale-105 transition-all shadow-2xl flex items-center gap-3 mx-auto"
          >
            Começar Agora
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      )}

      {step === 'quiz' && (
        <div className="fade-in space-y-8">
          <div className="text-center">
            <h2 className="serif text-3xl font-black text-slate-900 mb-2 italic">Avaliação Inicial</h2>
            <p className="text-slate-900 font-black uppercase tracking-widest text-[10px]">Questão {quizIndex + 1} de {DEPENDENCY_QUIZ.length}</p>
          </div>
          
          <div className="bg-slate-50 p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm">
            <p className="text-xl font-black text-slate-900 leading-snug mb-8">
              {DEPENDENCY_QUIZ[quizIndex].question}
            </p>
            <div className="space-y-4">
              {DEPENDENCY_QUIZ[quizIndex].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleQuizAnswer(opt.score)}
                  className="w-full p-6 text-left bg-white border-2 border-slate-200 rounded-3xl hover:border-indigo-400 hover:bg-indigo-50 transition-all font-black text-slate-900 shadow-sm"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 'profile' && (
        <div className="fade-in space-y-8">
          <div className="text-center">
            <div className="inline-block px-4 py-1.5 bg-slate-900 text-white rounded-full text-xs font-black uppercase mb-4 tracking-widest">
              Perfil Mapeado
            </div>
            <h2 className="serif text-4xl font-black text-slate-900">{PROFILES[userProfile].title}</h2>
          </div>

          <div className="bg-white border-4 border-slate-50 p-8 rounded-[3rem] shadow-xl space-y-6 relative overflow-hidden">
            <p className="text-slate-900 text-xl font-black leading-relaxed italic relative z-10">
              "{PROFILES[userProfile].description}"
            </p>
            <div className="space-y-4 pt-4 border-t-2 border-slate-50">
              {PROFILES[userProfile].points.map((point, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs">✓</div>
                  <p className="text-slate-900 font-black text-base">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setStep('dashboard')}
            className="w-full py-5 bg-slate-900 text-white rounded-full font-black text-lg hover:bg-slate-800 transition-all shadow-xl flex items-center justify-center gap-3"
          >
            Entrar no Refúgio
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      )}

      {step === 'dashboard' && (
        <div className="fade-in space-y-10">
          {/* Progress Section - Gender Neutral */}
          <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full -mr-10 -mt-10 blur-2xl group-hover:scale-110 transition-transform"></div>
            <div className="flex justify-between items-end mb-4">
              <div>
                <p className="text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-1">Caminho do Equilíbrio</p>
                <h3 className="text-2xl font-black italic">Pilar da Consciência</h3>
              </div>
              <div className="text-right">
                <p className="text-3xl font-black">{points} <span className="text-xs opacity-50 tracking-tighter">PTS</span></p>
              </div>
            </div>
            <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden p-1">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(79,70,229,0.5)]"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-white/40 mt-3 font-black uppercase tracking-widest text-center">Faltam {nextLevelPoints - points} pontos para a próxima evolução</p>
          </div>

          {/* Inspirational Section - Subtle Spiritual */}
          <section className="bg-gradient-to-br from-indigo-950 to-slate-950 p-8 rounded-[2.5rem] text-white shadow-xl relative border border-white/5">
            <div className="absolute top-4 left-4 opacity-10 text-5xl font-serif">"</div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400 mb-4 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-indigo-400"></span> Fortaleza e Fé
            </h4>
            <div className="space-y-4">
              {INSPIRATIONS.slice(0, 1).map((item, i) => (
                <div key={i} className="space-y-2">
                  <p className="text-lg font-bold italic leading-relaxed text-indigo-50">"{item.text}"</p>
                  <p className="text-indigo-400 font-black text-sm tracking-wide">— {item.verse}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Daily Check-In */}
          <section className="space-y-4">
            <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs ml-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-indigo-500 rounded-full"></span> Check-in de Estado Atual
            </h3>
            <div className="bg-white border-2 border-slate-100 p-10 rounded-[3rem] text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="text-6xl mb-6 transform hover:scale-110 transition-transform cursor-pointer drop-shadow-sm">
                {CHECK_IN_QUESTIONS[checkInIndex].icon}
              </div>
              <p className="serif text-2xl font-black text-slate-900 mb-8 leading-tight">
                {CHECK_IN_QUESTIONS[checkInIndex].text}
              </p>
              <button 
                onClick={handleCheckIn}
                className="px-10 py-5 bg-indigo-600 text-white rounded-full font-black text-sm hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
              >
                Concluir Check-in (+10 pts)
              </button>
            </div>
          </section>

          {/* Self-Worth Tips */}
          <section className="space-y-4">
            <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs ml-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-600 rounded-full"></span> Dicas de Auto-Valorização
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {SELF_WORTH_TIPS.map((tip, idx) => (
                <div key={idx} className="p-6 bg-slate-50 border border-slate-200 rounded-3xl space-y-2 hover:bg-white hover:border-indigo-200 transition-all group">
                  <h4 className="font-black text-indigo-900 text-sm group-hover:text-indigo-600">{tip.title}</h4>
                  <p className="text-slate-900 text-sm font-bold leading-relaxed">{tip.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Exercises */}
          <section className="space-y-4">
            <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs ml-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-600 rounded-full"></span> Tarefas de Presença
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {EXERCISES.map((ex, idx) => (
                <div key={ex.id} className="group border-2 border-slate-100 rounded-[2.5rem] overflow-hidden bg-white hover:border-indigo-200 transition-all">
                  <button 
                    onClick={() => setCurrentExercise(currentExercise === idx ? null : idx)}
                    className="w-full p-6 flex justify-between items-center text-left"
                  >
                    <div className="flex items-center gap-4">
                      {completedExercises.includes(ex.id) ? (
                        <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-lg">✓</div>
                      ) : (
                        <div className="w-8 h-8 border-2 border-slate-200 rounded-full flex items-center justify-center text-slate-300 font-black text-xs">?</div>
                      )}
                      <div>
                        <h4 className="font-black text-slate-900 text-base">{ex.title}</h4>
                        <p className="text-xs font-bold text-slate-500 tracking-tight">{ex.description}</p>
                      </div>
                    </div>
                    <span className="text-slate-300 group-hover:text-indigo-600 transition-colors">
                      {currentExercise === idx ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                      )}
                    </span>
                  </button>
                  {currentExercise === idx && (
                    <div className="p-8 bg-slate-50 border-t-2 border-slate-100 animate-in fade-in slide-in-from-top-4 duration-500">
                      {ex.content}
                      <button 
                        onClick={() => handleExerciseComplete(ex.id)}
                        className="mt-8 w-full py-5 bg-slate-900 text-white rounded-full font-black text-sm hover:bg-slate-800 transition-all shadow-xl flex items-center justify-center gap-2"
                      >
                        Marcar como Concluído (+25 pts)
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Assistant Chat */}
          <section className="space-y-4 pt-4">
            <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs ml-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-indigo-500 rounded-full"></span> Assistente Emocional
            </h3>
            <div className="bg-white border-2 border-slate-100 rounded-[3.5rem] overflow-hidden flex flex-col shadow-2xl">
              <div className="flex-1 p-8 space-y-6 min-h-[350px] max-h-[450px] overflow-y-auto bg-slate-50/30">
                {chatHistory.length === 0 && (
                  <div className="text-center py-16 px-6 space-y-4">
                    <p className="text-slate-900 font-black text-xl italic leading-relaxed">
                      "Estou aqui para te ouvir sem julgamentos. Como você se sente hoje?"
                    </p>
                    <p className="text-xs font-bold text-slate-400">Espaço seguro para sua expressão.</p>
                  </div>
                )}
                {chatHistory.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-6 rounded-[2.5rem] text-sm font-bold leading-relaxed shadow-sm ${
                      msg.role === 'user' 
                      ? 'bg-gradient-to-br from-indigo-700 to-indigo-800 text-white rounded-tr-none' 
                      : 'bg-white text-slate-900 rounded-tl-none border-2 border-slate-100'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isLoadingAi && (
                  <div className="flex justify-start">
                    <div className="bg-slate-100 p-5 rounded-full flex gap-2">
                      <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce"></div>
                      <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-6 bg-slate-50 border-t-2 border-slate-100 flex gap-4">
                <input 
                  type="text" 
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Escreva seus pensamentos..."
                  className="flex-1 bg-white border-2 border-slate-200 rounded-full px-8 py-5 text-sm font-black text-slate-900 focus:outline-none focus:border-indigo-500 transition-all shadow-inner placeholder:text-slate-300"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={isLoadingAi || !chatMessage.trim()}
                  className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center hover:bg-slate-800 disabled:opacity-30 transition-all shadow-xl"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
                </button>
              </div>
            </div>
          </section>

          <div className="text-center pb-12">
            <button 
              onClick={() => setStep('welcome')}
              className="px-6 py-2 bg-white border border-slate-200 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-indigo-600 hover:border-indigo-100 rounded-full transition-all"
            >
              Reiniciar Trajeto
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
