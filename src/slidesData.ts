import { Eye, TrendingUp, Target, Map, ShieldCheck, Zap, BarChart3, ZapOff } from 'lucide-react';

export const slides = [
  {
    type: 'hero',
    title: 'Não é um Aplicativo. É Gestão e Previsibilidade.',
    subtitle: 'A Kopilot transforma equipes externas em operações previsíveis, lucrativas e controladas.',
    cta: 'Veja o Método',
    highlight: 'Controle Total do Campo.'
  },
  {
    type: 'definition',
    title: 'O que é a Kopilot (de verdade)',
    subtitle: 'Kopilot não é um app. É um sistema de gestão e previsibilidade de vendas externas.',
    items: [
      { icon: Zap, title: 'Tecnologia', desc: 'App intuitivo + Dashboard estratégico' },
      { icon: BarChart3, title: 'Método', desc: 'Acompanhamento comercial comercial' },
      { icon: ShieldCheck, title: 'Disciplina', desc: 'Execução em campo com dados reais' }
    ],
    footer: 'O cliente não compra rastreamento. Ele compra controle, clareza e previsibilidade de receita.'
  },
  {
    type: 'content',
    title: 'O Problema Real',
    description: 'Empresas com vendedores externos sofrem com perdas invisíveis e falta de dados reais.',
    points: [
      { icon: Eye, text: 'Não sabe se o vendedor foi mesmo ao cliente' },
      { icon: BarChart3, text: 'Não sabe quantas visitas viram venda' },
      { icon: Map, text: 'Não sabe qual região dá mais lucro' },
      { icon: ZapOff, text: 'Depende de relatórios manuais ou WhatsApp' },
      { icon: ZapOff, text: 'Não consegue prever faturamento com segurança' }
    ],
    feeling: '“Eu pago vendedor, mas não tenho controle do campo.”'
  },
  {
    type: 'grid',
    title: 'O Que Entregamos na Prática',
    items: [
      {
        icon: Eye,
        title: 'Visibilidade Total',
        desc: 'Onde cada um está, rotas e produtividade em tempo real. Fim do "acho que ele foi".'
      },
      {
        icon: Target,
        title: 'Produtividade Real',
        desc: 'Entenda quem realmente trabalha e gera resultado. Decisões baseadas em dados, não em simpatia.'
      },
      {
        icon: Map,
        title: 'Clareza por Região',
        desc: 'Descubra onde investir mais força de vendas e onde está perdendo tempo e dinheiro.'
      },
      {
        icon: TrendingUp,
        title: 'Previsibilidade',
        desc: 'Ajuste metas e corrija a rota antes do mês acabar. Menos susto no fechamento.'
      }
    ]
  },
  {
    type: 'comparison',
    title: 'Mudança de Vida (Antes x Depois)',
    before: [
      'Gestão no WhatsApp / "Feeling"',
      'Relatórios "copiados e colados"',
      'Falta de confiança no time',
      'Reunião baseada em desculpa'
    ],
    after: [
      'Gestão em Tempo Real',
      'Dados 100% Confiáveis',
      'Time Disciplinado e Focado',
      'Meta Previsível e Escalável'
    ]
  },
  {
    type: 'pitch',
    title: 'Pitch de Ouro',
    quote: 'A Kopilot ajuda empresas com vendedores externos a terem controle total do campo e previsibilidade de vendas, acompanhando em tempo real a jornada de cada vendedor.',
    not: [
      'Não é só GPS',
      'Não é microgerenciamento',
      'Não é CRM tradicional'
    ],
    is: 'É gestão estratégica do campo.'
  },
  {
    type: 'anchoring',
    title: 'Por que empresas compram?',
    subtitle: 'Elas compram para parar de "apagar incêndio" e escalar sem contratar no escuro.',
    points: [
      { text: 'Perda de produtividade invisível', value: 'R$ 2.500+' },
      { text: 'Vendas perdidas no campo', value: 'R$ 5.000+' },
      { text: 'Crescimento sem controle', value: 'Alto Risco' }
    ],
    total: 'Custo de Inação: R$ 7.500+/mês',
    but: 'Invista em controle e tenha faturamento previsível.'
  },
  {
    type: 'plans',
    title: 'Escolha seu Plano',
    subtitle: 'Foco total em ROI e controle da equipe externa.',
    plans: [
      {
        name: 'Starter',
        price: 'R$97',
        desc: 'Organização básica e roteirização.',
        features: ['Até 3 usuários', 'Roteirização automática', 'Rastreamento GPS', 'Suporte por email'],
        highlight: false
      },
      {
        name: 'Pro',
        price: 'R$197',
        desc: 'Controle total e previsibilidade real.',
        features: ['Até 10 usuários', 'Relatórios por voz com IA', 'Rastreamento em tempo real', 'Dashboard de produtividade'],
        highlight: true,
        tag: 'Mais popular'
      },
      {
        name: 'Enterprise',
        price: 'Consultar',
        desc: 'Operações customizadas e escaláveis.',
        features: ['Usuários ilimitados', 'API e Integrações', 'Gerente de conta dedicado', 'SLA Garantido'],
        highlight: false
      }
    ]
  },
  {
    type: 'implementation',
    title: 'Sucesso Garantido',
    subtitle: 'Nós garantimos que seu time vai usar e os dados vão aparecer.',
    offer: 'Consultoria de Implementação',
    price: 'R$ 899,90',
    items: [
      'Configuração do Dashboard Estratégico',
      'Treinamento Completo do Time de Campo',
      'Método de Acompanhamento Comercial',
      'Suporte focado em ROI imediato'
    ],
    cta: 'Quero Resultados Imediatos'
  }
];
