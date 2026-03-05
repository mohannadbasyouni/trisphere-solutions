/**
 * Simple i18n for TriSphere – EN, FR, RU
 * Full page translations
 */
const TRANSLATIONS = {
    en: {
        // Nav
        'nav.services': 'Services',
        'nav.regions': 'Regions',
        'nav.leadership': 'Leadership',
        'nav.contact': 'Contact',
        'nav.energy': 'Energy & Assets',
        'nav.commodities': 'Commodities & Supply Chain',
        'nav.investment': 'Investment & Due Diligence',
        // Index – Hero
        'hero.bold': 'Strategic advisory',
        'hero.light': 'for',
        'hero.regular': 'industrial assets & commodities.',
        'hero.cta': '→ We advise on commercial tenders, supply chains, and market entry. Read more here.',
        'panel.energy': 'Energy',
        'panel.minerals': 'Minerals & Metals',
        'panel.business': 'Business & Investment',
        // Index – Mission
        'mission.headline': 'Global perspective.<br>Regional precision.',
        'mission.label': "TriSphere's Mission",
        'mission.block': 'We support corporates, sponsors, and investors in energy and minerals with strategic advisory and commercial precision. We enable bid structuring, channel partners, and risk mitigation, connecting resource potential with capital discipline.',
        // Index – Logo strip
        'logo.label': 'Professional background',
        'logo.disclaimer': "*Logos shown for identification only. Represents past employment and engagements of the firm's principals; not current clients or endorsements.",
        // Index – Focus areas
        'focus.label': 'Our focus areas',
        'focus.advisory': 'Advisory',
        'focus.advisory.desc': 'Commercial tenders, bid structuring, and market entry for energy and minerals.',
        'focus.trade': 'Trade & Supply Chain',
        'focus.trade.desc': 'Channel partner management and cross-border trade between GCC and Africa.',
        'focus.risk': 'Risk & Compliance',
        'focus.risk.desc': 'Jurisdictional risk mitigation and commercial feasibility alignment.',
        'focus.capital': 'Capital & Projects',
        'focus.capital.desc': 'Support for project sponsors and investors in industrial assets.',
        // Index – Leadership
        'lead.home.title': 'Leadership.',
        'lead.home.summary': 'TriSphere is led by decades of experience across global industry and trade—spanning energy, engineering, and cross-border commerce—with tenures at leading corporates and institutions. We combine operational insight with strategic advisory to support clients in the GCC, Africa, and beyond.',
        'btn.view_profile': 'View Profile',
        // Footer
        'footer.copy': 'All Rights Reserved.',
        // Services page
        'services.hero.title': 'Services & Capabilities',
        'services.hero.desc': 'We function as an extension of your commercial development team. Our mandate is to structure deals that remain resilient against market volatility and regulatory shifts.',
        'services.energy.title': 'Energy Sector Advisory',
        'services.energy.subtitle': 'Energy Infrastructure & Asset Management',
        'services.energy.desc': 'We advise on the acquisition, optimization, and divestment of energy assets, ranging from conventional oil and gas operations to transitional power infrastructure. We assist clients in auditing existing portfolios for inefficiencies and structuring partnerships that share operational risk.',
        'services.energy.li1': 'Audit existing portfolios for inefficiencies.',
        'services.energy.li2': 'Support asset evaluation and lifecycle planning.',
        'services.energy.li3': 'Commercial feasibility studies for greenfield projects.',
        'services.energy.li4': 'Bankability and revenue modeling.',
        'services.commodities.title': 'Minerals & Metals',
        'services.commodities.subtitle': 'Commodities Trading & Supply Chain',
        'services.commodities.desc': 'TriSphere facilitates the physical trade of critical minerals and industrial metals. We advise on structuring secure supply chains for end-users and processors. Our team supports off-take negotiations and helps design logistics frameworks.',
        'services.commodities.li1': 'Support off-take and commercial negotiations.',
        'services.commodities.li2': 'Manage logistics frameworks for raw material delivery.',
        'services.commodities.li3': 'Verify source provenance for buyers.',
        'services.commodities.li4': 'Identify creditworthy counterparties for sellers.',
        'services.investment.title': 'Investment Consultancy',
        'services.investment.subtitle': 'Direct Investment & Due Diligence',
        'services.investment.desc': 'We guide private capital and institutional funds through the pre-investment phase of industrial projects. Our due diligence process evaluates both financial models and operational realities.',
        'services.investment.li1': 'Identify regulatory permitting and labor liabilities.',
        'services.investment.li2': 'Evaluate logistics bottlenecks.',
        'services.investment.li3': 'Support transaction execution and coordination.',
        'services.investment.li4': 'Milestone verification against deployment schedules.',
        'btn.discuss': 'Discuss Your Project',
        'services.learn_more': 'Learn more',
        // Region page
        'region.hero.title': 'Regional Focus',
        'region.hero.desc': "We advise clients across four core regions: North America, Europe, the GCC, and Africa. Each market demands distinct regulatory understanding and commercial networks. Our team bridges capital, technology, and resources across these corridors.",
        'region.northamerica.title': 'North America',
        'region.northamerica.subtitle': 'Capital Markets & Industrial Supply Chains',
        'region.northamerica.p1': "The United States and Canada represent the world's largest energy consumers and among the most sophisticated capital markets for industrial assets. We advise North American corporates and investors on cross-border supply chain structuring, M&A due diligence, and market entry into resource-rich regions.",
        'region.northamerica.p2': 'Our understanding of US and Canadian regulatory frameworks—including energy policy, critical minerals initiatives, and trade compliance—enables clients to structure transactions that meet both commercial and compliance objectives.',
        'region.europe.title': 'Europe',
        'region.europe.subtitle': 'Energy Transition & Critical Minerals',
        'region.europe.p1': "Europe's energy transition and industrial decarbonisation drive unprecedented demand for critical minerals and diversified supply chains. We support European clients—from utilities to OEMs—in securing long-term offtake, evaluating African and GCC resource partnerships, and navigating EU regulatory requirements.",
        'region.europe.p2': 'Our network spans key EU markets and the UK, with particular focus on connecting European capital and technology with resource development opportunities in emerging markets.',
        'region.gcc.title': 'The GCC',
        'region.gcc.subtitle': 'Capital Deployment & Industrial Diversification',
        'region.gcc.p1': 'As the Gulf region pivots toward industrial diversification and downstream manufacturing, the demand for raw materials and technical partnerships has intensified. We assist GCC-based entities in securing resource security and identifying external investment opportunities that align with national economic visions.',
        'region.gcc.p2': 'Our network within the region allows us to navigate local content requirements and government tender processes, ensuring that foreign entities entering the market remain compliant.',
        'region.africa.title': 'Africa',
        'region.africa.subtitle': 'Resource Development & Market Entry',
        'region.africa.p1': 'Africa remains the primary source for the minerals essential to global industry. However, extracting value requires navigating complex jurisdictions. TriSphere maintains deep networks across key markets in West, East, and Southern Africa.',
        'region.africa.p2': 'We assist clients in negotiating mining concessions, understanding local community frameworks, and establishing secure export logistics. We focus on mitigating the specific risks associated with emerging markets, prioritizing legal certainty.',
        'btn.view_leadership': 'View Leadership Profile',
        // Leadership page
        'lead.hero.title': 'Firm Leadership',
        'lead.hero.desc': 'TriSphere Industrial Solutions is founded on practical commercial experience. We provide guidance rooted in two decades of operational engagement across the GCC and African markets.',
        'lead.name': 'ARahim Amouri',
        'lead.role': 'Principal & Managing Director',
        'lead.p1': 'Mr. Amouri founded TriSphere with over 20 years of experience in business development, tender management, and industrial operations. His background spans the energy sector, industrial manufacturing, and international trade promotion.',
        'lead.p2': 'Prior to establishing TriSphere, he held commercial and operational roles with major multinational entities including <strong>Halliburton</strong>, <strong>John Crane</strong>, <strong>Brunswick Corporation</strong>, <strong>BP (British Petroleum)</strong>, and <strong>Solid Invest UK</strong>. His experience also includes serving as a Commercial Officer for <strong>UK Trade & Investment (UKTI)</strong>, where he facilitated market entry and export advisory for British companies in North Africa.',
        'lead.expertise': 'Functional Expertise',
        'lead.expertise.li1': '• Tender & Bid Management',
        'lead.expertise.li2': '• Channel Partner Structuring',
        'lead.expertise.li3': '• Cross-Border Logistics (Incoterms/LCs)',
        'lead.expertise.li4': '• Government & Trade Liaison',
        'lead.expertise.li5': '• Commodities Advisory',
        'btn.linkedin': 'LinkedIn',
        'btn.contact_firm': 'Contact the Firm',
        // Contact page
        'contact.hero.title': 'Contact Us',
        'contact.hero.desc': 'We invite inquiries from corporates, project sponsors, and investors. Please use the form below to outline the nature of your inquiry. All communications are treated with strict confidentiality.',
        'form.name': 'Name',
        'form.org': 'Organization / Company',
        'form.email': 'Corporate Email',
        'form.email_placeholder': 'Please use a business domain',
        'form.subject': 'Subject',
        'form.subject.advisory': 'Advisory Inquiry',
        'form.subject.partnership': 'Partnership',
        'form.subject.media': 'Media',
        'form.subject.other': 'Other',
        'form.message': 'Message',
        'form.consent': 'I consent to being contacted regarding this inquiry.',
        'form.submit': 'Submit Inquiry',
    },
    fr: {
        'nav.services': 'Services',
        'nav.regions': 'Régions',
        'nav.leadership': 'Direction',
        'nav.contact': 'Contact',
        'nav.energy': 'Énergie & Actifs',
        'nav.commodities': 'Matières premières & Chaîne d\'approvisionnement',
        'nav.investment': 'Investissement & Due diligence',
        'hero.bold': 'Conseil stratégique',
        'hero.light': 'pour',
        'hero.regular': 'les actifs industriels et les matières premières.',
        'hero.cta': '→ Nous conseillons sur les appels d\'offres commerciaux, les chaînes d\'approvisionnement et l\'entrée sur les marchés. En savoir plus.',
        'panel.energy': 'Énergie',
        'panel.minerals': 'Minerais & Métaux',
        'panel.business': 'Affaires & Investissement',
        'mission.headline': 'Perspective mondiale.<br>Précision régionale.',
        'mission.label': 'Mission TriSphere',
        'mission.block': 'Nous accompagnons les entreprises, sponsors et investisseurs dans l\'énergie et les minéraux avec un conseil stratégique et une précision commerciale. Nous facilitons la structuration des appels d\'offres, les partenariats de distribution et l\'atténuation des risques, reliant le potentiel des ressources à la discipline du capital.',
        'logo.label': 'Parcours professionnel',
        'logo.disclaimer': '*Logos affichés à titre d\'identification uniquement. Représentent les emplois et mandats passés des dirigeants du cabinet ; pas des clients ou recommandations actuels.',
        'focus.label': 'Nos domaines d\'intervention',
        'focus.advisory': 'Conseil',
        'focus.advisory.desc': 'Appels d\'offres commerciaux, structuration des offres et entrée sur les marchés pour l\'énergie et les minéraux.',
        'focus.trade': 'Commerce & Chaîne d\'approvisionnement',
        'focus.trade.desc': 'Gestion des partenaires de distribution et commerce transfrontalier entre le CCG et l\'Afrique.',
        'focus.risk': 'Risque & Conformité',
        'focus.risk.desc': 'Atténuation des risques juridictionnels et alignement de la faisabilité commerciale.',
        'focus.capital': 'Capital & Projets',
        'focus.capital.desc': 'Soutien aux sponsors de projets et investisseurs dans les actifs industriels.',
        'lead.home.title': 'Direction.',
        'lead.home.summary': 'TriSphere s\'appuie sur des décennies d\'expérience dans l\'industrie et le commerce mondiaux—énergie, ingénierie et commerce transfrontalier—avec des postes dans des entreprises et institutions de premier plan. Nous combinons expertise opérationnelle et conseil stratégique pour accompagner les clients au CCG, en Afrique et au-delà.',
        'btn.view_profile': 'Voir le profil',
        'footer.copy': 'Tous droits réservés.',
        'services.hero.title': 'Services & Capacités',
        'services.hero.desc': 'Nous agissons comme une extension de votre équipe de développement commercial. Notre mandat est de structurer des transactions résilientes face à la volatilité des marchés et aux changements réglementaires.',
        'services.energy.title': 'Conseil secteur énergétique',
        'services.energy.subtitle': 'Infrastructures énergétiques & Gestion d\'actifs',
        'services.energy.desc': 'Nous conseillons sur l\'acquisition, l\'optimisation et la cession d\'actifs énergétiques, des opérations pétrolières et gazières conventionnelles aux infrastructures de transition énergétique. Nous aidons les clients à auditer leurs portefeuilles existants et à structurer des partenariats partageant le risque opérationnel.',
        'services.energy.li1': 'Audit des portefeuilles existants.',
        'services.energy.li2': 'Évaluation des actifs et planification du cycle de vie.',
        'services.energy.li3': 'Études de faisabilité commerciale pour projets greenfield.',
        'services.energy.li4': 'Modélisation de la bancabilité et des revenus.',
        'services.commodities.title': 'Minerais & Métaux',
        'services.commodities.subtitle': 'Commerce de matières premières & Chaîne d\'approvisionnement',
        'services.commodities.desc': 'TriSphere facilite le commerce physique de minéraux critiques et de métaux industriels. Nous conseillons sur la structuration de chaînes d\'approvisionnement sécurisées pour les utilisateurs finaux et les transformateurs. Notre équipe accompagne les négociations d\'offtake et la conception de cadres logistiques.',
        'services.commodities.li1': 'Soutien aux négociations d\'offtake et commerciales.',
        'services.commodities.li2': 'Gestion des cadres logistiques pour la livraison de matières premières.',
        'services.commodities.li3': 'Vérification de la provenance pour les acheteurs.',
        'services.commodities.li4': 'Identification de contreparties solvables pour les vendeurs.',
        'services.investment.title': 'Conseil en investissement',
        'services.investment.subtitle': 'Investissement direct & Due diligence',
        'services.investment.desc': 'Nous guidons les capitaux privés et les fonds institutionnels dans la phase pré-investissement des projets industriels. Notre processus de due diligence évalue à la fois les modèles financiers et les réalités opérationnelles.',
        'services.investment.li1': 'Identification des permis réglementaires et des passifs sociaux.',
        'services.investment.li2': 'Évaluation des goulots d\'étranglement logistiques.',
        'services.investment.li3': 'Soutien à l\'exécution et à la coordination des transactions.',
        'services.investment.li4': 'Vérification des jalons par rapport aux calendriers de déploiement.',
        'btn.discuss': 'Discuter de votre projet',
        'services.learn_more': 'En savoir plus',
        'region.hero.title': 'Focus régional',
        'region.hero.desc': 'Nous conseillons les clients dans quatre régions clés : Amérique du Nord, Europe, le CCG et l\'Afrique. Chaque marché exige une compréhension réglementaire et des réseaux commerciaux distincts. Notre équipe relie capital, technologie et ressources à travers ces corridors.',
        'region.northamerica.title': 'Amérique du Nord',
        'region.northamerica.subtitle': 'Marchés de capitaux & Chaînes d\'approvisionnement industrielles',
        'region.northamerica.p1': 'Les États-Unis et le Canada représentent les plus grands consommateurs d\'énergie au monde et parmi les marchés de capitaux les plus sophistiqués pour les actifs industriels. Nous conseillons les entreprises et investisseurs nord-américains sur la structuration transfrontalière des chaînes d\'approvisionnement, la due diligence M&A et l\'entrée sur les marchés riches en ressources.',
        'region.northamerica.p2': 'Notre compréhension des cadres réglementaires américains et canadiens—politique énergétique, initiatives sur les minéraux critiques, conformité commerciale—permet aux clients de structurer des transactions répondant aux objectifs commerciaux et de conformité.',
        'region.europe.title': 'Europe',
        'region.europe.subtitle': 'Transition énergétique & Minéraux critiques',
        'region.europe.p1': 'La transition énergétique et la décarbonisation industrielle de l\'Europe génèrent une demande sans précédent de minéraux critiques et de chaînes d\'approvisionnement diversifiées. Nous accompagnons les clients européens—des utilities aux équipementiers—dans la sécurisation d\'offtake à long terme, l\'évaluation de partenariats ressources en Afrique et au CCG, et la navigation des exigences réglementaires de l\'UE.',
        'region.europe.p2': 'Notre réseau couvre les marchés clés de l\'UE et le Royaume-Uni, avec un accent particulier sur la connexion du capital et de la technologie européens aux opportunités de développement des ressources dans les marchés émergents.',
        'region.gcc.title': 'Le CCG',
        'region.gcc.subtitle': 'Déploiement de capital & Diversification industrielle',
        'region.gcc.p1': 'Alors que la région du Golfe pivote vers la diversification industrielle et la fabrication en aval, la demande en matières premières et partenariats techniques s\'intensifie. Nous aidons les entités basées au CCG à sécuriser leur approvisionnement en ressources et à identifier des opportunités d\'investissement externe alignées avec les visions économiques nationales.',
        'region.gcc.p2': 'Notre réseau dans la région nous permet de naviguer dans les exigences de contenu local et les processus d\'appels d\'offres gouvernementaux, garantissant que les entités étrangères entrant sur le marché restent conformes.',
        'region.africa.title': 'Afrique',
        'region.africa.subtitle': 'Développement des ressources & Entrée sur le marché',
        'region.africa.p1': 'L\'Afrique reste la source principale des minéraux essentiels à l\'industrie mondiale. Cependant, extraire de la valeur nécessite de naviguer dans des juridictions complexes. TriSphere entretient des réseaux profonds dans les marchés clés d\'Afrique de l\'Ouest, de l\'Est et australe.',
        'region.africa.p2': 'Nous aidons les clients à négocier des concessions minières, à comprendre les cadres communautaires locaux et à établir des logistiques d\'exportation sécurisées. Nous nous concentrons sur l\'atténuation des risques spécifiques aux marchés émergents, en priorisant la certitude juridique.',
        'btn.view_leadership': 'Voir le profil de direction',
        'lead.hero.title': 'Direction du cabinet',
        'lead.hero.desc': 'TriSphere Industrial Solutions est fondé sur une expérience commerciale pratique. Nous fournissons des conseils ancrés dans deux décennies d\'engagement opérationnel sur les marchés du CCG et africains.',
        'lead.name': 'ARahim Amouri',
        'lead.role': 'Associé & Directeur général',
        'lead.p1': 'M. Amouri a fondé TriSphere avec plus de 20 ans d\'expérience en développement commercial, gestion des appels d\'offres et opérations industrielles. Son parcours couvre le secteur énergétique, la fabrication industrielle et la promotion du commerce international.',
        'lead.p2': 'Avant de créer TriSphere, il a occupé des postes commerciaux et opérationnels chez des multinationales majeures dont <strong>Halliburton</strong>, <strong>John Crane</strong>, <strong>Brunswick Corporation</strong>, <strong>BP (British Petroleum)</strong> et <strong>Solid Invest UK</strong>. Son expérience inclut également le poste d\'officier commercial pour <strong>UK Trade & Investment (UKTI)</strong>, où il a facilité l\'entrée sur le marché et le conseil à l\'export pour les entreprises britanniques en Afrique du Nord.',
        'lead.expertise': 'Expertise fonctionnelle',
        'lead.expertise.li1': '• Gestion des appels d\'offres',
        'lead.expertise.li2': '• Structuration des partenaires de distribution',
        'lead.expertise.li3': '• Logistique transfrontalière (Incoterms/LC)',
        'lead.expertise.li4': '• Liaison gouvernementale et commerciale',
        'lead.expertise.li5': '• Conseil en matières premières',
        'btn.linkedin': 'LinkedIn',
        'btn.contact_firm': 'Contacter le cabinet',
        'contact.hero.title': 'Contactez-nous',
        'contact.hero.desc': 'Nous invitons les entreprises, sponsors de projets et investisseurs à nous contacter. Veuillez utiliser le formulaire ci-dessous pour décrire la nature de votre demande. Toutes les communications sont traitées de manière strictement confidentielle.',
        'form.name': 'Nom',
        'form.org': 'Organisation / Société',
        'form.email': 'Email professionnel',
        'form.email_placeholder': 'Veuillez utiliser un domaine professionnel',
        'form.subject': 'Sujet',
        'form.subject.advisory': 'Demande de conseil',
        'form.subject.partnership': 'Partenariat',
        'form.subject.media': 'Médias',
        'form.subject.other': 'Autre',
        'form.message': 'Message',
        'form.consent': 'Je consens à être contacté concernant cette demande.',
        'form.submit': 'Envoyer la demande',
    },
    ru: {
        'nav.services': 'Услуги',
        'nav.regions': 'Регионы',
        'nav.leadership': 'Руководство',
        'nav.contact': 'Контакты',
        'nav.energy': 'Энергетика и активы',
        'nav.commodities': 'Сырье и цепочка поставок',
        'nav.investment': 'Инвестиции и проверка',
        'hero.bold': 'Стратегический консалтинг',
        'hero.light': 'для',
        'hero.regular': 'промышленных активов и сырьевых товаров.',
        'hero.cta': '→ Консультируем по коммерческим тендерам, цепочкам поставок и выходу на рынок. Подробнее.',
        'panel.energy': 'Энергия',
        'panel.minerals': 'Минералы и металлы',
        'panel.business': 'Бизнес и инвестиции',
        'mission.headline': 'Глобальная перспектива.<br>Региональная точность.',
        'mission.label': 'Миссия TriSphere',
        'mission.block': 'Мы поддерживаем корпорации, спонсоров и инвесторов в энергетике и минералах стратегическим консалтингом и коммерческой точностью. Обеспечиваем структурирование тендеров, партнерские каналы и снижение рисков, связывая потенциал ресурсов с дисциплиной капитала.',
        'logo.label': 'Профессиональный опыт',
        'logo.disclaimer': '*Логотипы показаны только для идентификации. Представляют прошлую занятость и обязательства руководителей фирмы; не текущих клиентов или одобрений.',
        'focus.label': 'Наши направления',
        'focus.advisory': 'Консалтинг',
        'focus.advisory.desc': 'Коммерческие тендеры, структурирование заявок и выход на рынок в энергетике и минералах.',
        'focus.trade': 'Торговля и цепочка поставок',
        'focus.trade.desc': 'Управление партнерами и трансграничная торговля между ССАГПЗ и Африкой.',
        'focus.risk': 'Риски и соответствие',
        'focus.risk.desc': 'Снижение юрисдикционных рисков и согласование коммерческой целесообразности.',
        'focus.capital': 'Капитал и проекты',
        'focus.capital.desc': 'Поддержка спонсоров проектов и инвесторов в промышленных активах.',
        'lead.home.title': 'Руководство.',
        'lead.home.summary': 'TriSphere опирается на десятилетия опыта в мировой промышленности и торговле—энергетика, инженерия и трансграничная коммерция—с опытом работы в ведущих корпорациях и институтах. Сочетаем операционную экспертизу со стратегическим консалтингом для поддержки клиентов в ССАГПЗ, Африке и за их пределами.',
        'btn.view_profile': 'Смотреть профиль',
        'footer.copy': 'Все права защищены.',
        'services.hero.title': 'Услуги и возможности',
        'services.hero.desc': 'Мы действуем как расширение вашей коммерческой команды. Наша задача — структурировать сделки, устойчивые к волатильности рынка и регуляторным изменениям.',
        'services.energy.title': 'Консалтинг в энергетике',
        'services.energy.subtitle': 'Энергетическая инфраструктура и управление активами',
        'services.energy.desc': 'Консультируем по приобретению, оптимизации и продаже энергетических активов — от традиционных нефтегазовых операций до переходной энергоинфраструктуры. Помогаем клиентам аудировать портфели и структурировать партнерства с распределением операционных рисков.',
        'services.energy.li1': 'Аудит существующих портфелей.',
        'services.energy.li2': 'Оценка активов и планирование жизненного цикла.',
        'services.energy.li3': 'Исследования коммерческой целесообразности для greenfield-проектов.',
        'services.energy.li4': 'Моделирование банковской привлекательности и доходов.',
        'services.commodities.title': 'Минералы и металлы',
        'services.commodities.subtitle': 'Торговля сырьем и цепочка поставок',
        'services.commodities.desc': 'TriSphere содействует физической торговле критическими минералами и промышленными металлами. Консультируем по структурированию надежных цепочек поставок для конечных потребителей и переработчиков. Поддерживаем переговоры по оффтейку и проектирование логистических рамок.',
        'services.commodities.li1': 'Поддержка оффтейк и коммерческих переговоров.',
        'services.commodities.li2': 'Управление логистическими рамками доставки сырья.',
        'services.commodities.li3': 'Верификация происхождения для покупателей.',
        'services.commodities.li4': 'Идентификация платежеспособных контрагентов для продавцов.',
        'services.investment.title': 'Инвестиционный консалтинг',
        'services.investment.subtitle': 'Прямые инвестиции и проверка',
        'services.investment.desc': 'Ведем частный капитал и институциональные фонды через предынвестиционную фазу промышленных проектов. Наш процесс проверки оценивает как финансовые модели, так и операционные реалии.',
        'services.investment.li1': 'Выявление регуляторных разрешений и трудовых обязательств.',
        'services.investment.li2': 'Оценка логистических узких мест.',
        'services.investment.li3': 'Поддержка исполнения и координации сделок.',
        'services.investment.li4': 'Проверка этапов по графикам развертывания.',
        'btn.discuss': 'Обсудить ваш проект',
        'services.learn_more': 'Подробнее',
        'region.hero.title': 'Региональный фокус',
        'region.hero.desc': 'Мы консультируем клиентов в четырех ключевых регионах: Северная Америка, Европа, ССАГПЗ и Африка. Каждый рынок требует особого понимания регуляторики и коммерческих сетей. Наша команда связывает капитал, технологии и ресурсы в этих коридорах.',
        'region.northamerica.title': 'Северная Америка',
        'region.northamerica.subtitle': 'Рынки капитала и промышленные цепочки поставок',
        'region.northamerica.p1': 'США и Канада представляют крупнейших потребителей энергии в мире и одни из самых развитых рынков капитала для промышленных активов. Мы консультируем североамериканские корпорации и инвесторов по трансграничной структуризации цепочек поставок, due diligence M&A и выходу на рынки, богатые ресурсами.',
        'region.northamerica.p2': 'Наше понимание регуляторных рамок США и Канады—включая энергетическую политику, инициативы по критическим минералам и торговую комплаенс—позволяет клиентам структурировать сделки, отвечающие коммерческим и регуляторным целям.',
        'region.europe.title': 'Европа',
        'region.europe.subtitle': 'Энергетический переход и критические минералы',
        'region.europe.p1': 'Энергетический переход и промышленная декарбонизация Европы создают беспрецедентный спрос на критические минералы и диверсифицированные цепочки поставок. Мы поддерживаем европейских клиентов—от utilities до OEM—в обеспечении долгосрочного оффтейка, оценке партнерств по ресурсам в Африке и ССАГПЗ и навигации требований регуляторики ЕС.',
        'region.europe.p2': 'Наша сеть охватывает ключевые рынки ЕС и Великобританию, с особым фокусом на соединении европейского капитала и технологий с возможностями развития ресурсов на развивающихся рынках.',
        'region.gcc.title': 'ССАГПЗ',
        'region.gcc.subtitle': 'Размещение капитала и промышленная диверсификация',
        'region.gcc.p1': 'По мере того как регион Залива переходит к промышленной диверсификации и переработке, растет спрос на сырье и технические партнерства. Помогаем субъектам ССАГПЗ обеспечивать ресурсную безопасность и выявлять внешние инвестиционные возможности, соответствующие национальным экономическим видениям.',
        'region.gcc.p2': 'Наша сеть в регионе позволяет ориентироваться в требованиях локального содержания и государственных тендерных процессах, обеспечивая соответствие иностранных субъектов при выходе на рынок.',
        'region.africa.title': 'Африка',
        'region.africa.subtitle': 'Развитие ресурсов и выход на рынок',
        'region.africa.p1': 'Африка остается основным источником минералов, необходимых мировой промышленности. Однако извлечение ценности требует навигации в сложных юрисдикциях. TriSphere поддерживает глубокие сети на ключевых рынках Западной, Восточной и Южной Африки.',
        'region.africa.p2': 'Помогаем клиентам в переговорах по горным концессиям, понимании локальных общественных рамок и установлении надежной экспортной логистики. Фокусируемся на снижении рисков, специфичных для развивающихся рынков, приоритезируя правовую определенность.',
        'btn.view_leadership': 'Смотреть профиль руководства',
        'lead.hero.title': 'Руководство фирмы',
        'lead.hero.desc': 'TriSphere Industrial Solutions основана на практическом коммерческом опыте. Предоставляем консультации, основанные на двух десятилетиях операционного взаимодействия на рынках ССАГПЗ и Африки.',
        'lead.name': 'ARahim Amouri',
        'lead.role': 'Партнер и управляющий директор',
        'lead.p1': 'Г-н Amouri основал TriSphere с более чем 20-летним опытом в развитии бизнеса, управлении тендерами и промышленных операциях. Его опыт охватывает энергетический сектор, промышленное производство и содействие международной торговле.',
        'lead.p2': 'До создания TriSphere занимал коммерческие и операционные должности в крупных транснациональных компаниях, включая <strong>Halliburton</strong>, <strong>John Crane</strong>, <strong>Brunswick Corporation</strong>, <strong>BP (British Petroleum)</strong> и <strong>Solid Invest UK</strong>. Его опыт также включает работу коммерческим офицером в <strong>UK Trade & Investment (UKTI)</strong>, где он содействовал выходу на рынок и экспортному консультированию британских компаний в Северной Африке.',
        'lead.expertise': 'Функциональная экспертиза',
        'lead.expertise.li1': '• Управление тендерами и заявками',
        'lead.expertise.li2': '• Структурирование партнерских каналов',
        'lead.expertise.li3': '• Трансграничная логистика (Incoterms/аккредитивы)',
        'lead.expertise.li4': '• Связь с правительством и торговлей',
        'lead.expertise.li5': '• Консалтинг по сырьевым товарам',
        'btn.linkedin': 'LinkedIn',
        'btn.contact_firm': 'Связаться с фирмой',
        'contact.hero.title': 'Связаться с нами',
        'contact.hero.desc': 'Приглашаем запросы от корпораций, спонсоров проектов и инвесторов. Используйте форму ниже для описания характера вашего запроса. Вся переписка обрабатывается строго конфиденциально.',
        'form.name': 'Имя',
        'form.org': 'Организация / Компания',
        'form.email': 'Корпоративная почта',
        'form.email_placeholder': 'Используйте корпоративный домен',
        'form.subject': 'Тема',
        'form.subject.advisory': 'Консультационный запрос',
        'form.subject.partnership': 'Партнерство',
        'form.subject.media': 'СМИ',
        'form.subject.other': 'Другое',
        'form.message': 'Сообщение',
        'form.consent': 'Я согласен на связь по данному запросу.',
        'form.submit': 'Отправить запрос',
    },
};

const LANG_KEY = 'trisphere-lang';

function getLang() {
    return localStorage.getItem(LANG_KEY) || 'en';
}

function setLang(code) {
    localStorage.setItem(LANG_KEY, code);
    document.documentElement.lang = code === 'en' ? 'en' : code === 'fr' ? 'fr' : 'ru';
}

function applyTranslations() {
    const lang = getLang();
    const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) {
            if (el.hasAttribute('data-i18n-html')) {
                el.innerHTML = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key] !== undefined) {
            el.placeholder = t[key];
        }
    });

    document.querySelectorAll('.lang-current').forEach((el) => {
        el.textContent = lang.toUpperCase();
    });

}

function initLangSwitcher() {
    setLang(getLang());
    applyTranslations();

    document.querySelectorAll('.nav-item-lang .nav-link-trigger').forEach((btn) => {
        btn.addEventListener('click', (e) => e.preventDefault());
    });

    document.querySelectorAll('.nav-dropdown-link[data-lang]').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const code = link.getAttribute('data-lang');
            setLang(code);
            applyTranslations();
        });
    });
}

document.addEventListener('DOMContentLoaded', initLangSwitcher);
