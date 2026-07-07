export type Language = 'pt' | 'en';

export interface SoftwareProduct {
  id: string;
  name: string;
  descriptionEn: string;
  descriptionPt: string;
  category: 'petroleum' | 'gas' | 'biofuels' | 'utility';
  releaseYear: number;
  version: string;
  badge: string;
  downloads: string;
  portfolioUrl?: string;
  techSpecs?: {
    language: string;
    database: string;
    framework: string;
    featuresEn: string[];
    featuresPt: string[];
  };
}

export const softwareCatalog: SoftwareProduct[] = [
  {
    id: 'copia-seis',
    name: 'COPIA Seis',
    descriptionEn: 'AI-Powered Advanced Seismic Interpretation. Automatic horizon tracking, 3D structural attributes, and multi-platform cloud integration.',
    descriptionPt: 'Interpretação sísmica avançada assistida por IA. Automação de horizontes, atributos estruturais 3D e integração em nuvem multiplataforma.',
    category: 'petroleum',
    releaseYear: 2024,
    version: 'v6.2.1',
    badge: 'AI-Powered',
    downloads: '12K',
    portfolioUrl: 'https://cgc-angola.com/copia-seis',
    techSpecs: {
      language: 'Python / C++',
      database: 'PostgreSQL / Spanner',
      framework: 'TensorFlow / PyTorch / Qt',
      featuresEn: [
        'Automatic 3D seismic horizon auto-tracking',
        'Deep learning fault detection & attributes',
        'Direct multi-platform cloud export formats',
        'Immersive geological structural maps generation'
      ],
      featuresPt: [
        'Rastreio automático de horizontes sísmicos 3D',
        'Deteção de falhas geológicas por aprendizagem profunda',
        'Exportação direta para formatos em nuvem multiplataforma',
        'Geração imersiva de mapas estruturais geológicos'
      ]
    }
  },
  {
    id: 'copia-dynamicsim',
    name: 'COPIA DynamicSim',
    descriptionEn: 'ML-Powered Gas and Condensate Simulator. Real-time PVT behavior modeling, recovery strategy optimization, and risk mitigation.',
    descriptionPt: 'Simulador de reservatórios de gás e condensado impulsionado por Machine Learning. Modelagem PVT em tempo real, otimização de recuperação e mitigação de riscos.',
    category: 'gas',
    releaseYear: 2023,
    version: 'v4.0.8',
    badge: 'ML Reservoir',
    downloads: '8.4K',
    portfolioUrl: 'https://cgc-angola.com/copia-dynamicsim',
    techSpecs: {
      language: 'C++ / CUDA / Rust',
      database: 'TimescaleDB / Redis',
      framework: 'ONNX Runtime / WebGL',
      featuresEn: [
        'Real-time PVT fluid equation-of-state simulator',
        'ML-based recovery strategy scenario scoring',
        'Massively parallelized reservoir grid simulations',
        'Live thermodynamic phase behavior visualization'
      ],
      featuresPt: [
        'Simulador em tempo real de equação de estado de fluidos PVT',
        'Avaliação de cenários de recuperação baseada em ML',
        'Simulações massivamente paralelas de malha de reservatório',
        'Visualização ao vivo do comportamento termodinâmico de fases'
      ]
    }
  },
  {
    id: 'copia-digital-lab',
    name: 'COPIA Digital Lab',
    descriptionEn: '3D integrated digital platform for engineering, geosciences, and construction. Multi-service architecture, AI planning, inspection, and environmental impact audits.',
    descriptionPt: 'Plataforma digital integrada em ambiente 3D para Engenharia, Geociências e Construção Civil. Planeamento com IA, fiscalização, controle de qualidade e relatórios ambientais.',
    category: 'biofuels',
    releaseYear: 2025,
    version: 'v1.5.0',
    badge: '3D Platform',
    downloads: '5.2K',
    portfolioUrl: 'https://cgc-angola.com/copia-digital-lab',
    techSpecs: {
      language: 'TypeScript / Go',
      database: 'PostgreSQL / MinIO',
      framework: 'React / Three.js / WebXR',
      featuresEn: [
        'Real-time 3D spatial construction visualization',
        'AI-driven environmental impact & carbon audit reporting',
        'Multi-service REST API with military-grade encryption',
        'Offline-capable inspect & survey report generator'
      ],
      featuresPt: [
        'Visualização espacial 3D em tempo real de obras',
        'Relatórios de impacto ambiental e carbono baseados em IA',
        'API REST multi-serviços com encriptação de nível militar',
        'Gerador de relatórios de vistoria operacional offline'
      ]
    }
  },
  {
    id: 'copia-colect',
    name: 'COPIA Colect',
    descriptionEn: 'Installable offline Progressive Web App (PWA) for high-accuracy GPS coordinates collection, field mapping, elevation profiling, and JSON/GPX/KML formats export.',
    descriptionPt: 'Aplicação PWA instalável offline para coleta de coordenadas GPS, mapeamento de campo, perfil de elevação e exportação de ficheiros nos formatos JSON, GPX e KML.',
    category: 'utility',
    releaseYear: 2026,
    version: 'v2.1.0',
    badge: 'PWA Offline',
    downloads: '18.7K',
    portfolioUrl: 'https://cgc-angola.com/copia-colect',
    techSpecs: {
      language: 'TypeScript / JavaScript',
      database: 'IndexedDB / LocalStorage',
      framework: 'React / Leaflet / Workbox',
      featuresEn: [
        '100% offline geolocated survey points registration',
        'Dynamic elevation profiling & path calculation',
        'Direct GPX, KML, and geo-JSON export formats',
        'Fully installable PWA with backgrounds sync triggers'
      ],
      featuresPt: [
        'Registo de pontos de vistoria geolocalizados 100% offline',
        'Cálculo dinâmico de perfil de elevação e trajetórias',
        'Formatos de exportação direta em GPX, KML e geo-JSON',
        'PWA totalmente instalável com sincronização em segundo plano'
      ]
    }
  }
];

export const translations = {
  pt: {
    // Navbar
    navHome: 'Início',
    navAbout: 'Sobre Nós',
    navFeatures: 'Áreas',
    navSoftware: 'Softwares',
    navPlaybook: 'Playbook',
    navFaq: 'Dúvidas',
    navContact: 'Contacto',
    navEst: 'DPDT • CGC',
    navTogglePlaybook: 'Design System',
    navBackHome: 'Voltar ao Início',

    // Hero
    heroPill: 'COPIA DPDT 2026',
    heroPillText: 'Pesquisa, Desenvolvimento e Tecnologia',
    heroPillAction: 'Explorar softwares',
    heroTitle: 'Inovação e Inteligência Artificial para o Setor de Energia',
    heroSubtitle: 'Departamento estratégico da Copia Group of Companies, SA. Desenvolvemos softwares avançados com Inteligência Artificial e Machine Learning aplicados à exploração de Petróleo, Gás Natural e Biocombustíveis.',
    heroBtnPrimary: 'Explorar Softwares',
    heroBtnSecondary: 'Entrar em Contacto',
    heroTerminalHeader: 'dpdt.copia.io/terminal',
    heroStatsUsers: 'Terminais Ativos',
    heroStatsUptime: 'Disponibilidade de API',
    heroStatsSpeed: 'Compilação de Recursos',

    // Features / Areas of Action
    featTitle: 'Porquê Escolher os Nossos Sistemas',
    featSubtitle: 'Tecnologias Avançadas para o Setor de Energia',
    featDesc: 'Desenvolvemos soluções integradas de software de alta performance que utilizam inteligência artificial avançada, simulação termodinâmica tridimensional e resiliência offline para transformar dados complexos de geociências em decisões estratégicas rápidas e seguras.',
    feat1Title: 'COPIA Seis (Interpretação Sísmica)',
    feat1Desc: 'Interpretação automatizada de dados geológicos e horizontes sísmicos 3D através de inteligência artificial de ponta, diminuindo o tempo de análise de semanas para horas.',
    feat2Title: 'COPIA DynamicSim (Termodinâmica)',
    feat2Desc: 'Simulador de reservatórios de gás natural de alta precisão com análises PVT avançadas e modelagem de escoamento dinâmico em conformidade regulatória.',
    feat3Title: 'COPIA Digital Lab (Engenharia 3D)',
    feat3Desc: 'Plataforma integrada em ambiente 3D para engenharia, geociências e construção, com planeamento baseado em IA e monitorização de impacto ambiental.',
    feat4Title: 'COPIA Colect (Mapeamento de Campo)',
    feat4Desc: 'Aplicação PWA instalável offline para coleta precisa de coordenadas GPS e GIS em campo, com sincronização automática e resiliência total onshore/offshore.',

    // Software Hub
    hubTitle: 'Suíte de Softwares DPDT',
    hubSubtitle: 'Apresentação oficial das plataformas digitais e simuladores de alta precisão desenvolvidos pela Copia Group.',
    hubPlaceholderSearch: 'Pesquisar software por nome...',
    hubFilterCategory: 'Filtrar por Área',
    hubFilterYear: 'Filtrar por Ano',
    hubAll: 'Todos',
    hubCategoryPetroleum: 'Petróleo',
    hubCategoryGas: 'Gás Natural',
    hubCategoryBiofuels: 'Biocombustíveis',
    hubCategoryUtility: 'Utilitários & Campo',
    hubColName: 'Software',
    hubColCategory: 'Categoria',
    hubColYear: 'Lançamento',
    hubColDownloads: 'Downloads',
    hubNoResults: 'Nenhum software encontrado com os filtros selecionados.',
    hubDetailsBtn: 'Obter Acesso',
    hubPortfolioBtn: 'Visualizar Portfólio',
    hubSpecsTitle: 'Especificações Técnicas e Portfólio',
    hubCloseBtn: 'Fechar',
    hubAddBtn: 'Publicar Novo Software',
    hubModalTitle: 'Publicar Novo Software no Catálogo DPDT',
    hubModalName: 'Nome do Software',
    hubModalCategory: 'Área do Software',
    hubModalYear: 'Ano de Lançamento',
    hubModalVersion: 'Versão Inicial',
    hubModalBadge: 'Etiqueta (ex: Estável, Beta, IA)',
    hubModalDescPt: 'Descrição em Português',
    hubModalDescEn: 'Descrição em Inglês (Opcional)',
    hubModalSubmit: 'Publicar no Catálogo',
    hubModalCancel: 'Cancelar',

    // Showcase
    showcaseLabel: 'COPIA Colect • Mobilidade Georreferenciada',
    showcaseTitle: 'COPIA Colect: Coleta de campo de alta precisão e resiliência offline.',
    showcaseDesc: 'Concebido especificamente para equipas onshore e offshore, o COPIA Colect é uma aplicação PWA instalável que permite o mapeamento de ativos georreferenciados, sondagens geotécnicas, e registo de pontos GPS mesmo em cenários de conectividade nula. Sincronização inteligente imediata quando volta a ter sinal.',

    // Stats
    statsMetric1: 'Licenças Ativas',
    statsMetric2: 'Volume Processado',
    statsMetric3: 'Projetos Globais',

    // FAQ
    faqTitle: 'Perguntas Frequentes',
    faqSubtitle: 'Esclarecimentos sobre tecnologias, parcerias e segurança de dados',
    faqQ1: 'Como a IA do COPIA Seis otimiza a interpretação sísmica?',
    faqA1: 'O COPIA Seis utiliza redes neurais profundas para rastrear horizontes sísmicos tridimensionais de forma contínua, reduzindo o tempo de mapeamento de semanas para poucas horas, com alta precisão matemática.',
    faqQ2: 'O simulador COPIA DynamicSim requer conexão à nuvem?',
    faqA2: 'Não. Embora ele ofereça integração multiplataforma opcional na nuvem do Copia Group, seu motor de modelagem termodinâmica PVT e Machine Learning roda localmente, garantindo o sigilo de dados confidenciais do reservatório.',
    faqQ3: 'O COPIA Colect funciona em locais sem cobertura de internet?',
    faqA3: 'Sim! É uma PWA de alto desempenho projetada especificamente para operações de campo offline. Ela armazena coordenadas GPS, elevações e polígonos no dispositivo e exporta para JSON, GPX ou KML diretamente.',

    // CTA
    ctaTitle: 'Impulsione a Eficiência da sua Operação de Energia',
    ctaSubtitle: 'Descubra como os softwares de IA e geociências desenvolvidos pelo DPDT podem transformar a produtividade de sua empresa.',
    ctaPlaceholder: 'Insira seu email corporativo',
    ctaBtn: 'Fale Connosco',

    // Theme info
    themeDark: 'Modo Escuro',
    themeLight: 'Modo Claro',
    languageLabel: 'Idioma',
  },
  en: {
    // Navbar
    navHome: 'Home',
    navAbout: 'About Us',
    navFeatures: 'Sectors',
    navSoftware: 'Softwares',
    navPlaybook: 'Playbook',
    navFaq: 'FAQ',
    navContact: 'Contact',
    navEst: 'DPDT • CGC',
    navTogglePlaybook: 'Design System',
    navBackHome: 'Back to Home',

    // Hero
    heroPill: 'COPIA DPDT 2026',
    heroPillText: 'Research, Development & Technology',
    heroPillAction: 'Explore softwares',
    heroTitle: 'Innovation and Artificial Intelligence for the Energy Sector',
    heroSubtitle: 'Strategic innovation department of Copia Group of Companies, SA. Developing advanced software powered by AI and Machine Learning applied to Petroleum, Natural Gas, and Biofuels.',
    heroBtnPrimary: 'Explore Softwares',
    heroBtnSecondary: 'Get in Touch',
    heroTerminalHeader: 'dpdt.copia.io/terminal',
    heroStatsUsers: 'Active Endpoints',
    heroStatsUptime: 'API Availability',
    heroStatsSpeed: 'Asset Compilation',

    // Features / Areas of Action
    featTitle: 'Why Choose Our Systems',
    featSubtitle: 'Advanced Technologies for the Energy Sector',
    featDesc: 'We develop high-performance integrated software solutions leveraging advanced AI, 3D thermodynamic simulation, and offline resilience to transform complex geosciences data into rapid, safe, and strategic decisions.',
    feat1Title: 'COPIA Seis (Seismic Interpretation)',
    feat1Desc: 'Automated 3D seismic horizon and geological data interpretation powered by state-of-the-art AI, cutting analysis time from weeks to hours.',
    feat2Title: 'COPIA DynamicSim (Thermodynamics)',
    feat2Desc: 'High-precision natural gas reservoir simulator with advanced PVT analyses and dynamic flow modeling for complete regulatory compliance.',
    feat3Title: 'COPIA Digital Lab (3D Engineering)',
    feat3Desc: 'Integrated 3D environment for engineering, geosciences, and construction, featuring AI-driven planning and environmental impact monitoring.',
    feat4Title: 'COPIA Colect (Field Mapping)',
    feat4Desc: 'Installable offline PWA for high-precision GPS coordinate and GIS field collection, featuring automatic synchronization and onshore/offshore resilience.',

    // Software Hub
    hubTitle: 'DPDT Software Portfolio',
    hubSubtitle: 'Official directory of high-precision digital platforms and simulators developed by the Copia Group.',
    hubPlaceholderSearch: 'Search software by name...',
    hubFilterCategory: 'Filter by Sector',
    hubFilterYear: 'Filter by Year',
    hubAll: 'All',
    hubCategoryPetroleum: 'Petroleum',
    hubCategoryGas: 'Natural Gas',
    hubCategoryBiofuels: 'Biofuels',
    hubCategoryUtility: 'Utility & Field',
    hubColName: 'Software',
    hubColCategory: 'Category',
    hubColYear: 'Released',
    hubColDownloads: 'Downloads',
    hubNoResults: 'No software found matching the active filters.',
    hubDetailsBtn: 'Request Access',
    hubPortfolioBtn: 'View Portfolio Specs',
    hubSpecsTitle: 'Technical Specifications & Portfolio',
    hubCloseBtn: 'Close',
    hubAddBtn: 'Publish New Software',
    hubModalTitle: 'Publish New Software to DPDT Catalog',
    hubModalName: 'Software Name',
    hubModalCategory: 'Software Sector',
    hubModalYear: 'Release Year',
    hubModalVersion: 'Initial Version',
    hubModalBadge: 'Badge (e.g. Stable, Beta, AI)',
    hubModalDescPt: 'Description in Portuguese',
    hubModalDescEn: 'Description in English (Optional)',
    hubModalSubmit: 'Publish to Directory',
    hubModalCancel: 'Cancel',

    // Showcase
    showcaseLabel: 'COPIA Colect • Georeferenced Mobility',
    showcaseTitle: 'COPIA Colect: High-precision field collection with absolute offline resilience.',
    showcaseDesc: 'Engineered specifically for onshore and offshore field operations, COPIA Colect is an installable PWA designed to map georeferenced assets, perform geotechnical surveys, and log high-accuracy GPS coordinates in absolute dead-zone environments. Intelligent automatic sync kicks in the moment you reconnect.',

    // Stats
    statsMetric1: 'Active Licenses',
    statsMetric2: 'Volume Handled',
    statsMetric3: 'Global Projects',

    // FAQ
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Insights into our advanced technologies, partnerships, and data security',
    faqQ1: 'How does COPIA Seis optimize seismic interpretation using AI?',
    faqA1: 'COPIA Seis uses deep convolutional neural networks to perform automated 3D seismic horizon tracking, shifting mapping times from weeks to mere hours with robust mathematical certainty.',
    faqQ2: 'Does the COPIA DynamicSim simulator require internet access?',
    faqA2: 'No. While it offers cloud integration for remote collaboration, its core thermodynamic PVT and Machine Learning modeling engines execute locally, securing proprietary reservoir data.',
    faqQ3: 'How does COPIA Colect handle GPS coordinates in remote sites?',
    faqA3: 'Yes! It is built as a high-performance Progressive Web App (PWA) designed for disconnected field tasks. It caches GPS points, paths, and polygons offline, exporting seamlessly to JSON, GPX, or KML files.',

    // CTA
    ctaTitle: 'Maximize Your Energy Operation’s Efficiency',
    ctaSubtitle: 'Explore how AI-powered geosciences software developed by DPDT can transform your workflows and industrial productivity.',
    ctaPlaceholder: 'Enter your corporate email',
    ctaBtn: 'Contact Us',

    // Theme info
    themeDark: 'Dark Mode',
    themeLight: 'Light Mode',
    languageLabel: 'Language',
  }
};
