import {
  ClipboardList,
  FileCheck,
  type LucideIcon,
  MapPinned,
  PackageCheck,
  Search,
} from 'lucide-react'
import procurementIcon from '@/assets/icons/servico-procurement.svg'
import logisticaIcon from '@/assets/icons/servico-logistica.svg'
import importacaoIcon from '@/assets/icons/servico-importacao.svg'
import camadasIcon from '@/assets/icons/parceiro-layers.svg'
import lupaIcon from '@/assets/icons/parceiro-search.svg'
import ancoraIcon from '@/assets/icons/parceiro-anchor.svg'
import escudoIcon from '@/assets/icons/parceiro-shield.svg'
import controlosIcon from '@/assets/icons/parceiro-sliders.svg'
import apertoIcon from '@/assets/icons/parceiro-handshake.svg'

/** Fonte única de todo o texto do site. */

// TODO: confirmar com o cliente. Valores copiados do wireframe (provisórios).
export const company = {
  name: 'The Vision Procurement',
  tagline: 'Soluções completas de procurement e importação da China para Moçambique.',
  phone: '+258 84 000 0000',
  whatsappNumber: '258840000000',
  email: 'geral@thevisionprocurement.co.mz',
  address: 'Maputo, Moçambique',
  /** Só aparecem no rodapé as redes com URL preenchido. */
  socials: [] as { label: string; short: string; url: string }[],
}

export const whatsappUrl = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
  'Olá! Gostaria de solicitar uma cotação.',
)}`

/** Nomes base das imagens geradas por scripts/optimize-images.mjs. */
export const images = { hero: 'hero', cta: 'cta-porto' }

export interface NavLink {
  label: string
  href: string
  children?: { label: string; href: string }[]
}

export const navigation = {
  links: [
    { label: 'Início', href: '#inicio' },
    {
      label: 'Serviços',
      href: '#servicos',
      children: [
        { label: 'Procurement', href: '#servicos' },
        { label: 'Compra e Logística', href: '#servicos' },
        { label: 'Importação', href: '#servicos' },
      ],
    },
    { label: 'Produtos', href: '#produtos' },
    { label: 'Como Funciona', href: '#como-funciona' },
    { label: 'Sobre Nós', href: `${import.meta.env.BASE_URL}sobre.html` },
    { label: 'Contacto', href: `${import.meta.env.BASE_URL}contacto.html` },
  ] satisfies NavLink[],
  cta: { label: 'Solicitar Cotação', href: `${import.meta.env.BASE_URL}contacto.html` },
}

export const hero = {
  title: 'Encontramos, compramos e importamos da China para Moçambique.',
  text: 'Uma solução completa para localizar produtos e fornecedores na China, realizar a compra e organizar o transporte internacional até Moçambique.',
  primaryCta: 'Solicitar Cotação',
  secondaryCta: 'Falar no WhatsApp',
  route: {
    label: 'Rota',
    ariaLabel: 'Rota internacional da China para Moçambique',
    from: { code: 'CHN', name: 'China' },
    to: { code: 'MOZ', name: 'Moçambique' },
  },
}

type Item = { title: string; text: string; icon: LucideIcon }

/** `progress` (0 a 1) é a posição do passo ao longo da trajetória da secção "Como funciona". */
type StepItem = Item & { progress: number }

export const services = {
  title: 'Uma solução completa de procurement e importação',
  text: 'Cuidamos de todo o processo, da procura do produto à entrega em Moçambique.',
  items: [
    {
      title: 'Procurement na China',
      text: 'Encontramos os produtos e fornecedores ideais, com negociação segura.',
      image: procurementIcon,
      imageLayout: { size: 99, right: -13, bottom: -12 },
    },
    {
      title: 'Compra e Logística',
      text: 'Realizamos a compra, consolidamos a carga e organizamos o transporte.',
      image: logisticaIcon,
      imageLayout: { size: 98, right: -1, bottom: -15 },
    },
    {
      title: 'Importação para Moçambique',
      text: 'Acompanhamos o processo até à chegada da mercadoria.',
      image: importacaoIcon,
      imageLayout: { size: 100, right: -5, bottom: -5 },
    },
  ] satisfies {
    title: string
    text: string
    image: string
    /** Tamanho e deslocamento (px) do ícone, a partir do canto inferior direito do cartão. */
    imageLayout: { size: number; right: number; bottom: number }
  }[],
}

export const modes = {
  title: 'Escolha a modalidade de transporte ideal para a sua carga',
  text: 'Soluções flexíveis de acordo com o seu prazo, volume e orçamento.',
  items: [
    {
      title: 'Aéreo',
      text: 'Mais rápido para mercadorias urgentes, leves ou de maior valor.',
      image: 'modo-aereo',
      alt: 'Avião comercial a voar sobre as nuvens ao entardecer',
    },
    {
      title: 'Marítimo',
      text: 'Mais económico para grandes volumes e contentores.',
      image: 'modo-maritimo',
      alt: 'Navio porta-contentores no mar ao pôr do sol',
    },
    {
      title: 'Misto',
      text: 'Combinação estratégica (aéreo, marítimo e terrestre) para optimizar prazo e custo.',
      image: 'modo-misto',
      alt: 'Camião com contentor numa autoestrada ao pôr do sol',
    },
  ],
}

export const products = {
  title: 'O que podemos ajudar a encontrar e importar',
  text: 'Diversas categorias de produtos e materiais para diferentes necessidades.',
  items: [
    {
      title: 'Materiais de Construção',
      image: 'prod-construcao',
      alt: 'Blocos, tijolos, cimento, vergalhões e chapa metálica',
    },
    {
      title: 'Equipamentos Industriais',
      image: 'prod-equipamentos',
      alt: 'Empilhadora, quadro elétrico, motor, bomba e compressor',
    },
    {
      title: 'Mobiliário',
      image: 'prod-mobiliario',
      alt: 'Secretária, cadeiras, armários e estantes de escritório',
    },
    {
      title: 'Produtos Electrónicos',
      image: 'prod-eletronicos',
      alt: 'Portátil, tablet, telemóvel, câmara, relógio e auscultadores',
    },
    {
      title: 'Peças e Acessórios',
      image: 'prod-pecas',
      alt: 'Disco de travão, amortecedor, rolamento, filtros e velas',
    },
    {
      title: 'Suprimentos Diversos',
      image: 'prod-suprimentos',
      alt: 'Caixas de cartão, palete, película, fita e leitor de códigos',
    },
  ],
}

export const steps = {
  title: 'Um processo simples, seguro e transparente',
  text: 'Acompanhamos cada etapa para que importe com tranquilidade.',
  items: [
    {
      title: 'O seu pedido',
      text: 'Informe o produto ou material que pretende.',
      icon: ClipboardList,
      progress: 0.08,
    },
    {
      title: 'Procuramos fornecedores',
      text: 'Identificamos e avaliamos as melhores opções na China.',
      icon: Search,
      progress: 0.29,
    },
    {
      title: 'Apresentamos a solução',
      text: 'Enviamos a proposta com produto, preço, transporte e prazos.',
      icon: FileCheck,
      progress: 0.5,
    },
    {
      title: 'Compra e envio',
      text: 'Realizamos a compra, preparamos a carga e organizamos o transporte.',
      icon: PackageCheck,
      progress: 0.72,
    },
    {
      title: 'Acompanhamento',
      text: 'Acompanhamos todo o processo até à entrega em Moçambique.',
      icon: MapPinned,
      progress: 0.94,
    },
  ] satisfies StepItem[],
}

export const whyUs = {
  titleLead: 'O seu parceiro',
  titleAccent: 'estratégico de confiança',
  text: 'Mais do que logística, oferecemos uma parceria completa para tornar as suas importações da China simples, seguras e eficientes.',
  items: [
    { title: 'Serviço completo (end‑to‑end)', image: camadasIcon },
    { title: 'Apoio na procura de produtos', image: lupaIcon },
    { title: 'Diferentes modalidades de envio', image: ancoraIcon },
    { title: 'Acompanhamento do processo', image: escudoIcon },
    { title: 'Soluções ajustadas a cada carga', image: controlosIcon },
    { title: 'Foco em eficiência e confiança', image: apertoIcon },
  ] satisfies { title: string; image: string }[],
}

export const finalCta = {
  title: 'Pronto para importar da China para Moçambique?',
  text: 'Fale connosco e receba apoio para encontrar o produto certo e definir a melhor solução de importação.',
  primary: 'Solicitar Cotação',
  secondary: 'Falar no WhatsApp',
}

// TODO: confirmar com o cliente. Respostas redigidas sem prazos, valores ou taxas (dependem de cada pedido).
export const faq = {
  title: 'Perguntas frequentes',
  text: 'As dúvidas mais comuns de quem quer importar da China para Moçambique.',
  items: [
    {
      question: 'Que tipo de produtos podem ser importados?',
      answer:
        'Materiais de construção, máquinas e equipamentos, mobiliário, produtos para o dia a dia e muito mais. Se não encontra a sua categoria, fale connosco: procuramos o produto e o fornecedor certos para si.',
    },
    {
      question: 'Como pedir uma cotação?',
      answer:
        'Basta indicar o produto ou material que pretende, a quantidade e o destino em Moçambique. Analisamos o pedido e enviamos uma proposta com produto, preço, transporte e prazos.',
    },
    {
      question: 'Quais são as modalidades de transporte?',
      answer:
        'Trabalhamos com transporte aéreo, marítimo e misto. O aéreo é o mais rápido, o marítimo o mais económico para grandes volumes e o misto combina as duas soluções conforme a sua carga.',
    },
    {
      question: 'Quanto tempo demora uma importação?',
      answer:
        'Depende do produto, do fornecedor e da modalidade escolhida. Na proposta indicamos sempre o prazo previsto para o seu pedido, antes de avançar com a compra.',
    },
    {
      question: 'Vocês tratam de todo o processo?',
      answer:
        'Sim. Acompanhamos o pedido de ponta a ponta: procura de fornecedores, negociação, compra, preparação da carga, transporte e entrega em Moçambique.',
    },
    {
      question: 'Posso acompanhar o meu pedido?',
      answer:
        'Sim. Mantemos o contacto consigo em cada etapa, para que saiba sempre em que ponto está a sua importação.',
    },
  ],
}

// TODO: confirmar com o cliente os meios de pagamento aceites (M-Pesa, e-Mola e transferência vêm do sistema; mKesh, cartões e PayPal por validar).
export const payments = {
  title: 'Métodos de pagamento',
  text: 'Pague com a solução que lhe for mais conveniente.',
}
