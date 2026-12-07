export type LibraryItem = {
  slug: string;
  title: string;
  category: string;
  imageSrc: string;
  publishedAt?: string;
  summary?: string;
  contentUrl: string;
  externalLinkText?: string;
};

export const libraryItems: LibraryItem[] = [
  {
    slug: "guia-tecnico-para-construcao-e-manutencao-de-abrigos-e-canis",
    title: "Guia Técnico para Construção e Manutenção de Abrigos e Canis",
    category: "Guias/Manuais",
    imageSrc:
      "/assets/img/library/guia-tecnico-para-construcao-e-manutencao-de-abrigos-e-canis.jpg",
    publishedAt: "05/08/2026",
    summary:
      "Conselho Regional de Medicina Veterinária do Estado do Paraná (CRMV-PR) | 2016\n\nNos últimos anos a sociedade brasileira sofreu uma série de transformações nas relações entre seres humanos e animais, o que ensejou o surgimento de protetores e abrigos. Isso levou à necessidade de orientações técnicas para a construção e manutenção destes locais, contribuindo para que não se tornem fatores críticos na qualidade de vida para os animais abrigados.\n\nO guia não tem a pretensão de ditar regras, mas sim contribuir para que as pessoas e instituições com intuito de abrigar animais o façam da melhor maneira possível; serve também de orientação aos responsáveis técnicos, no exercício de suas funções junto a estas instituições, e como base para a fiscalização do CRMV-PR nas questões relativas a abrigos e canis.\n\nO conteúdo aborda a diferença entre abrigos e canis comerciais, orientações técnicas referentes à estrutura física e a estrutura mínima sugerida, considerações sobre rotina e aspectos sanitários (medidas referentes às instalações, aos funcionários e aos animais), bem-estar animal, políticas de controle populacional, programa de adoção e guarda responsável, além de anexos com as atividades do proprietário do estabelecimento e do responsável técnico do canil.",
    contentUrl: "/assets/pdf/Guia-Canil-e-Abrigo.pdf",
  },
  {
    slug: "guidelines-for-the-design-and-management-of-animal-shelters",
    title: "Guidelines for the design and management of animal shelters",
    category: "Guias/Manuais",
    imageSrc:
      "/assets/img/library/guidelines-for-the-design-and-management-of-animal-shelters.jpg",
    publishedAt: "05/08/2026",
    summary:
      "RSPCA International | Versão em Inglês\n\nO objetivo desta publicação é apresentar todos os aspectos a serem considerados na construção de um abrigo de animais. O documento enfatiza que construir um abrigo pode não ser a melhor solução em todas as situações e sugere projetos alternativos a serem avaliados antes dessa decisão.\n\nA introdução apresenta as necessidades básicas dos animais – fisiológicas, sociais, psicológicas, ambientais e comportamentais – e as Cinco Liberdades adotadas pela RSPCA como referência de bem-estar animal também em abrigos: liberdade de fome e sede; de dor, lesão e doença; de medo e angústia; de desconforto; e liberdade para expressar o comportamento normal.\n\nAs seções seguintes tratam de quando abrir um abrigo é a opção correta, do estabelecimento de políticas do abrigo (castração, readoção e eutanásia), do projeto do abrigo (recursos financeiros, escolha do terreno e layout da edificação), das rotinas (admissão de animais, readoção, rotinas diárias, alimentação, higiene e limpeza, registros), das questões de pessoal (equipe e voluntários, saúde e segurança) e trazem um checklist para o planejamento de um abrigo de animais.",
    contentUrl: "/assets/pdf/Shelter-guidelines-English.pdf",
  },
  {
    slug: "nota-tecnica-3581-2025-mma-animais-comunitarios-em-condominios",
    title:
      "Nota Técnica nº 3581/2025-MMA – Proteção e manejo populacional ético de animais comunitários em condomínios",
    category: "Informativos Técnicos",
    imageSrc:
      "/assets/img/library/nota-tecnica-3581-2025-mma-animais-comunitarios-em-condominios.jpg",
    publishedAt: "05/08/2026",
    summary:
      "Ministério do Meio Ambiente e Mudança do Clima (MMA) | Secretaria Nacional de Biodiversidade, Florestas e Direitos Animais | Departamento de Proteção, Defesa e Direitos Animais (DPDA)\n\nA Nota Técnica reúne os esclarecimentos técnicos do DPDA/SBIO/MMA sobre legislação, proteção, alimentação e manejo populacional ético de animais comunitários em áreas urbanas e, especificamente, em condomínios.\n\nO documento apresenta o marco legal aplicável – art. 225, §1º, VII da Constituição Federal; Lei de Crimes Ambientais (Lei nº 9.605/1998, art. 32); Resolução CFMV nº 1.236/2018; Lei nº 14.228/2021; Lei nº 13.426/2017; Decreto nº 12.439/2025, que instituiu o Programa Nacional de Proteção e Manejo Populacional Ético de Cães e Gatos (ProPatinhas) e o Cadastro Nacional de Animais Domésticos (SinPatinhas); e a Lei distrital nº 6.612/2020 – além do conceito e do status jurídico do animal comunitário.",
    contentUrl: "/assets/pdf/SEI_2154078_Nota_Tecnica_3581.pdf",
  },
  {
    slug: "guia-introdutorio-de-bem-estar-e-comportamento-de-caes-e-gatos-para-gestores-e-funcionarios-de-abrigos",
    title:
      "Guia introdutório de bem-estar e comportamento de cães e gatos para gestores e funcionários de abrigos",
    category: "Guias/Manuais",
    imageSrc:
      "/assets/img/library/guia-introdutorio-de-bem-estar-e-comportamento-de-caes-e-gatos-para-gestores-e-funcionarios-de-abrigos.jpg",
    publishedAt: "05/08/2026",
    summary:
      "1ª Edição | julho de 2021 | 72 páginas | ISBN eBook 978-65-89713-09-8\n\nMedicina Veterinária do Coletivo – UFPR, com apoio e revisão do Instituto PremieRpet®.\n\nEditores e organizadores: Lucas Galdioli, Heloise Zavatieri Polato, Luis Fernando Turozi Mausson, Cíntia Parolim Ferraz e Rita de Cassia Maria Garcia.\n\nO guia reúne, em 12 capítulos, os fundamentos de senciência e bem-estar animal, indicadores para monitoramento dos níveis de bem-estar de cães e gatos em abrigos, etograma, comunicação e aspectos sensoriais das duas espécies, socialização, avaliação e tratamento comportamental, educação e adestramento pré-adoção, os principais problemas que reduzem o bem-estar em abrigos, enriquecimento ambiental, monitoramento das adoções e aconselhamento comportamental, além de orientações básicas para adotantes.\n\nGALDIOLI, L.; POLATO, H. Z.; MAUSSON, L. F. T.; FERRAZ, C. P.; GARCIA, R. C. M. (Ed./Org.). Guia introdutório de bem-estar e comportamento de cães e gatos para gestores e funcionários de abrigos. Curitiba: MVC, 2021.",
    contentUrl:
      "/assets/pdf/GUIA-INTRODUTORIO-DE-BEM-ESTAR-E-COMPORTAMENTO-DE-CAES-E-GATOS-PARA-GESTORES-E-FUNCIONARIOS-DE-ABRIGOS-DIGITAL.pdf",
  },
  {
    slug: "guia-pratico-politicas-de-manejo-etico-populacional-de-caes-e-gatos-em-minas-gerais",
    title:
      "Guia Prático: Políticas de Manejo Ético Populacional de Cães e Gatos em Minas Gerais",
    category: "Guias/Manuais",
    imageSrc:
      "/assets/img/library/guia-pratico-politicas-de-manejo-etico-populacional-de-caes-e-gatos-em-minas-gerais.jpg",
    publishedAt: "05/08/2026",
    summary:
      "1ª Edição | Ministério Público do Estado de Minas Gerais | Belo Horizonte, 2019\n\nGuia idealizado pelo Ministério Público de Minas Gerais (MPMG), por meio da Coordenadoria Estadual de Defesa da Fauna (CEDEF), em conjunto com a Escola de Veterinária da Universidade Federal de Minas Gerais (UFMG), com o objetivo de fomentar e orientar as práticas de manejo ético/humanitário de controle populacional de cães e gatos e a promoção do bem-estar animal e da qualidade de vida das pessoas nos municípios mineiros.\n\nO material percorre as principais estratégias do manejo ético populacional: diagnóstico de situação e métodos para estimar as populações de cães e gatos (censo, amostragem estratificada proporcional, Técnica Pasteur São Paulo, amostragem por blocos e captura e recaptura), registro e identificação animal (tatuagem, microchip, colares, brincos), banco de dados de sistemas de registro e proposta de Lei Municipal de Manejo Ético Populacional Animal.\n\nAs informações técnicas também se destinam a profissionais do Direito – Promotores de Justiça, Juízes de Direito e advogados – que atuem em questões legais referentes ao manejo populacional de cães e gatos.",
    contentUrl: "/assets/pdf/Guia_politicas_manejo.pdf",
  },
  {
    slug: "manual-de-normas-tecnicas-para-estruturas-fisicas-de-unidades-de-vigilancia-de-zoonoses",
    title:
      "Manual de Normas Técnicas para Estruturas Físicas de Unidades de Vigilância de Zoonoses",
    category: "Guias/Manuais",
    imageSrc:
      "/assets/img/library/manual-de-normas-tecnicas-para-estruturas-fisicas-de-unidades-de-vigilancia-de-zoonoses.jpg",
    publishedAt: "05/08/2026",
    summary:
      "1ª Edição | Brasília/DF, 2017 | 68 páginas | ISBN 978-85-334-2219-3\n\nMinistério da Saúde | Secretaria de Vigilância em Saúde | Departamento de Vigilância das Doenças Transmissíveis.\n\nCom vistas ao fortalecimento, à adequação e ao aperfeiçoamento das ações e dos serviços de saúde voltados para a vigilância, a prevenção e o controle de zoonoses e de acidentes causados por animais peçonhentos e venenosos, a Secretaria de Vigilância em Saúde institui neste manual as normas técnicas de estruturas físicas para as Unidades de Vigilância de Zoonoses (UVZs).\n\nO documento define o que são as UVZs e seus objetivos, as características do terreno para implantação, a legislação a ser observada, o memorial justificativo para construção, ampliação e reforma, o programa arquitetônico com os ambientes obrigatórios e opcionais, o critério populacional e os critérios de projeto – incluindo especificações para canis coletivos e individuais, gatil coletivo, solário, ambulatório, central de material esterilizado, laboratório de diagnóstico de leishmaniose e depósito de produtos químicos. Tem como principal referência a RDC/Anvisa nº 50, de 21 de fevereiro de 2002.",
    contentUrl: "/assets/pdf/Manual-estruturas-fisicas-UVZ.pdf",
  },
  {
    slug: "panorama-da-adocao-no-brasil-ongs",
    title: "Panorama da adoção no Brasil - ONGs",
    category: "Informativos Técnicos",
    imageSrc: "/assets/img/library/panorama-da-adocao-no-brasil-ongs.jpg",
    publishedAt: "04/02/2026",
    summary:
      "PremierPet e Opinion Box | Relatório de pesquisa | Março de 2026\n\nPesquisa online com 145 abrigos, protetores independentes e ONGs de todo o Brasil, realizada entre fevereiro e março de 2026, para entender o panorama da adoção de cães e gatos e identificar, na perspectiva das ONGs, as principais dificuldades e oportunidades do processo de adoção.\n\nO relatório mostra que filhotes e cães de pequeno porte são adotados com mais facilidade, enquanto cães idosos e adultos, animais de pelagem escura, animais com deficiência e gatos com FIV/FeLV permanecem mais tempo à espera de um lar. A maior parte das desistências acontece no pós-adoção: 90% das organizações recebem animais devolvidos, e 70% dessas devoluções ocorrem nos três primeiros meses.\n\nO estudo também aponta lacunas de conhecimento dos adotantes sobre guarda responsável, o Instagram como principal canal de divulgação, e a demanda por campanhas educativas, apoio veterinário e comportamental no pós-adoção para reduzir devoluções e abandono.",
    contentUrl: "/assets/pdf/REL_Panorama da adoção no Brasil - ONGs_mar26.pdf",
  },
  {
    slug: "diretrizes-sobre-os-padroes-de-cuidados-em-abrigos-de-animais",
    title: "Diretrizes sobre os Padrões de Cuidados em Abrigos de Animais",
    category: "Guias/Manuais",
    imageSrc:
      "/assets/img/library/diretrizes-sobre-os-padroes-de-cuidados-em-abrigos-de-animais.png",
    publishedAt: "04/02/2026",
    summary:
      "2ª Edição | Versão em Português\n\nAs Diretrizes para Padrões de Cuidados em Abrigos de Animais da Associação de Veterinários de Abrigos (ASV) foram originalmente publicadas em 2010. Esta segunda edição, atualizada em 2022, compartilha os mesmos objetivos fundamentais: fornecer um conjunto de padrões comuns para o cuidado e bem-estar de animais de companhia em abrigos, com base em evidências científicas e consenso de especialistas; orientações que auxiliem as organizações de proteção animal a reduzir superlotação, estresse e doenças; e uma ferramenta para organizações e comunidades avaliarem e aprimorarem seus abrigos.",
    contentUrl: "/assets/pdf/2a_Edição_Guideline_de_Shelter.pdf",
  },
  {
    slug: "the-association-of-shelter-veterinarians-guidelines-for-humane-rabbit-housing-in-animal-shelters",
    title:
      "The Association of Shelter Veterinarians' Guidelines for Humane Rabbit Housing in Animal Shelters",
    category: "Guias/Manuais",
    imageSrc:
      "/assets/img/library/the-association-of-shelter-veterinarians-guidelines-for-humane-rabbit-housing-in-animal-shelters.jpg",
    publishedAt: "12/09/2025",
    summary:
      "O objetivo deste documento é fornecer diretrizes para o alojamento humanitário de coelhos em abrigos de animais, grupos de resgate e lares temporários, com base na opinião de especialistas e em pesquisas científicas disponíveis. Os autores esperam que este documento sirva como um ponto de partida sólido para um diálogo contínuo e dinâmico sobre como os abrigos podem melhorar o bem-estar dos coelhos sob seus cuidados.",
    contentUrl:
      "/assets/pdf/View-of-The-Association-of-Shelter-Veterinarians-Guidelines-for-Humane-Rabbit-Housing-in-Animal-Shelters.pdf",
  },
  {
    slug: "lamina-funcao-e-papel-abrigos-projeto-mva",
    title: "Lamina Função e Papel Abrigos – Projeto MVA",
    category: "Guias/Manuais",
    imageSrc:
      "/assets/img/library/lamina-funcao-e-papel-abrigos-projeto-mva.jpg",
    publishedAt: "13/06/2025",
    summary: "Confira o manterial completo realizando o download.",
    contentUrl: "/assets/pdf/Lamina-Terminologia-e-Papel-Abrigos-1.pdf",
  },
  {
    slug: "recursos-humanos-em-abrigos-de-caes-e-gatos-parametros-tecnicos-para-dimensionamento-de-equipes-de-medicos-veterinarios-e-tratadores",
    title:
      "Recursos Humanos em Abrigos de Cães e Gatos: Parâmetros Técnicos para Dimensionamento de Equipes de Médicos Veterinários e Tratadores",
    category: "Informativos Técnicos",
    imageSrc:
      "/assets/img/library/recursos-humanos-em-abrigos-de-caes-e-gatos-parametros-tecnicos-para-dimensionamento-de-equipes-de-medicos-veterinarios-e-tratadores.jpg",
    publishedAt: "13/06/2025",
    summary:
      "Como citar o documento: GALDIOLI, L. Recursos Humanos em Abrigos de Cães e Gatos: Parâmetros Técnicos para Dimensionamento de Equipes de Médicos Veterinários e Tratadores. Instituto de Medicina Veterinária do Coletivo, 2025.\n\nDisponível em: https://institutomvc.org.br/site/medicinadeabrigos/",
    contentUrl:
      "/assets/pdf/Recursos-Humanos-em-Abrigos-de-Caes-e-Gatos-Parametros-Tecnicos-para-Dimensionamento-de-Equipes-de-Medicos-Veterinarios-e-Tratadores.pdf",
  },
  {
    slug: "diretrizes-de-rt-e-manejo",
    title: "Diretrizes de RT e Manejo",
    category: "Informativos Técnicos",
    imageSrc: "/assets/img/library/diretrizes-de-rt-e-manejo.jpg",
    publishedAt: "13/06/2025",
    summary:
      "As diretrizes de atuação têm como finalidade uniformizar os procedimentos do Sistema CFMV/CRMVs voltados à atuação dos responsáveis técnicos em programas, campanhas e mutirões de esterilização cirúrgica de caninos e felinos domésticos, visando ao manejo populacional.",
    contentUrl: "/assets/pdf/Diretrizes-de-RT-de-Abrigos_compressed.pdf",
  },
  {
    slug: "revista-de-ciencia-e-inovacao",
    title: "Revista de Ciência e Inovação",
    category: "Artigos Científicos",
    imageSrc: "/assets/img/library/revista-de-ciencia-e-inovacao.jpg",
    publishedAt: "19/12/2024",
    summary:
      "Foi desenvolvida uma ferramenta tecnológica para mapear abrigos de animais e criar um banco de dados nacional padronizado, promovendo a ciência da medicina de abrigos no Brasil. A pesquisa de opinião contou com 300 respondentes, majoritariamente de São Paulo (43,3%) e na faixa etária de 26 a 35 anos (30,7%). Os resultados demonstraram grande aceitação, com 94,1% interessados em atualizar as informações e 97,1% dispostos a cadastrar suas instituições no site.\n\nA análise estatística foi realizada com o software R 4.2.2 e Statistica 12.1, utilizando ANOVA de Kruskal-Wallis e Mann-Whitney, enquanto as respostas discursivas foram avaliadas no MAXQDA 24. A metodologia DADI guiou o desenvolvimento do site, que é robusto, interativo e educativo, com potencial para se tornar referência em mapeamento e dados estatísticos de abrigos, promovendo avanços significativos no cenário nacional.",
    contentUrl: "/assets/pdf/470-Texto-do-artigo-3020-1-10-20241204.pdf",
  },
  {
    slug: "teoria-das-capacidades-juridicas-dos-animais",
    title: "Teoria das Capacidades Jurídicas dos Animais",
    category: "Artigos Científicos",
    imageSrc:
      "/assets/img/library/teoria-das-capacidades-juridicas-dos-animais.jpg",
    publishedAt: "19/11/2024",
    summary:
      "Este artigo busca entender e organizar os direitos dos animais não-humanos no Brasil, considerando as regras do nosso sistema jurídico. Como os animais são vistos como sujeitos de direitos, mas sem personalidade jurídica, eles foram divididos em três níveis: capacidade jurídica plena, plena reduzível e reduzida, com base no direito à vida. Além disso, o texto explora a capacidade prática dos animais e como eles podem ser representados legalmente. A ideia é que essa organização ajude a tomar decisões judiciais mais justas e inclua os animais em uma comunidade moral mais ampla no futuro.",
    contentUrl: "/assets/pdf/teoria-das-capacidades-juridicas-dos-animais.pdf",
  },
  {
    slug: "terminologia-sobre-abandono-de-animais-domesticos-para-uso-na-america-latina",
    title:
      "Terminologia sobre abandono de animais domésticos para uso na América Latina",
    category: "Artigos Científicos",
    publishedAt: "19/11/2024",
    summary:
      "O abandono de animais não-humanos é uma questão global que impacta seres vivos e o meio ambiente, sendo um problema de Saúde Única. Pesquisas buscam compreender suas causas para intervenções mais eficazes, mas a diversidade de termos utilizados dificulta a compreensão. Este artigo propõe padronizar as definições relacionadas ao abandono de animais, diferenciando ações e termos utilizados. A revisão narrativa sugere os termos “entrega voluntária”, “doação”, “transferência”, “abandono”, “apreensão” e “devolução” como apropriados para a América Latina.",
    imageSrc:
      "/assets/img/library/terminologia-sobre-abandono-de-animais-domesticos-para-uso-na-america-latina.jpg",
    contentUrl:
      "/assets/pdf/Terminologia-sobre-abandono-de-animais-domesticos-para-uso-na-America-Latina.pdf",
  },
  {
    slug: "2024-wsava-guidelines-for-the-control-of-reproduction-in-dogs-and-cats",
    title:
      "2024 WSAVA guidelines for the control of reproduction in dogs and cats",
    category: "Artigos Científicos",
    publishedAt: "21/09/2024",
    summary:
      "Nos últimos anos, cães e gatos conquistaram um espaço significativo em muitas famílias ao redor do mundo, com um aumento notável em sua população. Apesar de estimativas não oficiais sobre a posse de animais de estimação em diversos países, há uma carência de dados revisados por especialistas sobre a população global de cães e gatos, tanto domésticos quanto de rua. Esses animais podem se reproduzir facilmente quando atingem a puberdade, se não forem controlados. Por isso, veterinários são frequentemente solicitados a ajudar no controle reprodutivo ou na esterilização de cães e gatos domésticos.",
    imageSrc:
      "/assets/img/library/2024-wsava-guidelines-for-the-control-of-reproduction-in-dogs-and-cats.jpg",
    contentUrl:
      "/assets/pdf/2024-WSAVA-guidelines-for-the-control-of-reproduction-in-dogs-and-cats_compressed.pdf",
  },
  {
    slug: "manual-boas-praticas-abrigos-caes-e-gatos-em-desastres",
    title: "Manual Boas-práticas Abrigos Cães e Gatos em Desastres",
    category: "Guias/Manuais",
    publishedAt: "28/08/2024",
    summary:
      "O “Manual de Boas-Práticas no Abrigamento de Cães e Gatos em Situações de Desastres” orienta sobre como proteger e cuidar de animais desalojados durante desastres. Ele destaca a importância de abrigos emergenciais, que devem ser projetados para atender às necessidades mínimas dos animais, garantindo seu bem-estar e segurança até que possam ser realocados. O manual oferece diretrizes para fornecer um ambiente seguro, alimentação, água e atendimento veterinário, se necessário, para animais como cães, gatos e pequenos mamíferos.",
    imageSrc:
      "/assets/img/library/manual-boas-praticas-abrigos-caes-e-gatos-em-desastres.jpg",
    contentUrl:
      "/assets/pdf/Manual-Boas-praticas-Abrigos-Caes-e-Gatos-em-Desastres.pdf",
  },
  {
    slug: "lsart-household-pet-evacuation-sheltering-manual",
    title: "LSART HOUSEHOLD PET EVACUATION & SHELTERING MANUAL",
    category: "Guias/Manuais",
    publishedAt: "28/08/2024",
    summary:
      "O “Manual de Evacuação e Abrigamento de Animais de Estimação” do Louisiana State Animal Response Team (LSART) aborda os desafios e soluções criativas necessárias para desenvolver planos eficazes de evacuação e abrigamento de animais de estimação. Este manual, adaptado a partir de padrões da indústria e programas de abrigos de outros estados, foi criado para atender as necessidades dos municípios da Louisiana. O documento, que é atualizado anualmente, resulta de uma colaboração entre profissionais de diversas áreas.",
    imageSrc:
      "/assets/img/library/lsart-household-pet-evacuation-sheltering-manual.jpg",
    contentUrl:
      "/assets/pdf/LSART-HOUSEHOLD-PET-EVACUATION-SHELTERING-MANUAL.pdf",
  },
  {
    slug: "shelter-operations-pet-friendly-shelters-emergency-llis",
    title: "Shelter Operations- Pet-Friendly Shelters – Emergency – LLIS",
    category: "Guias/Manuais",
    publishedAt: "28/08/2024",
    summary:
      "Este documento fornece orientações essenciais para o desenvolvimento de abrigos que aceitam animais de estimação em situações de emergência, como grandes evacuações. Ele aborda os desafios enfrentados por proprietários de pets durante operações de evacuação e destaca a importância dos abrigos pet-friendly, que permitem que as pessoas cuidem de seus animais em segurança, aumentando a probabilidade de evacuação. O conteúdo é dividido em seções que abrangem desde o planejamento inicial até a operação do abrigo e financiamento.",
    imageSrc:
      "/assets/img/library/shelter-operations-pet-friendly-shelters-emergency-llis.jpg",
    contentUrl:
      "/assets/pdf/Shelter-Operations-Pet-Friendly-Shelters-Emergency-LLIS.pdf",
  },
  {
    slug: "current-best-practices-in-animal-emergency-management-mass-care-and-sheltering",
    title:
      "Current Best Practices in Animal Emergency Management – Mass Care and Sheltering",
    category: "Guias/Manuais",
    publishedAt: "28/08/2024",
    summary:
      "Confira um trecho do documento “Current Best Practices in Animal Emergency Management”, desenvolvido pela National Alliance of State Animal and Agricultural Emergency Programs (NASAAEP), que destaca as práticas mais atuais em gestão de emergências envolvendo animais. Este documento é o resultado de um esforço colaborativo de 24 meses, envolvendo especialistas e diversas organizações como o USDA, a AVMA, e outros parceiros importantes. Para acessar o documento completo e obter todos os detalhes sobre as melhores práticas em áreas como Resposta Médica Veterinária a Desastres e Evacuação de Animais.",
    imageSrc:
      "/assets/img/library/current-best-practices-in-animal-emergency-management-mass-care-and-sheltering.jpg",
    contentUrl:
      "/assets/pdf/Current-Best-Practices-in-Animal-Emergency-Management-Mass-Care-and-Sheltering.pdf",
  },
  {
    slug: "enriquecimento-ambiental-como-ferramenta-de-bem-estar-para-abrigos-de-caes",
    title:
      "Enriquecimento Ambiental como Ferramenta de Bem-estar para Abrigos de Cães",
    category: "Informativos Técnicos",
    publishedAt: "06/06/2024",
    summary:
      "GALDIOLI, L.; VIEIRA, R. O.; ROCHA, Y. S. G.; GARCIA, R. C. M. Enriquecimento Ambiental como Ferramenta de Bem-estar para Abrigos de Cães. Recursos Educacionais Abertos – REA UFPR.",
    imageSrc: "/assets/img/library/capa-scaled.jpg",
    contentUrl: "/assets/pdf/download.pdf",
  },
  {
    slug: "plano-nacional-de-contingencia-de-desastres-em-massa-envolvendo-animal",
    title:
      "Plano Nacional de Contingência de Desastres em Massa Envolvendo Animal",
    category: "Guias/Manuais",
    publishedAt: "08/05/2024",
    summary:
      "O documento, criado para dar suporte à conduta dos médicos-veterinários e zootecnistas que estão em campo resgatando animais vítimas de desastres, traz orientações para a atuação dos profissionais em cenários dessa natureza, com diretrizes de como conduzir o resgate, a assistência veterinária, a manutenção e a destinação de animais domésticos e silvestres.",
    imageSrc: "/assets/img/library/capa.jpeg",
    contentUrl:
      "https://www.cfmv.gov.br/plano-nacional-de-contingencia-de-desastres-em-massa-envolvendo-animal/comunicacao/publicacoes/2020/10/05/#16",
  },
  {
    slug: "entenda-mais-sobre-a-iniciativa-medicina-de-abrigo-brasil",
    title: 'Entenda mais sobre a iniciativa "Medicina de Abrigo Brasil"',
    category: "Artigos Científicos",
    imageSrc:
      "/assets/img/library/entenda-mais-sobre-a-iniciativa-medicina-de-abrigo-brasil.jpg",
    publishedAt: "23/04/2024",
    summary:
      'Confira a entrevista exclusiva com a renomada médica veterinária Yasmin Gonçalves, que está revolucionando o cenário dos cuidados animais com a iniciativa "Medicina de Abrigo Brasil – Infodados de Animais".\n\nPublicada na edição 112 da revista Vet & Share, de abril de 2024, esta entrevista é um convite para todos os amantes dos animais se envolverem e entenderem mais sobre essa importante causa.\n\nYasmin compartilha em detalhes a missão do projeto, que vai além do mapeamento e levantamento de dados sobre abrigos em todos os estados brasileiros.\n\nEla destaca que o principal objetivo é promover o conhecimento e fornecer orientações sobre as boas práticas para garantir o bem-estar dos animais em situação de abrigo.\n\nNo link abaixo você terá acesso a insights valiosos sobre como a medicina veterinária está evoluindo para garantir um futuro mais digno e saudável para os animais em abrigos no Brasil. A entrevista com Yasmin Gonçalves é uma fonte inspiradora de conhecimento e um convite para fazer parte dessa transformação positiva.',
    contentUrl:
      "https://vetshare.com.br/revista/edicao-112-abril-de-2024/#dearflip-df_2152/1/",
    externalLinkText: "CONFIRA A REVISTA NA ÍNTEGRA AQUI!!",
  },
  {
    slug: "reflexoes-e-planejamento-para-implementacao-de-abrigos",
    title: "Reflexoes e planejamento para implementação de abrigos",
    publishedAt: "28/03/2024",
    summary:
      "No Brasil, existem aproximadamente 8,8 milhões de animais em condição de vulnerabilidade (ACV) e 400 Organizações Não Governamentais (ONGs) dedicadas à proteção dos animais, com 184.960 animais sob seus cuidados. Consulte o manual para reflexões e planejamento sobre a implementação de abrigos.\n\nGALDIOLI, L.; ROCHA, Y. S. G.; VIEIRA, R. O.; GARCIA, R. C. M. Reflexões e planejamento para a implementação de abrigos. Recursos Educacionais Abertos – REA UFPR.\n\nDisponível em: https://hdl.handle.net/1884/87190",
    category: "Informativos Técnicos",
    imageSrc:
      "/assets/img/library/reflexoes-e-planejamento-para-implementacao-de-abrigos.jpg",
    contentUrl: "/assets/pdf/LAMINA-reflexoes-planejamento-curvas-1.pdf",
  },
  {
    slug: "soroprevalencia-de-anticorpos-contra-o-virus-da-cinomose-canina-parvovirus-e-adenovirus-em-caes-de-um-abrigo-de-animais-brasileiro",
    title:
      "Soroprevalência de anticorpos contra o vírus da cinomose canina, parvovírus e adenovírus em cães de um abrigo de animais brasileiro",
    category: "Artigos Científicos",
    publishedAt: "15/11/2023",
    summary:
      "Este estudo teve como objetivo identificar e comparar a seroprevalência para o vírus da cinomose canina (CDV), do parvovírus canino (CPV) e do adenovírus canino (CAV) entre cães recém-admitidos e já abrigados. Cento e vinte e dois cães com mais de seis meses de idade e não vacinados na admissão foram amostrados e divididos em dois grupos: (A) cães recém-admitidos e (B) cães abrigados por pelo menos dois meses. Os soros foram coletados para determinar os títulos de anticorpos IgG contra CDV, CPV, e CAV. Realizou-se uma análise descritiva das amostras e um teste de qui-quadrado para investigar a relação entre os elementos potenciais associados aos títulos de anticorpos protetores. Os resultados foram: 56,5% dos cães tinham níveis de anticorpos protetores para todos os três patógenos. Os cães do grupo A tinham títulos menores em comparação com os do grupo B para todos os três patógenos, com diferenças significativas para CDV e CAV. Não foi encontrada diferença significativa entre a proporção de cães soropositivos e a sua idade ou o seu estado reprodutivo. O estudo sugere que os patógenos examinados podem circular no abrigo de animais e que os cães podem estar mais expostos a esses patógenos no abrigo do que no ambiente urbano. Portanto, um programa de imunização eficaz deve ser realizado em todos os animais na admissão em abrigos.\n\nPalavras-chave: anticorpos protetores, abrigos para animais, efeito rebanho, imunização",
    imageSrc: "/assets/img/library/0001-scaled.jpg",
    contentUrl: "/assets/pdf/download.pdf",
  },
  {
    slug: "reduzindo-os-latidos-em-um-abrigo-de-animais-brasileiro-uma-intervencao-pratica",
    title:
      "Reduzindo os latidos em um abrigo de animais brasileiro: Uma intervenção prática",
    category: "Artigos Científicos",
    publishedAt: "15/11/2023",
    summary:
      "Descobertas recentes de um estudo realizado por pesquisadores da Universidade de São Paulo e colaboradores internacionais trazem esperança para o bem-estar de cães em abrigos. O estudo, focado em um abrigo municipal em Pirassununga, São Paulo, Brasil, implementou uma técnica simples, mas eficaz, para reduzir os latidos excessivos dos cães – um problema comum que afeta tanto os animais quanto os humanos nos abrigos.\n\nA intervenção consistiu em reforço positivo, onde os cães recebiam comida após cessarem os latidos. Com 70 cães participando, o estudo observou uma redução significativa tanto na duração quanto na intensidade dos latidos após a implementação da técnica. Interessantemente, a eficácia da intervenção aumentou ao longo do tempo, necessitando de menos de três minutos para ser efetiva na fase final.\n\nEste método, denominado Protocolo de Redução de Latidos (BRP), demonstrou ser uma estratégia de baixo esforço e alta eficácia, oferecendo uma ferramenta valiosa para melhorar a qualidade de vida dos cães em abrigos. Além de reduzir o estresse dos animais, essa técnica pode ajudar a melhorar a interação dos cães com potenciais adotantes, aumentando suas chances de encontrar um lar permanente.\n\nEste estudo não só destaca a importância do bem-estar animal em abrigos, mas também oferece uma solução prática e eficiente para um desafio comum enfrentado por cuidadores e animais. É um passo significativo para melhorar a vida dos cães em abrigos enquanto aguardam adoção.",
    imageSrc:
      "/assets/img/library/reduzindo-os-latidos-em-um-abrigo-de-animais-brasileiro-uma-intervencao-pratica.jpg",
    contentUrl: "/assets/pdf/Reducing-Barking-AABS.pdf",
  },
  {
    slug: "medicina-veterinaria-do-coletivo-responsabilidade-tecnica-em-unidades-de-vigilancia-de-zoonoses-uvzs",
    title:
      "Medicina veterinária do coletivo responsabilidade técnica em unidades de vigilância de zoonoses-uvzs",
    category: "Artigos Científicos",
    publishedAt: "04/10/2023",
    summary:
      "Este manual propõe guiar o médico-veterinário Responsável Técnico (RT) em suas funções, além de contribuir para a capacitação de equipes e incentivar a implementação de boas práticas na gestão técnica das Unidades de Vigilância em Zoonoses (UVZs).",
    imageSrc:
      "/assets/img/library/medicina-veterinaria-do-coletivo-responsabilidade-tecnica-em-unidades-de-vigilancia-de-zoonoses-uvzs.jpg",
    contentUrl: "/assets/pdf/Diretrizes-de-RT-de-Abrigos_compressed.pdf",
  },
  {
    slug: "guia-animais-em-situacao-de-acumulacao",
    title: "Guia Animais em Situação de Acumulação",
    publishedAt: "01/09/2023",
    summary:
      "GUIA DE ABORDAGENS INTERSETORIAIS PARA PREVENÇÃO, CONDUÇÃO, INTERVENÇÃO E PRÁTICAS DE BEM-ESTAR AOS ANIMAIS E SEUS RESPONSÁVEIS.\n\nFalar sobre Acumulação de Animais é algo de extrema necessidade e relevância para o Brasil, país que tem um número crescente de cães e gatos em situação de rua. Essa população, na ausência ou ineficiência de políticas de manejo populacional, está sendo acolhida e abrigada por pessoas sem condições para tal, mantida em situações inadequadas que causam sofrimento psíquico, físico e social nos indivíduos que acolhem, nos animais e na vizinhança. Como atuar nessas situações? As prefeituras estão preparadas? Os gestores públicos entendem que esse é um PROBLEMA de SAÚDE PÚBLICA, ou melhor, de SAÚDE ÚNICA? De quem é a responsabilidade? Por onde começar?",
    category: "Guias/Manuais",
    imageSrc: "/assets/img/library/guia-animais-em-situacao-de-acumulacao.jpg",
    contentUrl:
      "/assets/pdf/Guia-Animais-em-situacao-de-acumulacao__digital_compressed.pdf",
  },
  {
    slug: "impactos-de-animais-domesticos-sobre-a-biodiversidade-das-areas-verdes",
    title:
      "Impactos de animais domésticos sobre a biodiversidade das áreas verdes",
    category: "Guias/Manuais",
    publishedAt: "13/06/2023",
    summary:
      "Confira a cartilha Impactos de animais domésticos sobre a biodiversidade das áreas verdes.",
    imageSrc:
      "/assets/img/library/impactos-de-animais-domesticos-sobre-a-biodiversidade-das-areas-verdes.jpg",
    contentUrl:
      "/assets/pdf/Cartilha_impactos-animais-domesticos_compressed.pdf",
  },
  {
    slug: "protocolo-de-resgate-seletivo-de-caes-e-gatos",
    title: "Protocolo de Resgate Seletivo de Cães e Gatos",
    category: "Artigos Científicos",
    publishedAt: "06/06/2023",
    summary: "Confira o material completo",
    imageSrc:
      "/assets/img/library/protocolo-de-resgate-seletivo-de-caes-e-gatos.jpg",
    contentUrl:
      "/assets/pdf/AF-digital-Pontos-Basicos-Resgate-Seletivo-Projeto-MVA-Lamina-A4-1-1-compactado.pdf",
  },
  {
    slug: "gestao-de-residuos-solidos-para-abrigos-de-caes-e-gatos",
    title: "Gestão de resíduos sólidos para abrigos de cães e gatos",
    category: "Informativos Técnicos",
    publishedAt: "06/06/2023",
    summary:
      "Confira abaixo o material completo sobre a gestão de resíduos sólidos para abrigos de cães e gatos.",
    imageSrc:
      "/assets/img/library/gestao-de-residuos-solidos-para-abrigos-de-caes-e-gatos.jpg",
    contentUrl:
      "/assets/pdf/AF_Lamina-A4-Gestao-Residuos_Digital-compactado.pdf",
  },
  {
    slug: "manual-de-ced-captura-esterilizacao-e-de-devolucao-de-felinos-de-vida-livre",
    title:
      "Manual de CED – Captura, esterilização e devolução de felinos de vida livre",
    category: "Guias/Manuais",
    publishedAt: "14/04/2023",
    summary:
      "COMO CONTROLAR A POPULAÇÃO DE GATOS DE VIDA LIVRE DE FORMA EFETIVA, HUMANITÁRIA, ÉTICA E SUSTENTÁVEL.\n\nInfelizmente ainda encontramos muitos felinos de vida livre em áreas urbanas, rurais, vivendo em estacionamentos, em estabelecimentos comerciais, shoppings centers, praças, cemitérios etc. A maioria destes animais não nasceu nestes locais; grande parte são animais que foram abandonados ou são crias de gatas que foram abandonadas. Este é um fenômeno que ocorre em praticamente todas as cidades, sejam elas pequenas ou grandes metrópoles e é um problema antropogênico, ou seja, causado pelo homem. Infelizmente muitos gestores públicos ou administradores de empreendimentos comerciais tentam resolver esta questão de forma rápida e arbitrária, e acabam lançando mão de medidas cruéis e pouco efetivas, tentando retirar todos os animais de uma vez, não agindo conforme especialistas recomendam e ao desencontro do que a sociedade atual almeja.",
    imageSrc:
      "/assets/img/library/manual-de-ced-captura-esterilizacao-e-de-devolucao-de-felinos-de-vida-livre.jpg",
    contentUrl: "/assets/pdf/Manual-de-CED_FINAL_abril.22.pdf",
  },
  {
    slug: "dinamica-populacional-em-abrigos-de-caes-e-gatos-importancia-do-controle-de-entrada-e-saida-na-gestao-e-no-bem-estar-animal",
    title:
      "Dinâmica populacional em abrigos de cães e gatos: importância do controle de entrada e saída na gestão e no bem-estar animal",
    category: "Informativos Técnicos",
    publishedAt: "13/04/2023",
    summary:
      "De forma ideal os abrigos devem atuar como casa de passagem para os animais abandonados, os recolhendo e os reintegrando à sociedade por meio da adoção. No entanto, muitas vezes estão além do seu limite de capacidade total, tanto pela sua estrutura, quantos seus recursos financeiros e humanos. Dessa forma, é de extrema importância seguir fundamentos da Medicina de Abrigos que estão relacionados a proposituras de políticas externas e internas a serem implementadas. Uma das medidas para evitar não só um número excessivo de alojados dentro da estrutura do abrigo, mas também para conhecer o histórico e viabilizar melhores programas preventivos e de manejo, é realizar os registros dos animais e analisar a dinâmica populacional (DP). A dinâmica populacional (DP) é uma das políticas organizacionais de um abrigo e pode ser definida como a variação na quantidade de indivíduos em determinada população. A equipe de Medicina Veterinária do Coletivo da Universidade Federal do Paraná, em parceria com o Instituto PremieRpet® pelo projeto Medicina Veterinária de Abrigos, confeccionou um texto técnico sobre a dinâmica populacional em abrigos de cães e gatos para auxiliar profissionais e colaboradores que atuam na Medicina de Abrigos.",
    imageSrc:
      "/assets/img/library/dinamica-populacional-em-abrigos-de-caes-e-gatos-importancia-do-controle-de-entrada-e-saida-na-gestao-e-no-bem-estar-animal.jpg",
    contentUrl:
      "/assets/pdf/v4_lamina_pontos-basicos_projeto-mva_210x297mm.pdf",
  },
  {
    slug: "protocolo-de-interacao-humano-cao-ihc-e-treinamento-tr-para-caes-em-situacao-de-abrigo",
    title:
      "Protocolo de Interação Humano-cão (IHC) e Treinamento (TR) para Cães em Situação de Abrigo",
    category: "Informativos Técnicos",
    publishedAt: "13/04/2023",
    summary:
      "A interação humano-cão para os animais do abrigo deveria fazer parte do dia a dia de um abrigo assim como a limpeza das baias, a alimentação e os cuidados veterinários, pois os cães são seres sociais, gostam de viver em grupos e de ter contato com animais de outras espécies como nós os humanos. Muitos acham que o fato de os colaboradores estarem presentes durante a limpeza e ou alimentação já é o suficiente para aqueles cães alojados, mas não, os cães precisam ser acariciados, interagir de fato com os humanos e não só ganhar petiscos visto que muitos preferem o carinho a petiscos. O protocolo de interação humano-cão (IHC) foi um protocolo desenvolvido para proporcionar interação, e é bem importante que seja aplicado fora das baias para que o cão, além de se exercitar, sinta odores e texturas diferentes aliviando o estresse e proporcionando o bem-estar desses cães em confinamento. A interação com humanos serve como um enriquecimento ambiental aos cães abrigados. Após a prática do IHC pode-se aplicar, na sequência, o Protocolo de Treinamento (TR). Este protocolo foi desenvolvido para uma dissertação de mestrado e baseado no método Schutzhund, um método de adestramento sem castigo desenvolvido na Alemanha e trazido para o Brasil em 1990. O Schutzhund é um conjunto de comandos usados em treinos de cães de proteção e guarda, sempre aplicado com muito contato físico, gestos e carinho. O protocolo consiste em um treinamento para ensinar aos cães comandos básicos de adestramento, aplicados sempre com muito carinho e associado com petiscos. O propósito do carinho, nesse treinamento específico é proporcionar uma maior interação entre os cães e a pessoa que está aplicando o protocolo, para obter um vínculo e uma confiabilidade maior entre o cão e o humano (IHC), ajudando assim nas futuras adoções.\n\nBALDAN, A. L.; ROCHA, Y. S. G.; GALDIOLI, L.; GARCIA, R. C. M. Protocolos de Interação Humano-cão (IHC) e Treinamento (TR) para Cães em Situação de Abrigos. Recursos Educacionais Abertos – UFPR.\n\nDisponível em: https://hdl.handle.net/1884/81932",
    imageSrc:
      "/assets/img/library/soroprevalencia-de-anticorpos-contra-o-virus-da-cinomose-canina-parvovirus-e-adenovirus-em-caes-de-um-abrigo-de-animais-brasileiro.jpg",
    contentUrl:
      "https://www.cfmv.gov.br/plano-nacional-de-contingencia-de-desastres-em-massa-envolvendo-animal/comunicacao/publicacoes/2020/10/05/#16",
  },
  {
    slug: "2022-aafp-isfm-cat-friendly-veterinary-interaction-guidelines",
    title: "2022 AAFP/ISFM Cat Friendly Veterinary Interaction Guidelines",
    category: "Guias/Manuais",
    publishedAt: "24/12/2022",
    summary:
      'Abordagem e Técnicas de Contenção\n\nRelevância prática: As "Diretrizes 2022 da AAFP/ISFM para Interação Veterinária Cat Friendly: Abordagem e Técnicas de Contenção" (doravante "Diretrizes de Interação Veterinária Cat Friendly") dão suporte a profissionais veterinários na interação e na contenção de felinos para reduzir o impacto do medo e de outras emoções protetivas (negativas), aumentando assim o bem-estar dos gatos. Ao implementar estas Diretrizes, a satisfação da equipe e a confiança dos tutores no time veterinário aumentarão como resultado de exames mais eficientes, melhor experiência, testes diagnósticos mais confiáveis e melhora do bem-estar dos felinos. Profissionais veterinários aprenderão a importância de compreender e responder adequadamente ao estado emocional atual do gato, adaptando cada visita ao indivíduo.\n\nDesafios clínicos: Os gatos evoluíram com emoções e comportamentos necessários para sua sobrevivência tanto como predadores quanto como presas. O ambiente clínico e os exames e procedimentos exigidos para atender às necessidades de saúde física podem gerar respostas comportamentais ligadas a emoções protetivas. Interações "cat friendly" exigem compreender, interpretar e responder adequadamente aos estados emocionais dos gatos, oferecendo a eles uma sensação percebida de controle enquanto se realiza a avaliação necessária.\n\nBase de evidências: Estas Diretrizes foram elaboradas por uma Força-Tarefa de especialistas convocada pela American Association of Feline Practitioners e pela International Society of Feline Medicine, com base em uma extensa revisão da literatura e, onde faltam evidências, na experiência dos autores. Endossos: Estas Diretrizes foram endossadas por diversos grupos e organizações, conforme detalhado na página 1127 e em catvets.com/interactions e icatcare.org/cat-friendly-guidelines. Palavras-chave: Prática Cat Friendly; Clínica Cat Friendly; necessidades comportamentais; emoções felinas; interações não físicas; interações físicas; contenção; contenção química; ansiolítico; cuidados cooperativos.',
    imageSrc: "/assets/img/library/0001-scaled (1).jpg",
    contentUrl:
      "/assets/pdf/2022-AAFP_ISFM-Cat-Friendly-Veterinary-Interaction-Guidelines-compactado.pdf",
  },
  {
    slug: "journal-of-shelter-medicine-community-animal-health",
    title: "Journal of Shelter Medicine & Community Animal Health",
    category: "Guias/Manuais",
    publishedAt: "01/12/2022",
    summary:
      "Propósito\n\nAs Diretrizes para Padrões de Cuidados em Abrigos de Animais da Associação de Veterinários de Abrigos (ASV) ['As Diretrizes1'] foram originalmente publicadas em 2010. Embora o cuidado com abrigos de animais tenha evoluído significativamente na última década, esta segunda edição compartilha os mesmos objetivos fundamentais.\n\nFornecer:\n\n• Um conjunto de padrões comuns para o cuidado e bem-estar de animais de companhia em abrigos, com base em evidências científicas e consenso de especialistas\n\n• Orientações que auxiliem as organizações de proteção animal a reduzir superlotação, estresse, doenças e melhorar a segurança\n\n• Uma ferramenta para organizações de proteção animal e comunidades avaliarem e aprimorarem seus abrigos\n\n• Referências para criação de regulamentações e estatutos relacionados a abrigos, e pontos de referência para mudanças organizacionais\n\n• Orientações para alojamento de animais em instalações existentes e prioridades para o projeto de novas construções\n\n• Um documento vivo que responde aos avanços na medicina de abrigos e pesquisa e prática de cuidados com animais.",
    imageSrc:
      "/assets/img/library/journal-of-shelter-medicine-community-animal-health.jpg",
    contentUrl:
      "/assets/pdf/GUIDELINES-FOR-STANDARDSOF-CARE-IN-ANIMAL-SHELTERS-2-ed-2022_compressed-1.pdf",
  },
  {
    slug: "2022-isfm-aafp-cat-friendly-veterinary-environment-guidelines",
    title: "2022 ISFM/AAFP Cat Friendly Veterinary Environment Guidelines",
    category: "Guias/Manuais",
    publishedAt: " 24/11/2022",
    summary:
      'Relevância prática: As "Diretrizes 2022 ISFM/AAFP para um Ambiente Veterinário Cat Friendly" (doravante "Diretrizes de Ambiente Veterinário Cat Friendly") descrevem como o ambiente da clínica veterinária pode ser ajustado para minimizar o desconforto (estresse) do paciente felino. Muitos componentes de uma visita ou permanência em clínica veterinária podem resultar em experiências negativas para os gatos. No entanto, é possível fazer muito para melhorar a experiência do gato, tornando a clínica mais "cat friendly". A exposição a outros gatos e a outras espécies pode ser reduzida, e adaptações podem ser feitas considerando os sentidos felinos e o comportamento específico da espécie. Os tutores podem preparar os gatos para a visita à clínica com orientações adequadas. Salas de espera, consultórios/salas de exame, enfermarias e outras áreas da clínica podem ser projetadas e ajustadas para reduzir o estresse e, assim, favorecer emoções positivas. As mudanças não precisam ser estruturais ou caras para serem eficazes e fazerem diferença para os gatos e, consequentemente, para os tutores e a equipe veterinária. Além disso, ao melhorar a experiência geral na clínica veterinária, há efeitos positivos na medicina preventiva, na identificação e recuperação de doenças e na adesão ao tratamento.\n\nDesafios clínicos: Um bom cuidado de saúde felina exige visitas à clínica veterinária, o que, por si só — por estar fora do território do gato e de seus ambientes familiares — pode levar a experiências negativas. Essas experiências podem desencadear emoções negativas (protetivas) e estresse fisiológico associado, o que pode resultar em achados clínicos enganosos, sofrimento do paciente, recuperação prolongada de doenças, mais dificuldades de manejo em visitas futuras e potencial lesão da equipe veterinária. Pode haver a crença equivocada de que clínicas veterinárias precisam passar por grandes reformas ou obras para se tornarem "cat friendly" e de que, se as espécies não puderem ser separadas, então as clínicas não conseguem melhorar o atendimento aos gatos. Estas Diretrizes buscam desfazer tais equívocos e oferecer orientações práticas detalhadas.\n\nBase de evidências: Estas Diretrizes foram elaboradas por uma Força-Tarefa de especialistas convocada pela International Society of Feline Medicine e pela American Association of Feline Practitioners, com base em uma extensa revisão da literatura e, quando faltam evidências, na experiência dos autores.\n\nEndossos: Estas Diretrizes foram endossadas por diversos grupos e organizações, conforme detalhado na página 1161 e em icatcare.org/cat-friendly-guidelines e catvets.com/environment.\n\nPalavras-chave: Clínica Cat Friendly; Prática Cat Friendly; sala de espera; sala de exame/consultório; enfermarias hospitalares; equipamentos cat friendly; sala de tratamento; UTI.',
    imageSrc:
      "/assets/img/library/2022-isfm-aafp-cat-friendly-veterinary-environment-guidelines.jpg",
    contentUrl:
      "/assets/pdf/2022-ISFM_AAFP-Cat-Friendly-Veterinary-Environment-Guidelines-_compressed.pdf",
  },
  {
    slug: "medicina-de-abrigos-principios-e-diretrizes",
    title: "Medicina de Abrigos: Princípios e Diretrizes",
    category: "Livros",
    imageSrc:
      "/assets/img/library/medicina-de-abrigos-principios-e-diretrizes.jpg",
    publishedAt: "05/11/2022",
    summary:
      "Livro Digital – Ebook | 1.140 páginas | ISBN: 978-65-00-55235-5\n\nMedicina de Abrigos: princípios e diretrizes, de Lucas Galdioli e Rita de Cassia Maria Garcia é dividida em 10 seções, e conta com a contribuição de mais de 60 colaboradores.\n\nEsta obra que tem como objetivo a difusão de conhecimento técnico-científico em medicina de abrigos para a promoção do manejo e bem-estar dos animais em situação de abrigos, o manejo populacional de cães e gatos, o ensino, pesquisa, extensão e a atuação profissional.\n\nEste livro visa fornecer parâmetros e diretrizes, de modo a padronizar e tornar correto os mais diversos procedimentos e atividades rotineiras de abrigos de animais de acordo com a realidade brasileira, seguindo uma sequência lógica, além de propiciar a disseminação e circulação de informações e conhecimentos técnico-científicos acerca da Medicina de Abrigos no Brasil. O livro será composto por informações amplas, mas específicas e detalhadas, com fornecimento de materiais para aplicação das práticas, bem como para uma consulta rápida e precisa escrita por diversos profissionais colaboradores experientes na área.\n\nEssa obra é grande importância para que seja possível a transformação de condições adversas e de vulnerabilidade, favorecendo a promoção da saúde coletiva, o bem-estar animal e o desenvolvimento sustentável.\n\nO livro digital Medicina de Abrigos: princípios e diretrizes, de Lucas Galdioli e Rita de Cassia Maria Garcia é dividida em 10 seções, e conta com a contribuição de mais de 60 colaboradores.",
    contentUrl:
      "https://hotmart.com/pt-br/marketplace/produtos/medicina-de-abrigos-principios-e-diretrizes/W76195126H",
    externalLinkText: "Clique aqui para adquirir o livro",
  },
  {
    slug: "vacinacao-e-vermifugacao-em-abrigos-de-caes-e-gatos",
    title: "Vacinação e Vermifugação em abrigos de cães e gatos",
    category: "Informativos Técnicos",
    imageSrc:
      "/assets/img/library/vacinacao-e-vermifugacao-em-abrigos-de-caes-e-gatos.jpg",
    contentUrl:
      "/assets/pdf/Lamina-Vacinacao-e-Vermifugacao-Caes-e-Gatos-Abrigos_compressed.pdf",
  },
  {
    slug: "manejo-higienico-abrigos-de-caes-e-gatos",
    title: "Manejo Higiênico Abrigos de Cães e Gatos",
    category: "Informativos Técnicos",
    publishedAt: " 22/10/2022",
    summary: "Autor: PremierPet",
    imageSrc:
      "/assets/img/library/manejo-higienico-abrigos-de-caes-e-gatos.jpg",
    contentUrl: "/assets/pdf/Lamina-Limpeza-Abrigos_compressed.pdf",
  },
  {
    slug: "clinica-convencional-x-med-abrigos",
    title: "Clínica Convencional x Med Abrigos",
    category: "Informativos Técnicos",
    publishedAt: "22/10/2022",
    summary:
      "A Medicina Veterinária tornou-se uma profissão que lida não só com os animais, mas com a saúde e o bem-estar dos seres humanos, reforçando sua importância no âmbito da Saúde Pública.\n\nAutor: PremierPet",
    imageSrc: "/assets/img/library/clinica-convencional-x-med-abrigos.jpg",
    contentUrl:
      "/assets/pdf/Lamina-Clinica-Convencional-x-Med-Abrigos_compressed.pdf",
  },
  {
    slug: "vaccination-principles-for-dogs-and-cats-in-animal-shelters",
    title: "Vaccination principles for dogs and cats in animal shelters",
    category: "Artigos Científicos",
    publishedAt: "30/09/2022",
    summary:
      "Princípios da vacinação de cães e gatos em abrigos\n\nLucas Galdioli, Karin Denise Botteon, Yasmin da Silva Gonçalves da Rocha, Michele Brugnerotto, Rita de Cassia Maria Garcia\n\nUniversidade Federal do Paraná, Departamento de Medicina Veterinária, Curitiba – PR, Brazil. Independent Researcher, São Paulo – SP, Brazil\n\nRESUMO\n\nOs abrigos de animais são locais com um alto risco de exposição às doenças infecciosas devido à alta densidade, à dinâmica populacional do abrigo e ao estresse a que os cães e gatos estão submetidos. O processo de imunização por meio das vacinas é um componente essencial no programa de prevenção e gestão de saúde e bem-estar para esses animais. Esta revisão tem como objetivo revisar as diretrizes sobre a vacinação de cães e gatos em ambientes de abrigos, ressaltando pontos de comparação com a realidade brasileira.\n\nPalavras-chave: Medicina de abrigos. Protocolos. Medicina veterinária preventiva. Vacina. Imunização.",
    imageSrc:
      "/assets/img/library/vaccination-principles-for-dogs-and-cats-in-animal-shelters.jpg",
    contentUrl:
      "/assets/pdf/Vaccination-principles-for-dogs-and-cats-in-animal-shelters.pdf",
  },
  {
    slug: "quarentena-e-isolamento-em-abrigos-de-caes-e-gatos",
    title: "Quarentena e Isolamento em abrigos de cães e gatos",
    category: "Informativos Técnicos",
    publishedAt: "30/09/2022",
    summary:
      "A arquitetura do abrigo tem impacto direto na eficácia de programas preventivos. Nesse sentido, ressalta-se a importância de assegurar áreas específicas para animais recém-admitidos e que estejam, ou não, apresentando problemas de saúde que possam comprometer o bem-estar dos animais já alojados, além de implantar boas práticas para higienização desses ambientes. Os espaços de quarentena e isolamento são áreas fundamentais para a saúde e bem-estar dos indivíduos e da população.",
    imageSrc:
      "/assets/img/library/quarentena-e-isolamento-em-abrigos-de-caes-e-gatos.jpg",
    contentUrl: "/assets/pdf/af3-projeto-mva-lamina-quarentena-digital-1.pdf",
  },
  {
    slug: "diretrizes-sobre-os-padroes-de-cuidados-em-abrigos-de-animais-1a-edicao",
    title: "Diretrizes sobre os Padrões de Cuidados em Abrigos de Animais (1ª Edição)",
    category: "Guias/Manuais",
    publishedAt: "30/09/2022",
    summary:
      "Edição: 1ª Edição | Local: São Paulo | Data: 2018\n\nVersão em Português\n\nEquipe técnica: Ariane Galdino de Oliveira, Camila Alves Pimentel, Camila Baptista da Silva, Flavio Lopes da Silva, Michele Araujo de Camargo, Keila Regina de Godoy, Thais Naomi da Silva Ishida\n\nTradução: Fabiana Buassaly Leistner\n\nRevisão técnica: Profª Drª Rita de Cassia Maria Garcia\n\nCapa e Institucionais: Sapien Design\n\nAgradecimento Especial: Association of Shelter Veterinarians e à Médica Veterinária Stefanie Sussai\n\nDiretrizes sobre os padrões de cuidados em abrigos de animais; [tradução Fabiana Buassaly Leistner]. – 1 ed. – São Paulo : PremieRpet® 2018.\n\nTítulo original: Guidelines for standards of care in animal shelters – 1 ed. – 2010.",
    imageSrc:
      "/assets/img/library/diretrizes-sobre-os-padroes-de-cuidados-em-abrigos-de-animais.jpg",
    contentUrl:
      "/assets/pdf/Diretrizes-sobre-os-Padroes-de-Cuidados-em-Abrigos-de-Animais.pdf",
  },
  {
    slug: "code-of-practice-for-the-management-of-dogs-and-cats-in-shelters-and-pounds",
    title:
      "Code of Practice for the Management of Dogs and Cats in Shelters and Pounds",
    category: "Guias/Manuais",
    publishedAt: "30/09/2022",
    summary:
      "Se você quiser receber estas informações/publicação em um formato acessível (como letras grandes ou áudio), ligue para o Centro de Atendimento ao Cliente pelo 136 186, TTY 1800 122 969, ou envie um e-mail para customer.service@ecodev.vic.gov.au.\n\nPublicado pelo Departamento de Desenvolvimento Econômico, Empregos, Transporte e Recursos, agosto de 2018.\n\n© O Estado de Victoria 2018\n\nEsta publicação é protegida por direitos autorais. Nenhuma parte pode ser reproduzida por qualquer processo, exceto de acordo com as disposições da Lei de Direitos Autorais de 1968.\n\nAutorizado pelo Departamento de Desenvolvimento Econômico, Empregos, Transporte e Recursos, 1 Spring Street, Melbourne 3000.\n\nISBN: 978-1-74264-805-7 (impresso) | ISBN: 978-1-74264-806-4 (online)\n\nAviso legal: Esta publicação pode ser útil para você, mas o Estado de Victoria e seus funcionários não garantem que a publicação esteja livre de falhas de qualquer tipo ou que seja totalmente apropriada para seus objetivos específicos e, portanto, se isentam de toda responsabilidade por qualquer erro, perda ou outra consequência que possa surgir do uso, por sua parte, de qualquer informação contida nesta publicação.",
    imageSrc:
      "/assets/img/library/code-of-practice-for-the-management-of-dogs-and-cats-in-shelters-and-pounds.jpg",
    contentUrl: "/assets/pdf/Code-of-practice-managment-shelters-pounds.pdf",
  },
  {
    slug: "2020-aafp-feline-retrovirus-testing-and-management-guidelines-special-article",
    title:
      "2020 AAFP Feline Retrovirus Testing and Management Guidelines – Special Article",
    category: "Guias/Manuais",
    publishedAt: "29/09/2022",
    summary:
      "Journal of Feline Medicine and Surgery (2020) 22, 5–30\n\nImportância clínica: As infecções pelo vírus da leucemia felina (FeLV) e pelo vírus da imunodeficiência felina (FIV) são encontradas em gatos no mundo todo. Ambas as infecções estão associadas a uma variedade de sinais clínicos e podem afetar a qualidade de vida e a longevidade.\n\nEscopo: Este documento é uma atualização das diretrizes de manejo de retrovírus felinos da American Association of Feline Practitioners (AAFP) de 2008 e representa o conhecimento atual sobre patogênese, diagnóstico, prevenção e tratamento das infecções por retrovírus em gatos.\n\nTestagem e interpretação: Embora existam vacinas disponíveis para FeLV em muitos países e para FIV em alguns países, a identificação de gatos infectados continua sendo um fator importante para prevenir novas infecções. O status retroviral de todo gato em risco de infecção deve ser conhecido. Os gatos devem ser testados o quanto antes após serem adquiridos, após exposição a um gato infectado ou a um gato com status de infecção desconhecido, antes da vacinação contra FeLV ou FIV e sempre que ocorrer doença clínica. Pode não ser possível determinar o status de infecção de um gato com base em um único teste em um único momento; pode ser necessária a repetição de testes usando métodos diferentes. Embora as infecções por FeLV e FIV possam estar associadas a doença clínica, alguns gatos infectados — especialmente os infectados por FIV — podem viver por muitos anos com boa qualidade de vida.\n\nManejo de gatos infectados: Há escassez de dados avaliando tratamentos para gatos infectados, especialmente medicamentos antirretrovirais e imunomoduladores. O manejo de gatos infectados se concentra em estratégias eficazes de cuidados preventivos de saúde, identificação e tratamento rápidos de doenças, bem como na limitação da disseminação da infecção.\n\nAutores: Susan Little, DVM, DABVP (Feline) – Co-presidente – Bytown Cat Hospital, Ottawa, ON, Canadá; Julie Levy, DVM, PhD, DACVIM, DABVP (Shelter Medicine) – Co-presidente – Maddie's Shelter Medicine Program, University of Florida, FL, EUA; Katrin Hartmann, Dr Med Vet, Dr Habil, DECVIM-CA – LMU Munich, Alemanha; Regina Hofmann-Lehmann, Dr Med Vet, Dr Habil, FVH – University of Zurich, Suíça; Margaret Hosie, BVM&S, MRCVS, BSc, PhD – University of Glasgow; Glenn Olah, DVM, PhD, DABVP (Feline) – Albuquerque Cat Clinic, NM, EUA; Kelly St Denis, MSc, DVM, DABVP (Feline) – Charing Cross Cat Clinic, ON, Canadá.",
    imageSrc:
      "/assets/img/library/2020-aafp-feline-retrovirus-testing-and-management-guidelines-special-article.jpg",
    contentUrl: "/assets/pdf/Guideline-Fiv-e-FELV.pdf",
  },
  {
    slug: "dog-and-cat-population-management",
    title: "Dog and Cat Population Management",
    category: "Guias/Manuais",
    publishedAt: "29/09/2022",
    summary:
      'As pessoas se importam profundamente com cães e gatos. Gerenciar as populações de cães e gatos pode ajudar a reduzir problemas de bem-estar animal e riscos para a saúde pública, com os ônus econômicos associados. No entanto, anos de controle inadequado ou desumano de "animais de rua" podem deixar o público indignado e os governos frustrados pela falta de progresso.\n\nNesse sentido, é essencial contar com orientações para políticas de gerenciamento de população de cães e gatos. Tais diretrizes podem fornecer um caminho claro e abrangente para lidar com esse desafio. Ao seguir essas orientações, os governos e autoridades podem tomar medidas eficazes e humanas para controlar as populações, proteger o bem-estar dos animais e garantir a segurança pública.\n\nCom uma abordagem baseada em evidências e melhores práticas, as orientações visam estabelecer padrões de cuidado adequados e promover a cooperação entre as partes interessadas, incluindo organizações de proteção animal, profissionais de saúde e a população em geral. Além disso, elas buscam enfatizar a importância da educação e conscientização pública sobre a responsabilidade compartilhada no cuidado desses animais.',
    imageSrc: "/assets/img/library/dog-and-cat-population-management.jpg",
    contentUrl: "/assets/pdf/29_09_2022_Population-Management-Report.pdf",
  },
  {
    slug: "capacitacao-e-percepcao-de-medicos-veterinarios-gestores-funcionarios-e-voluntarios-atuantes-nos-abrigos-em-medicina-de-abrigos-no-brasil",
    title:
      "Capacitação e percepção de médicos-veterinários, gestores, funcionários e voluntários atuantes nos abrigos em Medicina de Abrigos no Brasil",
    category: "Artigos Científicos",
    publishedAt: "26/08/2022",
    summary:
      "Os objetivos desse estudo foram avaliar um curso de capacitação para colaboradores atuantes em abrigos de animais por meio da educação à distância (EaD) e suas percepções sobre os manejos e protocolos em Medicina de Abrigos (MA). Um curso de capacitação foi elaborado em formato de EaD, voltado para pessoas que trabalhavam de forma direta ou indireta em algum abrigo de cão e gato. A avaliação do curso e análise da percepção dos participantes sobre os manejos e protocolos em MA foi coletada por meio de questionários pré e pós-curso, sendo as respostas organizadas em Excel® para análise descritiva. A comparação entre as respostas foi empregada o Teste de McNemar (…)\n\nPublicado em: Research, Society and Development, v. 11, n. 11, e402111133721, 2022 (CC BY 4.0) | ISSN 2525-3409\n\nDOI: http://dx.doi.org/10.33448/rsd-v11i11.33721\n\nRecebido: 03/08/2022 | Revisado: 16/08/2022 | Aceito: 18/08/2022 | Publicado: 26/08/2022\n\nAutores: Lucas Galdioli (ORCID: https://orcid.org/0000-0003-4870-013X) – Universidade Federal do Paraná, Brasil; Yasmin da Silva Gonçalves da Rocha (ORCID: https://orcid.org/0000-0002-3409-010X) – Universidade Federal do Paraná, Brasil; Rita de Cassia Maria Garcia (ORCID: https://orcid.org/0000-0001-7333-013X) – Universidade Federal do Paraná, Brasil.",
    imageSrc:
      "/assets/img/library/capacitacao-e-percepcao-de-medicos-veterinarios-gestores-funcionarios-e-voluntarios-atuantes-nos-abrigos-em-medicina-de-abrigos-no-brasil.jpg",
    contentUrl:
      "/assets/pdf/Capacitacao-e-percepcao-de-medicos-veterinarios-gestores-funcionarios-evoluntarios-atuantes-nos-abrigos-em-Medicina-de-Abrigos-no-Brasil.pdf",
  },
];
