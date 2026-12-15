import type { Dictionary } from "./types";

export const fr: Dictionary = {
  meta: {
    title: "Zakariae Jaafari — Ingénieur logiciel · Data Engineering",
    description:
      "Ingénieur logiciel à Rabat, plus de 4 ans de livraison en production. Applications Java, .NET et Angular, pipelines de données avec Airflow, dbt et Kafka, et intégration de l'IA avec RAG et agents LLM.",
  },
  nav: {
    projects: "Projets",
    experience: "Expérience",
    skills: "Compétences",
    education: "Formation",
    contact: "Contact",
    cv: "Télécharger le CV",
    menu: "Menu",
    skip: "Aller au contenu",
    primary: "Principale",
    mobile: "Mobile",
    languages: "Langue",
    theme: "Changer de thème clair ou sombre"
  },
  hero: {
    role: "Ingénieur logiciel, backends Java, plateformes de données et IA",
    summary: "Depuis plus de quatre ans, je livre des logiciels en production pour le secteur public et des clients institutionnels, avec Java / Spring Boot, .NET, Angular et Mendix. Je construis aussi des pipelines de données testés et des applications d'IA : RAG, agents LLM et les API qui les entourent.",
    contact: "Me contacter",
    photoAlt: "Portrait de Zakariae Jaafari en chemise blanche.",
    facts: [
      {
        label: "Ouvert à",
        value: "Postes d'ingénieur logiciel et de data engineer en Europe francophone"
      },
      {
        label: "Basé à",
        value: "Rabat, Maroc"
      },
      {
        label: "Langues",
        value: "Français et anglais courants, arabe langue maternelle"
      },
      {
        label: "Formé à",
        value: "L'INSEA et l'Université Laval"
      }
    ]
  },
  map: {
    heading: "Le plan de mes projets",
    caption: "Chaque ligne est un projet public. Chaque station est une technologie utilisée. Choisissez une ligne pour ouvrir le projet.",
    label: "Plan de type métro reliant cinq projets et leurs technologies communes. Kafka, Flink, MinIO, PostgreSQL, Parquet, DuckDB, dbt et MotherDuck servent chacun plusieurs projets."
  },
  experience: {
    heading: "Expérience",
    environment: "Environnement",
    roles: [
      {
        id: "add",
        short: "ADD",
        title: "Ingénieur Full Stack et consultant Mendix (Freelance)",
        company: "Agence de Développement du Digital (ADD)",
        location: "Rabat, Maroc",
        start: "Sept. 2024",
        end: "Aujourd'hui",
        bullets: [
          "Développement de services numériques publics de bout en bout : API Java 21 / Spring Boot et .NET 8, interfaces Angular / React, applications Mendix livrées en production en Scrum.",
          "Conception de l'architecture de la plateforme documentaire GED (.NET 8, Angular, SQL Server, MinIO, Keycloak) : droits par document, workflows de validation, archivage et recherche.",
          "Développement d'applications Mendix : widgets JavaScript personnalisés, workflows métier, intégrations REST et OData.",
          "Intégration de flux inter-services avec Kafka et Redis, sécurisés par Keycloak, testés avec JUnit et Mockito, livrés sur Docker / Kubernetes via GitLab CI/CD.",
          "Pilotage du reverse engineering d'applications Mendix vers Spring Boot et Next.js ; encadrement de développeurs juniors.",
        ],
      },
      {
        id: "inetum",
        short: "Inetum",
        title: "Ingénieur d'étude et développement",
        company: "Inetum Maroc",
        location: "Rabat, Maroc",
        start: "Août 2022",
        end: "Août 2024",
        bullets: [
          "Microservices Spring Boot, API REST / SOAP et interfaces Angular pour des clients publics et institutionnels.",
          "Projets : SDDA pour le Ministère de la Transition Numérique, MASIRH pour les RH de la fonction publique, et Inquad, qui a relié des systèmes d'information après le séisme de 2023 au Maroc.",
          "Pilotage de la migration des bases de données d'Oracle vers SQL Server et optimisation des performances.",
          "Tests unitaires et d'intégration sur les parcours critiques ; conteneurs Docker livrés via Jenkins et GitLab CI avec Sonar.",
        ],
      },
      {
        id: "beneva",
        short: "Beneva",
        title: "Stagiaire science des données et IA (PFE)",
        company: "Beneva",
        location: "Québec, Canada",
        start: "Mai 2022",
        end: "Août 2022",
        bullets: [
          "Segmentation des clients par clustering, restituée dans des tableaux de bord Power BI.",
          "Modèles de machine learning et de deep learning pour la valeur vie client et les courbes de survie (Python, scikit-learn, PyTorch, SQL, Azure).",
          "Contribution au déploiement des modèles pour l'inférence.",
        ],
      },
    ],
  },
  projects: {
    heading: "Projets choisis",
    intro: "Sept dépôts publics, d'une plateforme Java de 16 services à un lakehouse sur les transports londoniens. Les chiffres viennent d'exécutions réelles et le code est consultable.",
    more: "Autres pipelines",
    details: "Lire l'étude de cas",
    source: "Code sur GitHub",
    overview: "Vue d'ensemble",
    problem: "Problème",
    solution: "Solution",
    flow: "Le parcours des données",
    inRepo: "Ce que contient le dépôt",
    screenshots: "Écrans",
    decisions: "Choix techniques",
    status: "Pas encore terminé",
    technologies: "Technologies",
    crumb: "Projets",
    next: "Projet suivant",
    business: "13 services métier"
  },
  projectPages: {
    transitpulse: {
      oneLiner: "Un lakehouse sur les transports londoniens : données TfL et Open-Meteo via MinIO, Airflow, dlt et dbt, jusqu'à un tableau de bord Streamlit sur MotherDuck.",
      description: "TransitPulse collecte l'état des lignes du métro, les prédictions d'arrivée et la météo de Londres, puis en fait des tables testées et un petit tableau de bord. C'est mon projet pour le Data Engineering Zoomcamp de DataTalksClub, conçu comme une plateforme que je peux faire évoluer.",
      problem: "L'état des lignes, les prédictions d'arrivée et la météo se trouvent dans des API publiques distinctes, avec des formats et des rythmes différents. Aucune ne répond à une question simple : quelles lignes vont le plus mal en ce moment, et quel temps faisait-il ?",
      solution: "dlt charge l'état des lignes et la météo dans MotherDuck, et les fichiers bruts restent dans un lac MinIO. Quatre DAG Airflow lancent les chargements puis dbt, qui construit les modèles de staging et les marts et exécute les tests dans la même étape. Pour les arrivées, un programme interroge quatre stations très fréquentées, dont King's Cross et Oxford Circus, et publie chaque prédiction dans un topic Redpanda. Des jobs PyFlink lisent des tranches bornées de ce topic. Terraform crée une VM Azure sur laquelle MinIO, Airflow et le tableau de bord ont tourné de bout en bout.",
      features: [
        "Quatre DAG Airflow, avec reprises et un dbt build à la fin de chacun",
        "Huit modèles dbt et 19 tests de données, dont un contrôle de cohérence entre totaux par ligne et événements",
        "Un producteur Redpanda et des consommateurs qui valident leurs propres offsets et refusent d'écrire deux fois la même tranche",
        "Des jobs PyFlink SQL qui lisent le topic des arrivées par offset",
        "Interrogation en direct vérifiée le 11 novembre 2026 : 486 prédictions issues de trois relevés, chacune ajoutée une seule fois",
        "Terraform pour la VM Azure, le réseau et un groupe de sécurité limité au SSH depuis une seule adresse",
        "Un workflow GitHub Actions pour les tests unitaires, l'analyse dbt, la validation Compose et l'import des DAG",
        "Des décisions d'architecture écrites et une page d'état qui sépare le réalisé du prévu"
      ],
      decisions: [
        {
          title: "MinIO pour le lac, MotherDuck pour l'entrepôt",
          body: "Les deux parlent des interfaces standard, S3 et SQL, et ne coûtent rien à cette échelle. Le même code tourne sur un portable et sur la VM."
        },
        {
          title: "Une prédiction n'est pas un retard",
          body: "Le temps d'arrivée fourni par TfL est une prévision, pas un écart avec l'horaire. Les marts le nomment ainsi, et le tableau de bord ne prétend jamais mesurer un retard."
        },
        {
          title: "Le portable d'abord, le cloud ensuite",
          body: "Tout le parcours batch devait fonctionner en local avant le moindre terraform apply. La VM est arrêtée quand elle ne sert pas, pour maîtriser le coût."
        }
      ],
      status: "Le flux des arrivées est lu par lots bornés. La prochaine étape est un job Flink continu avec des fenêtres en temps événement. La table des arrivées du tableau de bord utilise encore un petit échantillon et non le flux en direct."
    },
    "streaming-kafka-pyflink": {
      oneLiner: "Traitement de flux en temps événement avec Redpanda, PyFlink et PostgreSQL : des totaux horaires justes même quand les courses arrivent en retard.",
      description: "Une pile de streaming compacte, construite pendant le Zoomcamp de DataTalksClub. Un producteur Python simule des courses de taxi, Redpanda les transporte, et deux jobs PyFlink écrivent dans PostgreSQL : l'un transmet les événements, l'autre les agrège.",
      problem: "Les événements n'arrivent pas dans l'ordre. Si l'on compte les courses au moment où elles atteignent le système, une course en retard tombe dans la mauvaise heure et les totaux sont faux.",
      solution: "Le job d'agrégation utilise l'heure de départ portée par chaque événement : Flink ajoute chaque course à l'heure à laquelle elle appartient, par zone de départ. Les totaux sont mis à jour en continu. La table de sortie a pour clé l'heure et la zone : un total modifié met à jour sa ligne au lieu d'en ajouter une. Le producteur envoie volontairement environ une course sur cinq en retard pour éprouver ce mécanisme. Lors d'un essai, une course arrivée avec deux heures de retard a bien été ajoutée à la bonne heure.",
      features: [
        "Producteur temps réel avec événements volontairement en retard",
        "Job de transmission de Redpanda vers PostgreSQL",
        "Job d'agrégation : courses et revenus par zone et par heure",
        "Checkpoints toutes les dix secondes et parallélisme de trois",
        "Image Flink 2.2 personnalisée avec Python et les connecteurs Kafka et JDBC",
        "Docker Compose pour Redpanda, PostgreSQL et les job et task managers Flink"
      ],
      decisions: [
        {
          title: "Temps événement plutôt que temps de traitement",
          body: "Le résultat dépend de l'heure de départ de la course : relire le topic redonne les mêmes totaux."
        },
        {
          title: "Clé primaire sur la table de sortie",
          body: "Le début de fenêtre et la zone de départ identifient une ligne, ce qui permet à Flink de faire un upsert dans PostgreSQL."
        }
      ]
    },
    chantiepro: {
      oneLiner:
        "16 services Spring Boot 3.3 en Java 21, 6 bibliothèques partagées, 31 migrations Flyway, Kafka, Angular 18.",
      description:
        "Projet personnel d'ingénierie qui modélise une entreprise de construction en treize services métier et trois services de plateforme. Chaque service possède son schéma PostgreSQL. Les changements que le reste du système doit observer circulent en événements Kafka. Un workspace Angular 18 sous Nx au-dessus ; Prometheus, Grafana, Loki et Zipkin en dessous.",
      problem:
        "Un chantier se comporte comme une petite entreprise : les matériaux arrivent et se consomment, le matériel circule, les équipes pointent, les notes de frais doivent être validées, et chaque événement doit se réconcilier avec un budget. Un monolithe couple chaque changement. L'objectif était de découper un vrai domaine en services déployables séparément, tout en livrant une interface cohérente.",
      solution:
        "Les requêtes entrent par une Spring Cloud Gateway qui valide le JWT une fois et transmet le principal authentifié. Les services se découvrent via Eureka et chargent leur configuration depuis un config server. Tout ce qu'un autre bounded context doit observer — un projet qui change de statut, une dépense approuvée — est publié sur Kafka plutôt que traité par un appel synchrone. Les données sont scopées par organisation via un organizationId dans le JWT, appliqué à la couche requête. Ce n'est pas un modèle d'isolation multi-tenant durci.",
      features: [
        "Treize services métier et trois services de plateforme (gateway, Eureka, config server) en Java 21 et Spring Boot 3.3",
        "Six bibliothèques partagées : DTO, sécurité, Kafka, audit, exceptions, filtres web",
        "PostgreSQL 16, un schéma par service, migrations Flyway",
        "Événements Kafka consommés par notification, audit et finance",
        "Cache Redis, stockage objet MinIO, OpenAPI springdoc",
        "Angular 18 dans un monorepo Nx, NgRx Signal Store",
        "Prometheus, Grafana, Loki et Zipkin",
        "CI : tests Maven sur JDK 21 dont tests d'intégration Testcontainers/Flyway, build Nx de production, validation Compose",
      ],
      decisions: [
        {
          title: "Un schéma par service, pas de base partagée",
          body: "Chaque service possède ses tables. Aucune jointure inter-services. La déployabilité reste réelle ; toute collaboration passe par une API ou un événement.",
        },
        {
          title: "Des événements pour les réactions, du REST pour les commandes",
          body: "Le REST synchrone reste dans le cas d'usage que l'appelant attend. L'audit et les notifications n'ont pas à être sur ce chemin : ils s'abonnent.",
        },
        {
          title: "Des bibliothèques partagées plutôt que du copier-coller",
          body: "Filtres JWT, enveloppes d'événements et formes d'erreur vivent dans des modules Maven. Un nouveau service hérite des conventions en déclarant une dépendance.",
        },
      ],
    },
    "nyc-taxi-ingestion-pipeline": {
      oneLiner:
        "Job conteneurisé, à mémoire bornée, qui stream les fichiers de taxis jaunes new-yorkais vers PostgreSQL.",
      description:
        "Job d'ingestion Dockerisé qui charge les CSV mensuels TLC des taxis jaunes dans PostgreSQL par paquets de taille fixe, pour que la mémoire de pic reste plate quelle que soit la taille du fichier. Construit en suivant le module Docker du Data Engineering Zoomcamp de DataTalksClub, puis isolé en job autonome.",
      problem:
        "Chaque fichier mensuel TLC contient des millions de lignes. Le charger d'un bloc dans un dataframe et l'écrire en une transaction satura la mémoire dès que les fichiers grandissent.",
      solution:
        "pandas produit des paquets de 100 000 lignes. Une carte de types explicite — dont Int64 nullable pour les colonnes entières pouvant contenir des nulls — garde le schéma identique d'un paquet à l'autre, ce qui évite qu'un insert échoue à mi-chemin. La première écriture crée la table à partir du schéma sans insérer de lignes ; les suivantes ajoutent. L'image se construit depuis un lockfile uv commité.",
      features: [
        "Streaming CSV par paquets depuis les fichiers publics TLC",
        "Types et horodatages explicites pour un schéma stable",
        "Stack Docker Compose : PostgreSQL 18 avec healthcheck, plus pgAdmin",
        "Identifiants lus dans l'environnement, pas en argument de ligne de commande",
        "Image reproductible via un lockfile uv versionné",
      ],
      decisions: [
        {
          title: "La taille de paquet est un budget mémoire",
          body: "100 000 lignes suffisent à occuper la base sans faire déborder un ordinateur portable.",
        },
        {
          title: "Remplacer une fois, puis ajouter",
          body: "Relancer le job reconstruit la table au lieu de dupliquer les lignes. C'est le bon défaut pour un pipeline de cette taille.",
        },
      ],
    },
    "data-analytics": {
      oneLiner:
        "Modélisation dimensionnelle avec dbt et DuckDB : 109 047 518 courses yellow en source, 8 298 395 faits échantillonnés et 34 tests exécutés en CI.",
      description:
        "Entrepôt d'analytics engineering pour les taxis yellow et green. ingest_data.py pose les fichiers mensuels en Parquet dans DuckDB (schéma prod). dbt enchaîne staging, intermediate et marts — dimensions zones et vendors, fct_trips incrémental, revenu mensuel par zone. Seeds, macros, dbt_utils et docs générées. Module 04 du Zoomcamp, exécuté en local plutôt que sur BigQuery.",
      problem:
        "La TLC publie des dizaines de millions de lignes, avec des colonnes yellow/green incompatibles. Il faut des modèles typés, documentés, joignables — pas un tas de CSV.",
      solution:
        "Chargement Parquet dans DuckDB, puis construction staging → intermediate → marts avec dbt. La couche intermédiaire calcule désormais trip_id à partir du grain stable complet : une ancienne clé trop courte supprimait 202 906 courses valides. Le modèle corrigé conserve les 8 298 395 lignes de janvier et une fixture CI protège cette régression.",
      features: [
        "ingest_data.py : CSV.gz → Parquet → schéma DuckDB prod",
        "Staging yellow et green avec nommage commun",
        "Schéma en étoile : dim_zones, dim_vendors, fct_trips incrémental, fct_monthly_zone_revenue",
        "Seeds zones et types de paiement ; macros safe_cast et durée de course",
        "Packages dbt_utils et codegen ; docs dbt générées et servies en local",
      ],
      decisions: [
        {
          title: "DuckDB plutôt que BigQuery en local",
          body: "Le module Zoomcamp vise BigQuery. Ici les mêmes idées de modélisation tiennent dans un fichier DuckDB, sans facture cloud.",
        },
        {
          title: "Faits incrémentaux",
          body: "fct_trips fusionne sur trip_id pour ajouter des mois sans reconstruire 8 millions de lignes.",
        },
      ],
    },
    "dataplatforme-bruin": {
      oneLiner:
        "ELT sur DuckDB et MotherDuck : ingestion PyArrow par lots, déduplication, contrôles qualité, 6 405 008 lignes cloud et tests SQL en CI.",
      description:
        "Pipeline ELT NYC taxi sur Bruin. Les assets Python récupèrent le parquet TLC, cèdent des lots PyArrow de 150 000 lignes, et atterrissent dans DuckDB ou MotherDuck. Les assets SQL filtrent, joignent le lookup paiement, dédupliquent, puis agrègent trips_report. Même code, deux environnements. Module 05 du Zoomcamp.",
      problem:
        "Un unique payload Arrow dépasse la limite IPC ~256 Mo de Bruin sur les gros mois (janvier 2020 yellow : 6,4 M de lignes). Retrélécharger le parquet à chaque run est du gaspillage. Les tarifs invalides et les clés composites dupliquées ne doivent pas arriver au rapport.",
      solution:
        "trips.py est un générateur : cache parquet local, colonnes réduites, lots, append à l'ingestion. Le staging est incrémental (time_interval), écarte les lignes invalides, ROW_NUMBER() sur une clé composite. Production : base MotherDuck nyc_taxi. Requête du 8 sept. 2026 : 6 405 008 lignes ingérées, 6 370 784 en staging, 312 agrégats. bruin validate en local : 4 assets, aucun problème.",
      features: [
        "Quatre assets : ingestion.trips, ingestion.payment_lookup, staging.trips, reports.trips_report",
        "Lots PyArrow de 150 000 lignes sous la limite IPC Bruin",
        "Contrôles de colonnes et d'unicité en staging",
        "DuckDB local et MotherDuck avec le même SQL d'assets",
      ],
      decisions: [
        {
          title: "Append brut, dédup en staging",
          body: "La zone d'atterrissage reste simple. Dédup et qualité là où on peut les tester.",
        },
        {
          title: "Un pipeline, deux backends",
          body: "La connexion duckdb-default pointe un fichier local en default et MotherDuck en production.",
        },
      ],
    },
    "workflow-orchestration": {
      oneLiner:
        "ETL Kestra planifié : CSV TLC mensuels vers PostgreSQL, COPY en staging puis MERGE.",
      description:
        "Flux Kestra (postgres_taxi_scheduled, namespace zoomcamp) : téléchargement du mois TLC choisi, PostgreSQL COPY vers une table de staging, clé MD5 déterministe, puis MERGE vers yellow_tripdata ou green_tripdata. Docker Compose lance Kestra, son stockage de métadonnées, PostgreSQL et pgAdmin. Module orchestration du Zoomcamp.",
      problem:
        "Les fichiers mensuels doivent arriver dans PostgreSQL sans dupliquer un mois relancé, et les schémas yellow / green diffèrent.",
      solution:
        "Les entrées choisissent le type de taxi et la période YYYY-MM, ce qui rend les exécutions manuelles et planifiées déterministes. Les branches créent les tables typées, utilisent COPY vers staging, puis MERGE sur unique_row_id. Une exécution yellow de janvier 2021 a été revérifiée avec succès sur Kestra 1.1.20 et a chargé 7 774 773 lignes dans PostgreSQL.",
      features: [
        "Serveur Kestra standalone, métadonnées Postgres",
        "COPY staging + MERGE sans doublons",
        "DDL yellow et green séparés",
        "Déclencheurs cron mensuels et label backfill",
        "pgAdmin sur le port 8085, base ny_taxi",
        "Exécution janvier 2021 vérifiée : SUCCESS, 7 774 773 lignes yellow",
      ],
    },
  },
  skills: {
    heading: "Mes compétences, et où je les ai utilisées",
    intro: "Chaque groupe indique le poste ou le projet correspondant.",
    usedIn: "Mis en pratique :",
    ragNote: "Assistant RAG agentique, projet LLM Zoomcamp. Le code n'est pas encore public.",
    names: {
      genai: "IA générative et LLM",
      ml: "Machine learning",
      backend: "Backend",
      frontend: "Frontend et low-code",
      messaging: "Messagerie et bases de données",
      pipelines: "Pipelines de données",
      warehouse: "Lac, entrepôt et tableaux de bord",
      delivery: "Livraison, tests et sécurité",
      coursework: "Pratiqué pendant le Zoomcamp"
    }
  },
  education: {
    heading: "Formation",
    certsHeading: "Certifications",
    verify: "Vérifier le badge",
    items: [
      {
        title: "Programme d'échange en informatique — Intelligence artificielle",
        school: "Université Laval",
        location: "Québec, Canada",
        start: "Août 2021",
        end: "Mai 2022",
      },
      {
        title: "Diplôme d'ingénieur — Data & Software Engineering",
        school: "INSEA",
        location: "Rabat, Maroc",
        start: "Sept. 2019",
        end: "Mai 2022",
      },
    ],
    certs: [
      {
        title: "Astronomer Certified for AI Orchestration Fundamentals",
        issuer: "Astronomer",
        date: "Sept. 2026",
        url: "https://www.credly.com/badges/b314e215-a53f-4d43-bb90-f3d4d1f730bd",
      },
      {
        title: "Rapid Developer Certificate",
        issuer: "Mendix",
        date: "Janv. 2024",
        credential: "69110",
      },
    ],
  },
  recommendation: {
    heading: "Recommandation",
    quote:
      "What stood out most about Zakaria was his calm confidence and his deep understanding of software development processes. Whether we were troubleshooting critical issues or brainstorming new features, he always brought thoughtful insights and dependable solutions. Beyond his technical talents, he has a remarkable ability to communicate ideas effectively and work seamlessly with both technical and non-technical stakeholders.",
    attribution: "Moncef Tokka",
    context: "Collègue à l'Agence de Développement du Digital (ADD)",
  },
  contact: {
    heading: "Parlons de votre équipe",
    intro: "Je suis ouvert aux postes d'ingénieur logiciel et de data engineer en Europe francophone, surtout dans les équipes où Java, Kafka et Python se rencontrent.",
    email: "E-mail",
    copy: "Copier l'adresse e-mail",
    copied: "Copié",
    phone: "Téléphone"
  },
  footer: {
    nameLine: "Rabat, Maroc",
  },
  notFound: {
    title: "Page introuvable — Zakariae Jaafari",
    heading: "Cette page n'existe pas.",
    body: "L'adresse a peut-être changé, ou la page n'a jamais été publiée.",
    home: "Retour à l'accueil",
  },
};
