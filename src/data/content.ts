import {
  Anchor,
  ClipboardList,
  FileCheck,
  Gauge,
  Handshake,
  Layers,
  type LucideIcon,
  MapPinned,
  Package,
  PackageCheck,
  Plane,
  Search,
  ShieldCheck,
  Ship,
  SlidersHorizontal,
  Truck,
} from 'lucide-react'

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
    { label: 'Como Funciona', href: '#como-funciona' },
    { label: 'Produtos', href: '#produtos' },
    { label: 'Sobre Nós', href: '#porque-escolher' },
    { label: 'Contacto', href: '#contacto' },
  ] satisfies NavLink[],
  cta: { label: 'Solicitar Cotação', href: '#cotacao' },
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

export const services = {
  title: 'Uma solução completa de procurement e importação',
  text: 'Cuidamos de todo o processo, da procura do produto à entrega em Moçambique.',
  items: [
    {
      title: 'Procurement na China',
      text: 'Encontramos os produtos e fornecedores ideais, com negociação segura.',
      icon: Search,
    },
    {
      title: 'Compra e Logística',
      text: 'Realizamos a compra, consolidamos a carga e organizamos o transporte.',
      icon: Package,
    },
    {
      title: 'Importação para Moçambique',
      text: 'Acompanhamos o processo até à chegada da mercadoria.',
      icon: FileCheck,
    },
  ] satisfies Item[],
}

export const modes = {
  title: 'Escolha a modalidade de transporte ideal para a sua carga',
  text: 'Soluções flexíveis de acordo com o seu prazo, volume e orçamento.',
  items: [
    {
      title: 'Aéreo',
      text: 'Mais rápido para mercadorias urgentes, leves ou de maior valor.',
      icon: Plane,
      image: 'modo-aereo',
      alt: 'Avião comercial a voar sobre as nuvens ao entardecer',
    },
    {
      title: 'Marítimo',
      text: 'Mais económico para grandes volumes e contentores.',
      icon: Ship,
      image: 'modo-maritimo',
      alt: 'Navio porta-contentores no mar ao pôr do sol',
    },
    {
      title: 'Misto',
      text: 'Combinação estratégica (aéreo, marítimo e terrestre) para optimizar prazo e custo.',
      icon: Truck,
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
    },
    {
      title: 'Procuramos fornecedores',
      text: 'Identificamos e avaliamos as melhores opções na China.',
      icon: Search,
    },
    {
      title: 'Apresentamos a solução',
      text: 'Enviamos a proposta com produto, preço, transporte e prazos.',
      icon: FileCheck,
    },
    {
      title: 'Compra e envio',
      text: 'Realizamos a compra, preparamos a carga e organizamos o transporte.',
      icon: PackageCheck,
    },
    {
      title: 'Acompanhamento',
      text: 'Acompanhamos todo o processo até à entrega em Moçambique.',
      icon: MapPinned,
    },
  ] satisfies Item[],
}

export const whyUs = {
  title: 'O seu parceiro estratégico de confiança',
  text: 'Mais do que logística, oferecemos uma parceria completa para tornar as suas importações da China simples, seguras e eficientes.',
  items: [
    { title: 'Serviço completo (end‑to‑end)', icon: Layers },
    { title: 'Apoio na procura de produtos', icon: Search },
    { title: 'Diferentes modalidades de envio', icon: Anchor },
    { title: 'Acompanhamento do processo', icon: ShieldCheck },
    { title: 'Soluções ajustadas a cada carga', icon: SlidersHorizontal },
    { title: 'Foco em eficiência e confiança', icon: Handshake },
  ] satisfies { title: string; icon: LucideIcon }[],
  highlight: { icon: Gauge },
}

export const finalCta = {
  title: 'Pronto para importar da China para Moçambique?',
  text: 'Fale connosco e receba apoio para encontrar o produto certo e definir a melhor solução de importação.',
  primary: 'Solicitar Cotação',
  secondary: 'Falar no WhatsApp',
}
