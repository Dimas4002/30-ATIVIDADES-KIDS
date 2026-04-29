/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode } from 'react';
import { 
  CheckCircle2, 
  Download, 
  MessageSquare, 
  Users, 
  Smile, 
  Baby, 
  BookOpen, 
  Star, 
  ChevronDown, 
  Clock, 
  ShieldCheck, 
  Instagram, 
  Facebook, 
  Youtube,
  Timer,
  Brain,
  Heart,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const trackMetaEvent = (eventName: string, data?: any) => {
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', eventName, data);
  }
};

const Notification = () => {
  const [show, setShow] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const notifications = [
    { name: 'Juliana Souza', city: 'São Paulo', state: 'SP', time: '3 minutos' },
    { name: 'Carlos Mendes', city: 'Belo Horizonte', state: 'MG', time: '5 minutos' },
    { name: 'Fernanda Lima', city: 'Curitiba', state: 'PR', time: '1 minuto' },
    { name: 'Ricardo Oliveira', city: 'Salvador', state: 'BA', time: '8 minutos' },
    { name: 'Patrícia Santos', city: 'Rio de Janeiro', state: 'RJ', time: '2 minutos' },
    { name: 'Marcos Rocha', city: 'Porto Alegre', state: 'RS', time: '4 minutos' },
    { name: 'Aline Ferreira', city: 'Goiânia', state: 'GO', time: '6 minutos' },
    { name: 'Roberto Alencar', city: 'Fortaleza', state: 'CE', time: '10 minutos' }
  ];

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const triggerNext = () => {
      // Random interval between 8 and 20 seconds
      const nextDelay = Math.floor(Math.random() * (20000 - 8000 + 1)) + 8000;
      
      timeoutId = setTimeout(() => {
        setCurrentIndex(prev => (prev + 1) % notifications.length);
        setShow(true);
        
        // Hide after 5 seconds
        setTimeout(() => setShow(false), 5000);
        
        // Schedule next one
        triggerNext();
      }, nextDelay);
    };

    triggerNext();
    return () => clearTimeout(timeoutId);
  }, []);

  const current = notifications[currentIndex];

  return (
    <AnimatePresence>
      {show && (
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed top-4 right-4 z-50 w-[85%] max-w-[280px] flex items-center gap-3 bg-white shadow-xl rounded-2xl p-3 border border-slate-100"
        >
          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-lg shrink-0">
            ✅
          </div>
          <div className="flex-1">
            <p className="text-[10px] text-slate-800 leading-tight">
              <span className="font-bold">{current.name}</span> de {current.city}, {current.state} comprou o <span className="text-green-600 font-bold">Kit Destrava Criança</span> há {current.time}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const SectionTitle = ({ children, className = "" }: { children: ReactNode, className?: string }) => (
  <h2 className={`text-2xl font-extrabold text-slate-800 leading-tight ${className}`}>
    {children}
  </h2>
);

const FeatureItem = ({ emoji, text }: { emoji: string, text: string }) => (
  <div className="flex items-center gap-4 py-3 border-b border-slate-50 last:border-0">
    <div className="w-10 h-10 flex items-center justify-center text-2xl">
      {emoji}
    </div>
    <span className="text-sm font-semibold text-slate-700">{text}</span>
  </div>
);

const BenefitItem = ({ emoji, text }: { emoji: string, text: string }) => (
  <div className="flex items-start gap-4 py-3">
    <div className="mt-1 w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-2xl bg-white shadow-soft border border-slate-50 text-xl">
      {emoji}
    </div>
    <p className="text-sm font-medium text-slate-600 leading-relaxed pt-2">{text}</p>
  </div>
);

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 50, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-center gap-3">
      {[
        { val: timeLeft.hours, label: 'HORAS' },
        { val: timeLeft.minutes, label: 'MINUTOS' },
        { val: timeLeft.seconds, label: 'SEGUNDOS' }
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="w-16 h-16 bg-red-500 text-white rounded-xl flex items-center justify-center text-2xl font-bold font-mono shadow-lg border-b-4 border-red-700">
            {String(item.val).padStart(2, '0')}
          </div>
          <span className="text-[10px] font-bold text-red-600 mt-2">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

const TestimonialCard = ({ img, name, role, text }: { img: string, name: string, role: string, text: string }) => (
  <div className="bg-white rounded-3xl p-6 shadow-soft mb-4">
    <div className="flex items-center gap-4 mb-4">
      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-slate-100">
        <img src={img} alt={name} className="w-full h-full object-cover" />
      </div>
      <div>
        <h4 className="font-bold text-slate-800 leading-none mb-1">{name}</h4>
        <p className="text-xs text-slate-400 font-medium">{role}</p>
      </div>
    </div>
    <div className="flex gap-0.5 mb-3">
      {[...Array(5)].map((_, i) => <span key={i} className="text-sm">⭐</span>)}
    </div>
    <p className="text-sm text-slate-600 leading-relaxed italic">"{text}"</p>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 mb-2 overflow-hidden transition-all">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between">
        <span className="text-sm font-bold text-slate-700 text-left pr-4 leading-snug">{question}</span>
        <span className={`text-xs transition-transform ${open ? 'rotate-180' : ''}`}>🔽</span>
      </button>
      {open && <p className="mt-4 text-xs text-slate-500 leading-relaxed border-t pt-4 border-slate-50">{answer}</p>}
    </div>
  );
};

export default function App() {
  useEffect(() => {
    // 1. PageView - Solo disparado al cargar la página realmente
    trackMetaEvent('PageView');

    // 2. ViewContent - Solo disparado después de 5 segundos en la página
    const viewContentTimer = setTimeout(() => {
      trackMetaEvent('ViewContent');
    }, 5000);

    return () => clearTimeout(viewContentTimer);
  }, []);

  const handleInitiateCheckout = () => {
    trackMetaEvent('InitiateCheckout');
  };

  return (
    <div className="min-h-screen bg-page-bg flex flex-col items-center overflow-x-hidden selection:bg-blue-100">
      <Notification />
      {/* Top Banner */}
      <div className="w-full bg-red-600 py-3 text-center px-4">
        <p className="text-white text-[11px] font-bold uppercase tracking-wider">
          Desconto só HOJE nessa página {new Date().toLocaleDateString('pt-BR')}
        </p>
      </div>

      {/* Hero Section */}
      <section className="w-full px-6 pt-12 pb-16 bg-page-bg flex flex-col items-center text-center">
        <div className="bg-white px-4 py-1.5 rounded-full shadow-sm mb-8 border border-slate-100">
          <p className="text-[10px] font-extrabold text-slate-500 tracking-widest uppercase">
            OFERTA LIMITADA - ACESSO IMEDIATO
          </p>
        </div>

        <div className="relative mb-4">
          <span className="bg-orange-500 text-black px-2 py-0.5 font-extrabold text-2xl inline-block mr-2 rounded shadow-sm">
            🔥 PAIS:
          </span>
          <h1 className="text-2xl font-extrabold text-slate-800 leading-tight inline">
            AJUDE SEU FILHO A SE SOLTAR E INTERAGIR COM OUTRAS CRIANÇAS
          </h1>
        </div>

        <p className="text-slate-500 text-sm font-medium mb-8 max-w-sm leading-relaxed px-4">
          O único kit prático que ajuda crianças tímidas a conversar, participar e se expressar de forma natural.
        </p>

        {/* Hero Mockup */}
        <div className="relative w-full max-w-md flex items-center justify-center mb-10 overflow-hidden">
          <img 
            src="/hero-mockup.webp" 
            alt="30 Atividades para Crianças" 
            className="w-full h-auto object-contain mix-blend-multiply"
          />
        </div>

        <motion.a 
          href="https://pay.cakto.com.br/z2b2mw9_864932"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleInitiateCheckout}
          animate={{ 
            filter: ["brightness(1)", "brightness(1.1)", "brightness(1)"],
            boxShadow: [
              "0 4px 6px -1px rgba(0, 0, 0, 0.1)", 
              "0 0 12px rgba(34, 197, 94, 0.2)", 
              "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
            ]
          }}
          transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
          whileTap={{ scale: 0.95 }}
          className="w-full max-w-xs bg-[#22c55e]/90 text-white font-black text-lg py-1.5 px-8 rounded-full shadow-md flex items-center justify-center transition-colors uppercase tracking-tight"
        >
          <Download className="mr-2" size={20} strokeWidth={2} /> QUERO AGORA!
        </motion.a>
      </section>

      {/* Feature List Section */}
      <section className="w-full px-6 py-16 bg-page-bg overflow-hidden">
        <SectionTitle className="text-center mb-12 max-w-xs mx-auto">
          Tudo Que Você Precisa Para Ajudar Seu Filho a Interagir
        </SectionTitle>

        <div className="bg-white rounded-3xl p-4 shadow-soft border border-slate-50">
          <FeatureItem emoji="📘" text="30 Atividades Prontas" />
          <FeatureItem emoji="💬" text="15 Perguntas Para Ajudar a Conversar" />
          <FeatureItem emoji="🧠" text="Guia: O Que Fazer Quando Travar" />
          <FeatureItem emoji="🎯" text="Atividades Para Interação com Outras Crianças" />
          <FeatureItem emoji="🏠" text="Aplicação Simples no Dia a Dia" />
          <FeatureItem emoji="📖" text="Guias Rápidos e Passo a Passo" />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="w-full px-6 py-16 bg-brand-light">
        <SectionTitle className="text-center mb-4 leading-tight">
          🧠 Benefícios Diretos <br /> (Por que esse kit é único)
        </SectionTitle>
        <p className="text-center text-slate-500 text-sm font-medium mb-10">
          O Que Torna Este Kit Diferente de Tudo Que Você Já Viu
        </p>

        <div className="bg-white rounded-3xl p-6 shadow-soft border border-slate-50">
          <BenefitItem emoji="💬" text="Ajuda a criança a se soltar naturalmente" />
          <BenefitItem emoji="🧠" text="Reduz o medo de falar com outras pessoas" />
          <BenefitItem emoji="👦" text="Ideal para crianças tímidas ou que travam" />
          <BenefitItem emoji="⚡" text="Facilita a interação sem pressão" />
          <BenefitItem emoji="⏱️" text="Você aplica em poucos minutos por dia" />
        </div>
      </section>

      {/* Special Offer Section */}
      <section className="w-full px-6 py-16 bg-page-bg flex flex-col items-center">
        <h3 className="text-red-500 font-black text-2xl mb-8 uppercase tracking-tighter">Oferta Especial</h3>
        
        <div className="flex items-center gap-2 mb-8 text-red-600">
          <span className="text-xl">⏱️</span>
          <span className="font-extrabold text-sm uppercase">OFERTA LIMITADA - TERMINA EM:</span>
        </div>

        <CountdownTimer />

        {/* Pricing Card */}
        <div className="mt-12 w-full max-w-sm rounded-[2.5rem] border-4 border-orange-400 p-8 flex flex-col items-center relative bg-white shadow-2xl">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-orange-500 px-8 py-2 rounded-full shadow-md z-10 flex items-center justify-center whitespace-nowrap">
            <span className="text-black font-black text-xs uppercase tracking-widest">🔥 APENAS HOJE</span>
          </div>

          <h4 className="text-slate-800 font-extrabold text-xl mt-4 mb-2 text-center">
            Oferta Especial por Tempo limitado
          </h4>

          <span className="text-red-500 text-lg font-bold block mb-1 opacity-50 line-through">R$ 97</span>
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-green-600 font-black text-5xl">R$ 27,90</span>
          </div>
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-10">
            Pagamento único - sem mensalidades
          </p>

          <div className="w-full space-y-4 mb-10">
            <div className="flex items-center gap-3">
              <span className="text-green-500 shrink-0">✅</span>
              <span className="text-sm font-semibold text-slate-600">Kit completo com 30 atividades</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-green-500 shrink-0">✅</span>
              <span className="text-sm font-semibold text-slate-600">Acesso imediato</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-green-500 shrink-0">✅</span>
              <span className="text-sm font-semibold text-slate-600">Fácil de aplicar</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-green-500 shrink-0">✅</span>
              <span className="text-sm font-semibold text-slate-600">Funciona mesmo com crianças tímidas</span>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
               <span className="text-sm font-bold text-slate-800 uppercase tracking-tight">BÔNUS:</span>
            </div>
            <div className="space-y-2 pl-2">
              <div className="flex items-center gap-2">
                <span className="text-orange-400 text-xs">⭐</span>
                <span className="text-xs font-medium text-slate-600">10 Brincadeiras Para Tirar do Celular</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-orange-400 text-xs">⭐</span>
                <span className="text-xs font-medium text-slate-600">15 Perguntas Prontas Para Conversar</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-orange-400 text-xs">⭐</span>
                <span className="text-xs font-medium text-slate-600">Guia: O Que Fazer Quando Travar</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-orange-400 text-xs">⭐</span>
                <span className="text-xs font-medium text-slate-600">Plano de 7 Dias (execução pronta)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-orange-400 text-xs">⭐</span>
                <span className="text-xs font-medium text-slate-600">Acesso vitalício</span>
              </div>
            </div>
          </div>

          <motion.a 
            href="https://pay.cakto.com.br/z2b2mw9_864932"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleInitiateCheckout}
            animate={{ 
              filter: ["brightness(1)", "brightness(1.1)", "brightness(1)"],
              boxShadow: [
                "0 4px 6px -1px rgba(0, 0, 0, 0.1)", 
                "0 0 10px rgba(34, 197, 94, 0.2)", 
                "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
              ]
            }}
            transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-[#22c55e]/90 text-white font-black py-1.5 px-6 rounded-full shadow-md uppercase text-sm tracking-tight flex items-center justify-center"
          >
            <Download className="inline-block mr-2" size={16} strokeWidth={2} /> QUERO AJUDAR MEU FILHO AGORA
          </motion.a>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full px-6 py-16 bg-brand-light">
        <SectionTitle className="text-center mb-12 px-6">
          💬 O Que Dizem Outros Pais
        </SectionTitle>

        <TestimonialCard 
          img="/testimonial-juliana.webp" 
          name="Juliana Souza" 
          role="Mãe"
          text="Meu filho era muito quieto, depois das atividades ele começou a interagir mais. Mudou muito!"
        />
        <TestimonialCard 
          img="/testimonial-carlos.webp" 
          name="Carlos Mendes" 
          role="Pai"
          text="Material simples e direto. Fácil de aplicar e realmente funciona no dia a dia."
        />
        <TestimonialCard 
          img="/testimonial-fernanda.webp" 
          name="Fernanda Lima" 
          role="Mãe"
          text="Gostei porque não precisa forçar. As atividades ajudam de forma natural."
        />
      </section>

      {/* About Section */}
      <section className="w-full px-6 py-16 bg-page-bg flex flex-col items-center text-center">
        <h3 className="text-2xl font-black text-slate-800 mb-12 px-4 whitespace-nowrap">Sobre o Material</h3>
        
        <div className="w-48 h-48 rounded-full overflow-hidden mb-8 shadow-2xl ring-4 ring-slate-50">
          <img src="/author-material.webp" alt="Material" className="w-full h-full object-cover" />
        </div>

        <div className="max-w-xs space-y-4 text-slate-500 text-sm font-medium leading-relaxed mb-12 px-2">
          <p>
            Este material foi criado para ajudar pais que não sabem como lidar com a timidez dos filhos no dia a dia.
          </p>
          <p>
            A proposta é simples: atividades práticas, fáceis e que ajudam a criança a ganhar confiança aos poucos.
          </p>
          <p>
            Sem pressão, sem técnicas complicadas — apenas ações que funcionam.
          </p>
        </div>

        <div className="w-full divide-y divide-slate-100 border-t border-b border-slate-100 py-4 flex flex-col gap-4">
           <div className="px-4">
              <p className="text-blue-500 font-black text-base flex items-center justify-center gap-2">
                ✅ Fácil de usar
              </p>
           </div>
           <div className="pt-4 px-4">
              <p className="text-green-500 font-black text-base flex items-center justify-center gap-2">
                ✅ Sem necessidade de experiência
              </p>
           </div>
           <div className="pt-4 px-4">
              <p className="text-orange-500 font-black text-base uppercase tracking-wider flex items-center justify-center gap-2">
                ⚡ Aplicação imediata
              </p>
           </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="w-full px-6 py-16 bg-brand-light">
        <div className="bg-white rounded-[2.5rem] p-10 flex flex-col items-center text-center shadow-soft relative overflow-hidden">
          <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mb-8 border border-green-100 text-3xl">
             🛡️
          </div>

          <h3 className="text-2xl font-black text-slate-800 leading-tight mb-6">
            Garantia Incondicional de 7 Dias
          </h3>

          <p className="text-slate-500 text-sm font-medium leading-relaxed mb-12">
            Teste o material por 7 dias. Se não ficar satisfeito, devolvemos seu dinheiro!
          </p>

          <div className="w-full grid grid-cols-1 gap-12 mb-12 px-4">
             <div className="flex flex-col items-center">
                <p className="text-slate-400 font-bold mb-2 uppercase text-[10px] tracking-widest">Baixe</p>
                <p className="text-xs font-semibold text-slate-600">Acesse imediatamente após o pagamento</p>
             </div>
             <div className="flex flex-col items-center">
                <p className="text-slate-400 font-bold mb-2 uppercase text-[10px] tracking-widest">Teste</p>
                <p className="text-xs font-semibold text-slate-600">Use no dia a dia com seu filho</p>
             </div>
             <div className="flex flex-col items-center">
                <p className="text-slate-400 font-bold mb-2 uppercase text-[10px] tracking-widest">Satisfação</p>
                <p className="text-xs font-semibold text-slate-600">100% de reembolso se não gostar</p>
             </div>
          </div>

          <motion.a 
            href="https://pay.cakto.com.br/z2b2mw9_864932"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleInitiateCheckout}
            animate={{ 
              filter: ["brightness(1)", "brightness(1.1)", "brightness(1)"],
              boxShadow: [
                "0 4px 6px -1px rgba(0, 0, 0, 0.1)", 
                "0 0 10px rgba(34, 197, 94, 0.2)", 
                "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
              ]
            }}
            transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-[#22c55e]/90 text-white font-black py-1.5 px-8 rounded-full shadow-md uppercase text-sm tracking-tight flex items-center justify-center"
          >
            <ShieldCheck className="mr-2" size={16} strokeWidth={2} /> COMPRAR COM SEGURANÇA
          </motion.a>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full px-6 py-16 bg-page-bg min-h-[500px]">
        <h3 className="text-2xl font-black text-slate-800 text-center mb-12">❓ Perguntas Frequentes</h3>
        
        <div className="px-2">
          <FAQItem 
            question="Como vou acessar o material?" 
            answer="Após a aprovação do pagamento, você receberá um e-mail com os dados de acesso à nossa plataforma exclusiva para baixar todos os arquivos imediatamente." 
          />
          <FAQItem 
            question="Serve para qualquer idade?" 
            answer="Sim, o material é focado principalmente em crianças que têm dificuldade de interação social, adaptando-se bem desde os primeiros anos escolares até o final do ensino fundamental." 
          />
          <FAQItem 
            question="Funciona mesmo com criança muito tímida?" 
            answer="Sim! O kit foi desenvolvido exatamente para esses casos extremos. As atividades começam de forma muito leve para não gerar desconforto e aumentam o nível de interação gradualmente." 
          />
          <FAQItem 
            question="Preciso ter experiência?" 
            answer="Não. O material é 100% autodidata para os pais. É só seguir o passo a passo dos guias e aplicar as atividades." 
          />
          <FAQItem 
            question="Como funciona a garantia?" 
            answer="Você tem 7 dias inteiros para testar o material. Se sentir que não é para o seu filho, basta nos enviar um e-mail e devolvemos cada centavo, sem perguntas." 
          />
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="w-full px-6 py-20 bg-brand-light flex flex-col items-center text-center">
        <h3 className="text-3xl font-black text-white mix-blend-difference mb-8 tracking-tight">
          🚨 Não Perca Esta Oportunidade!
        </h3>
        
        <p className="text-slate-500 text-sm font-medium mb-10 max-w-xs leading-relaxed">
          Ajude seu filho a se soltar e interagir com outras crianças de forma simples e natural.
        </p>

        <div className="flex flex-col gap-4 mb-10 w-full items-center">
          <div className="flex items-center gap-2 text-slate-400">
            ⏱️
            <span className="text-[10px] font-bold uppercase tracking-widest">Oferta limitada - acaba em breve!</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            ✅
            <span className="text-[10px] font-bold uppercase tracking-widest">Garantia de 7 dias</span>
          </div>
        </div>

        <motion.a 
          href="https://pay.cakto.com.br/z2b2mw9_864932"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleInitiateCheckout}
          animate={{ 
            filter: ["brightness(1)", "brightness(1.1)", "brightness(1)"],
            boxShadow: [
              "0 20px 25px -5px rgba(0, 0, 0, 0.1)", 
              "0 0 15px rgba(34, 197, 94, 0.2)", 
              "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
            ]
          }}
          transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
          whileTap={{ scale: 0.95 }}
          className="w-full max-w-sm bg-[#22c55e]/90 text-white font-black text-base py-1.5 px-6 rounded-full shadow-xl flex items-center justify-center uppercase tracking-tight"
        >
          <Download className="mr-2" size={18} strokeWidth={2} /> QUERO AJUDAR MEU FILHO AGORA
        </motion.a>

        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mt-6">
          Acesso imediato • Pagamento seguro • Garantia de 7 dias
        </p>
      </section>

      {/* Footer */}
      <footer className="w-full bg-slate-900 pt-16 pb-12 px-8 flex flex-col items-center text-center">
        <h2 className="text-white text-2xl font-black mb-1">🎯 Kit Destrava Criança Tímida</h2>
        <p className="text-slate-400 text-xs font-medium mb-8">Ajude seu filho a brilhar no mundo social</p>

        <div className="flex gap-6 mb-12">
          <Instagram className="text-slate-400 hover:text-white transition-colors cursor-pointer" size={24} />
          <Facebook className="text-slate-400 hover:text-white transition-colors cursor-pointer" size={24} />
          <Youtube className="text-slate-400 hover:text-white transition-colors cursor-pointer" size={24} />
        </div>

        <p className="text-slate-500 text-[10px] font-medium tracking-normal">
          © 2026 Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
}
