
import React from 'react';
import { ProfileType, ProfileInfo, CheckInQuestion, Exercise, QuizQuestion } from './types';

export const DEPENDENCY_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question: "Como você se sente quando passa um dia sem falar com quem ama?",
    options: [
      { text: "Tranquilo(a), sei que temos nosso tempo.", score: 0 },
      { text: "Um pouco ansioso(a), mas consigo focar em mim.", score: 5 },
      { text: "Extremamente angustiado(a), não consigo fazer nada.", score: 10 }
    ]
  },
  {
    id: 2,
    question: "Você costuma deixar de fazer planos próprios para estar disponível para o outro?",
    options: [
      { text: "Raramente, priorizo meus compromissos.", score: 0 },
      { text: "Às vezes, dependendo da situação.", score: 5 },
      { text: "Sempre, mudo tudo para não perder a chance.", score: 10 }
    ]
  },
  {
    id: 3,
    question: "Sua felicidade depende da validação constante do parceiro(a)?",
    options: [
      { text: "Não, me sinto seguro(a) comigo mesmo(a).", score: 0 },
      { text: "Em alguns dias sim, me afeta um pouco.", score: 5 },
      { text: "Sim, se não recebo elogios, me sinto sem valor.", score: 10 }
    ]
  }
];

export const PROFILES: Record<ProfileType, ProfileInfo> = {
  [ProfileType.SEGURA]: {
    title: 'Conexão Segura',
    description: 'Você demonstra uma boa relação consigo mesmo(a). Você consegue amar sem se anular.',
    points: ['Continue se ouvindo.', 'Equilíbrio também é cuidado.']
  },
  [ProfileType.EQUILIBRIO]: {
    title: 'Equilíbrio em Construção',
    description: 'Você se envolve emocionalmente, mas ainda mantém quem você é.',
    points: ['Observe quando começa a se colocar em segundo plano.', 'Pequenos ajustes fazem diferença.']
  },
  [ProfileType.INTENSA]: {
    title: 'Entrega Intensa',
    description: 'Você sente intensamente. Isso mostra sensibilidade e entrega.',
    points: ['O cuidado agora é não se esquecer de você.', 'Lembre-se de cuidar de si enquanto cuida do outro.']
  },
  [ProfileType.CUIDADO]: {
    title: 'Cuidado Profundo',
    description: 'Você ama muito e se doa profundamente. Agora é o momento de voltar o olhar para você.',
    points: ['Amar não é desaparecer.', 'Você também importa.']
  }
};

export const CHECK_IN_QUESTIONS: CheckInQuestion[] = [
  { id: 'q1', icon: '💙', text: 'Como você está se sentindo hoje?' },
  { id: 'q2', icon: '🌱', text: 'Você se sentiu você mesmo(a) hoje?' },
  { id: 'q3', icon: '✨', text: 'Hoje você se priorizou em algum momento?' },
  { id: 'q4', icon: '💭', text: 'Você fez algo por você hoje?' },
  { id: 'q5', icon: '🤍', text: 'O que você precisa agora?' }
];

export const EXERCISES: Exercise[] = [
  {
    id: 'respirar',
    title: 'Pausa para Respirar',
    description: 'Um momento simples de presença.',
    content: (
      <div className="space-y-4">
        <p className="text-slate-900 font-bold">Respire fundo 3 vezes lentamente.</p>
        <p className="text-slate-800 italic">Ao soltar o ar, imagine que está soltando as expectativas dos outros sobre você.</p>
      </div>
    )
  },
  {
    id: 'completar',
    title: 'Observação sem Julgamento',
    description: 'Colocando em palavras seu estado atual.',
    content: (
      <div className="space-y-4">
        <p className="text-slate-900 font-bold">Complete a frase mentalmente:</p>
        <div className="p-5 bg-white border-2 border-pink-100 rounded-2xl text-slate-900 font-black text-center shadow-inner">
          "Hoje, eu me senti assim: ______."
        </div>
      </div>
    )
  },
  {
    id: 'carta',
    title: 'Carta para Mim',
    description: 'Um compromisso de auto-valorização.',
    content: (
      <div className="space-y-4 text-slate-900">
        <p className="font-bold">Diga para si mesmo(a) agora:</p>
        <p className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 italic">
          "Eu prometo me ouvir com o mesmo carinho que ouço os outros. Minha voz também importa."
        </p>
      </div>
    )
  },
  {
    id: 'limites',
    title: 'O Poder do "Não"',
    description: 'Treinando a coragem de ser fiel a si.',
    content: (
      <div className="space-y-4 text-slate-900 font-medium">
        <p>Lembre-se: Dizer "não" para algo que te desgasta é dizer "sim" para a sua saúde emocional.</p>
        <p className="text-pink-600 font-black">Tarefa: Hoje, escolha uma pequena coisa que você não quer fazer e permita-se não fazê-la.</p>
      </div>
    )
  }
];

export const SELF_WORTH_TIPS = [
  { title: "Sua validação vem de dentro", text: "Você não precisa da aprovação de ninguém para ter valor. Você já é completo(a)." },
  { title: "O medo de perder", text: "Quem te ama de verdade respeita seus limites. Se o seu 'não' afasta alguém, essa pessoa não estava lá por você, mas pelo que você fazia por ela." },
  { title: "Priorize sua paz", text: "Estar em paz consigo mesmo(a) vale mais do que qualquer esforço para agradar o mundo." }
];

export const INSPIRATIONS = [
  { verse: "Salmos 139:14", text: "Eu te louvo porque me fizeste de modo especial e admirável." },
  { verse: "Isaías 41:10", text: "Não tema, pois estou com você; não se desanime, pois sou o seu Deus." },
  { verse: "Mateus 11:28", text: "Venham a mim todos vocês que estão cansados e sobrecarregados, e eu lhes darei descanso." }
];

export const SUPPORT_MESSAGES = [
  "💙 Está tudo bem ir no seu tempo.",
  "🌱 Você não precisa dar conta de tudo agora.",
  "✨ Seus sentimentos fazem sentido.",
  "🤍 Você não está exagerando. Você está sentindo.",
  "💭 Voltar para você é um ato de cuidado."
];
