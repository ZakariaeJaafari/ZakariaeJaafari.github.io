import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Zakariae Jaafari — Software Engineer · Data Engineering",
    description:
      "Software engineer in Rabat with 4+ years of production delivery. Java, .NET and Angular applications, data pipelines with Airflow, dbt and Kafka, and AI integration with RAG and LLM agents.",
  },
  nav: {
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    education: "Education",
    contact: "Contact",
    cv: "Download CV",
    menu: "Menu",
    skip: "Skip to content",
    primary: "Primary",
    mobile: "Mobile",
    languages: "Language",
    theme: "Switch light or dark theme"
  },
  hero: {
    role: "Software engineer for Java backends, data platforms and AI",
    summary: "For more than four years I have delivered production software for public-sector and institutional clients, with Java / Spring Boot, .NET, Angular and Mendix. I also build tested data pipelines and AI applications: retrieval-augmented generation, LLM agents and the APIs around them.",
    contact: "Contact me",
    photoAlt: "Portrait of Zakariae Jaafari in a white shirt.",
    facts: [
      {
        label: "Open to",
        value: "Software Engineer and Data Engineer roles in French-speaking Europe"
      },
      {
        label: "Based in",
        value: "Rabat, Morocco"
      },
      {
        label: "Languages",
        value: "French and English fluent, Arabic native"
      },
      {
        label: "Trained at",
        value: "INSEA and Université Laval"
      }
    ]
  },
  map: {
    heading: "My projects, mapped",
    caption: "Each line is a public project. Each stop is a technology it uses. Pick a line to open the project.",
    label: "Transit-style map of five projects and the technologies they share. Kafka, Flink, MinIO, PostgreSQL, Parquet, DuckDB, dbt and MotherDuck each serve more than one project."
  },
  experience: {
    heading: "Experience",
    environment: "Environment",
    roles: [
      {
        id: "add",
        short: "ADD",
        title: "Full-Stack Engineer and Mendix Consultant (Freelance)",
        company: "Agence de Développement du Digital (ADD)",
        location: "Rabat, Morocco",
        start: "Sept 2024",
        end: "Present",
        bullets: [
          "Build public digital services end to end: Java 21 / Spring Boot and .NET 8 APIs, Angular / React interfaces, and Mendix applications delivered to production in Scrum.",
          "Designed the architecture of the GED document platform (.NET 8, Angular, SQL Server, MinIO, Keycloak): per-document permissions, approval workflows, archiving and search.",
          "Developed Mendix applications with custom JavaScript widgets, business workflows, and REST and OData integrations.",
          "Integrated cross-service flows with Kafka events and Redis caching, secured with Keycloak, tested with JUnit and Mockito, and delivered on Docker / Kubernetes through GitLab CI/CD.",
          "Lead the reverse engineering of Mendix applications to Spring Boot and Next.js; mentor junior developers.",
        ],
      },
      {
        id: "inetum",
        short: "Inetum",
        title: "Software Development Engineer",
        company: "Inetum Morocco",
        location: "Rabat, Morocco",
        start: "Aug 2022",
        end: "Aug 2024",
        bullets: [
          "Spring Boot microservices, REST / SOAP APIs and Angular interfaces for public and institutional clients.",
          "Projects: SDDA for the Ministry of Digital Transition, MASIRH for civil-service HR, and Inquad, which connected information systems after the 2023 earthquake in Morocco.",
          "Led the database migration from Oracle to SQL Server and optimised performance.",
          "Unit and integration tests on critical paths; Docker containers delivered through Jenkins and GitLab CI with Sonar.",
        ],
      },
      {
        id: "beneva",
        short: "Beneva",
        title: "Data Science and AI Intern (Final-Year Internship)",
        company: "Beneva",
        location: "Québec, Canada",
        start: "May 2022",
        end: "Aug 2022",
        bullets: [
          "Customer segmentation with clustering, presented in Power BI dashboards.",
          "Machine learning and deep learning models for customer lifetime value and survival curves (Python, scikit-learn, PyTorch, SQL, Azure).",
          "Contributed to deploying the models for inference.",
        ],
      },
    ],
  },
  projects: {
    heading: "Selected projects",
    intro: "Seven public repositories, from a 16-service Java platform to a London transport lakehouse. The figures come from real runs, and the code is there to read.",
    more: "More pipelines",
    details: "Read the case study",
    source: "Code on GitHub",
    overview: "Overview",
    problem: "Problem",
    solution: "Solution",
    flow: "How it flows",
    inRepo: "What is in the repository",
    screenshots: "Screens",
    decisions: "Technical decisions",
    status: "Not finished yet",
    technologies: "Technologies",
    crumb: "Projects",
    next: "Next project",
    business: "13 business services"
  },
  projectPages: {
    transitpulse: {
      oneLiner: "A London transport lakehouse: TfL and Open-Meteo data through MinIO, Airflow, dlt and dbt to a Streamlit dashboard on MotherDuck.",
      description: "TransitPulse collects Tube line status, arrival predictions and weather for London, and turns them into tested tables and a small dashboard. It is my course project for the DataTalksClub Data Engineering Zoomcamp, designed as a platform I can keep extending.",
      problem: "Line status, arrival predictions and weather sit in separate public APIs with different formats and update rates. There is no ready answer to a simple question: which Tube lines look worst right now, and what was the weather doing?",
      solution: "dlt loads line status and weather into MotherDuck, with raw files kept in a MinIO lake. Four Airflow DAGs run the loads and then dbt, which builds staging models and marts and runs the data tests in the same step. For arrivals, a poller reads four busy stations, including King's Cross and Oxford Circus, and publishes each prediction to a Redpanda topic. PyFlink jobs read bounded slices of that topic. Terraform provisions an Azure VM where MinIO, Airflow and the dashboard ran end to end.",
      features: [
        "Four Airflow DAGs, with retries and a dbt build at the end of each",
        "Eight dbt models and 19 data tests, including a check that line totals match the event table",
        "A Redpanda producer and consumers that commit their own offsets and refuse to write the same slice twice",
        "PyFlink SQL jobs that read the arrivals topic by offset",
        "Live polling checked on 11 November 2026: 486 predictions from three polls, each appended exactly once",
        "Terraform for the Azure VM, network and a security group limited to SSH from one address",
        "GitHub Actions workflow for unit tests, dbt parsing, Compose validation and DAG imports",
        "Written architecture decisions and a status page that separates built from planned"
      ],
      decisions: [
        {
          title: "MinIO for the lake, MotherDuck for the warehouse",
          body: "Both speak standard interfaces, S3 and SQL, and both cost nothing at this size. The same code runs on a laptop and on the VM."
        },
        {
          title: "Predictions are not delays",
          body: "TfL's time-to-station is a forecast, not a comparison with the timetable. The marts name it that way, so the dashboard never claims to measure delay."
        },
        {
          title: "Laptop first, cloud second",
          body: "The full batch path had to work locally before any Terraform apply. The VM is shut down when idle to control cost."
        }
      ],
      status: "The arrivals stream is read in bounded batches. A continuous Flink job with event-time windows is the next step, and the arrivals table on the dashboard still uses a small sample rather than the live feed."
    },
    "streaming-kafka-pyflink": {
      oneLiner: "Event-time stream processing with Redpanda, PyFlink and PostgreSQL: hourly totals that stay correct when rides arrive late.",
      description: "A compact streaming stack built during the DataTalksClub Zoomcamp. A Python producer simulates taxi rides, Redpanda carries them, and two PyFlink jobs write to PostgreSQL: one passes events through, the other aggregates them.",
      problem: "Events do not arrive in order. If trips are counted by the moment they reach the system, a late ride lands in the wrong hour and the totals are wrong.",
      solution: "The aggregation job uses the pickup time carried by each event, so Flink adds every ride to the hour it belongs to, per pickup zone. Totals are updated continuously. The sink table is keyed on hour and zone, so a changed total updates its row instead of adding one. The producer deliberately sends about one ride in five late to exercise this. In a test run, a ride that arrived two hours late was still added to the right hour.",
      features: [
        "Realtime producer with deliberately late events",
        "Pass-through job from Redpanda to PostgreSQL",
        "Aggregation job: trips and revenue per zone and hour",
        "Checkpoints every ten seconds and a parallelism of three",
        "Custom Flink 2.2 image with Python and the Kafka and JDBC connectors",
        "Docker Compose for Redpanda, PostgreSQL, and the Flink job and task managers"
      ],
      decisions: [
        {
          title: "Event time over processing time",
          body: "Results depend on when the ride started, so replaying the topic gives the same totals."
        },
        {
          title: "Primary key on the sink",
          body: "Window start plus pickup zone identifies a row, which lets Flink upsert into PostgreSQL."
        }
      ]
    },
    chantiepro: {
      oneLiner:
        "16 Spring Boot 3.3 services on Java 21, 6 shared libraries, 31 Flyway migrations, Kafka, Angular 18.",
      description:
        "A personal engineering project that models a construction firm as thirteen business services plus three platform services. Each service owns a private PostgreSQL schema. Changes that other parts of the system must react to travel as Kafka domain events. An Angular 18 workspace in Nx sits on top; Prometheus, Grafana, Loki and Zipkin sit underneath.",
      problem:
        "A construction site behaves like a small business: materials arrive and are consumed, equipment moves between sites, crews clock in, expenses need approval, and every event has to reconcile against a project budget. Putting that in one monolith couples every change. The goal was to decompose a real domain into independently deployable services and still ship a coherent UI.",
      solution:
        "Requests enter a Spring Cloud Gateway that validates the JWT once and forwards the authenticated principal. Services discover each other through Eureka and load configuration from a config server. Anything another bounded context must observe — a project changing status, an expense being approved — is published to Kafka instead of being handled with a synchronous call. Data is organisation-scoped via an organizationId in the JWT, applied at the query layer. That is not a hardened multi-tenant isolation model.",
      features: [
        "Thirteen business services and three platform services (gateway, Eureka, config server) on Java 21 and Spring Boot 3.3",
        "Six shared libraries for DTOs, security, Kafka, audit, exceptions and web filters",
        "Schema-per-service PostgreSQL 16 with Flyway migrations",
        "Kafka domain events consumed by notification, audit and finance",
        "Redis cache, MinIO object storage, springdoc OpenAPI",
        "Angular 18 in an Nx monorepo with NgRx Signal Store",
        "Prometheus, Grafana, Loki and Zipkin",
        "CI: Maven tests on JDK 21 including Testcontainers/Flyway integration tests, Nx production build, Compose validation",
      ],
      decisions: [
        {
          title: "Schema per service, not a shared database",
          body: "Each service owns its tables. There are no cross-service joins. That keeps deployability real; it also forces every collaboration between services to be an explicit API or an event.",
        },
        {
          title: "Events for reactions, REST for commands",
          body: "Synchronous REST stays inside a use case the caller is waiting on. Audit and notification never need to be on that path, so they subscribe.",
        },
        {
          title: "Shared libraries instead of copy-paste",
          body: "JWT filters, event envelopes and error shapes live in Maven modules. A new service inherits the platform’s conventions by declaring a dependency.",
        },
      ],
    },
    "nyc-taxi-ingestion-pipeline": {
      oneLiner:
        "Containerised, memory-bounded job that streams NYC yellow-taxi trip files into PostgreSQL.",
      description:
        "A Dockerised ingestion job that loads monthly NYC TLC yellow-taxi CSVs into PostgreSQL in fixed-size chunks, so peak memory stays flat regardless of file size. Built while working through the DataTalksClub Data Engineering Zoomcamp Docker module, then tidied into a standalone job.",
      problem:
        "Each monthly TLC file contains millions of rows. Reading one into a single dataframe and writing it in one transaction loads the whole month into memory and fails as the files grow.",
      solution:
        "pandas yields 100,000-row chunks. An explicit dtype map — including nullable Int64 for integer columns that may contain nulls — keeps every chunk’s schema identical, which is what stops a mid-job insert from failing when inference would have changed a type. The first write creates the table from the schema without inserting rows; later chunks append. The image builds from a committed uv lockfile.",
      features: [
        "Chunked CSV streaming over HTTP from the public TLC release files",
        "Explicit dtypes and parsed timestamps so chunk schemas stay stable",
        "Docker Compose stack: PostgreSQL 18 with a healthcheck, plus pgAdmin",
        "Credentials from environment variables, not argv (visible in the process table)",
        "Reproducible image via a committed uv lockfile",
      ],
      decisions: [
        {
          title: "Chunk size is a memory budget, not a tuning hobby",
          body: "100,000 rows is large enough to keep the database busy and small enough that the process stays predictable on a laptop.",
        },
        {
          title: "Replace once, then append",
          body: "Re-running the job rebuilds the table instead of duplicating rows. That is the right default for a workshop-sized pipeline.",
        },
      ],
    },
    "data-analytics": {
      oneLiner:
        "Dimensional models with dbt and DuckDB: 109,047,518 yellow trips at source, 8,298,395 sampled facts, and 34 tests executed in CI.",
      description:
        "An analytics-engineering warehouse for NYC yellow and green taxi trips. ingest_data.py lands monthly files as Parquet in DuckDB (prod schema). dbt then builds staging, intermediate, and marts — dimensions for zones and vendors, an incremental fct_trips, and monthly zone revenue. Seeds, macros, dbt_utils, and generated docs are in the repo. Coursework from DataTalksClub Zoomcamp module 04, run locally instead of BigQuery.",
      problem:
        "TLC publishes tens of millions of trip rows with inconsistent yellow/green column names. Analysts need typed, documented models and a grain they can join — not a pile of CSVs.",
      solution:
        "Load Parquet into DuckDB, then build staging → intermediate → marts with dbt. The intermediate layer now derives trip_id from the complete stable trip grain; a weaker shortcut was found to collapse 202,906 valid rows. The corrected model retains all 8,298,395 January records, and a deterministic CI fixture prevents regression.",
      features: [
        "ingest_data.py: CSV.gz → Parquet → DuckDB prod schema",
        "Staging for yellow and green with shared naming",
        "Star schema: dim_zones, dim_vendors, incremental fct_trips, fct_monthly_zone_revenue",
        "Seeds for taxi zones and payment types; macros including safe_cast and trip duration",
        "dbt packages: dbt_utils, codegen; dbt docs generated and served locally",
      ],
      decisions: [
        {
          title: "DuckDB instead of BigQuery for the local warehouse",
          body: "The Zoomcamp module targets BigQuery. This repo keeps the same modeling ideas on a laptop-sized DuckDB file so the work is reproducible without a cloud bill.",
        },
        {
          title: "Incremental facts",
          body: "fct_trips merges on trip_id so later months can append without rebuilding 8M+ rows from scratch.",
        },
      ],
    },
    "dataplatforme-bruin": {
      oneLiner:
        "ELT on DuckDB and MotherDuck: batched PyArrow ingestion, deduplication, quality checks, 6,405,008 cloud rows, and SQL tests in CI.",
      description:
        "An end-to-end NYC taxi ELT pipeline on Bruin. Python assets fetch TLC parquet, yield 150k-row PyArrow batches, and land in DuckDB or MotherDuck. SQL assets filter, join a payment lookup, and deduplicate in staging, then aggregate a trips_report. Same pipeline code, two environments. Zoomcamp module 05 (data platforms).",
      problem:
        "A single Arrow IPC payload hits Bruin’s ~256 MB limit on large months (January 2020 yellow is 6.4M rows). Re-downloading parquet on every run wastes time. Invalid fares and duplicate composite keys should not reach the report.",
      solution:
        "trips.py is a generator: cache parquet locally, prune columns, yield batches, append at ingestion. Staging uses a time_interval incremental strategy, drops invalid rows, and ROW_NUMBER() on a composite key. Production is MotherDuck database nyc_taxi. Re-queried 8 Sep 2026: 6,405,008 ingested rows, 6,370,784 staged, 312 report rows. bruin validate on the local environment reported four assets, no issues.",
      features: [
        "Four assets: ingestion.trips, ingestion.payment_lookup, staging.trips, reports.trips_report",
        "Chunked PyArrow batches (150k rows) under Bruin’s Arrow IPC limit",
        "Column checks and uniqueness on staging",
        "Local DuckDB and MotherDuck production with the same asset SQL",
      ],
      decisions: [
        {
          title: "Append raw, dedupe in staging",
          body: "The landing zone stays simple. Dedup and quality live where they can be tested.",
        },
        {
          title: "One pipeline, two backends",
          body: "Connection name duckdb-default points at a local file in default and at MotherDuck in production.",
        },
      ],
    },
    "workflow-orchestration": {
      oneLiner:
        "Kestra scheduled ETL: monthly NYC TLC CSVs into PostgreSQL with staging COPY and MERGE.",
      description:
        "A Kestra flow (postgres_taxi_scheduled, namespace zoomcamp) that downloads a selected TLC month, COPYs it into a staging table, derives a deterministic MD5 row key, and MERGEs into yellow_tripdata or green_tripdata. Docker Compose runs Kestra, its metadata store, PostgreSQL and pgAdmin. Zoomcamp orchestration module.",
      problem:
        "Monthly taxi files must land in PostgreSQL without duplicating rows when a month is re-run, and yellow vs green schemas differ.",
      solution:
        "Inputs select taxi type and YYYY-MM period, making manual and scheduled runs deterministic. Branching tasks create typed tables, COPY into staging, then MERGE on unique_row_id. A January 2021 yellow run was re-verified successfully in Kestra 1.1.20 and loaded 7,774,773 rows into PostgreSQL.",
      features: [
        "Kestra standalone server with Postgres metadata store",
        "Staging COPY + MERGE skip-duplicates load",
        "Separate yellow and green DDL",
        "Monthly cron triggers and backfill label",
        "pgAdmin on port 8085 against ny_taxi",
        "Verified January 2021 execution: SUCCESS, 7,774,773 yellow-trip rows",
      ],
    },
  },
  skills: {
    heading: "Skills, and where I used them",
    intro: "Each group names the job or project behind it.",
    usedIn: "Used in",
    ragNote: "Agentic RAG assistant, LLM Zoomcamp project. The code is not public yet.",
    names: {
      genai: "Generative AI and LLMs",
      ml: "Machine learning",
      backend: "Backend",
      frontend: "Frontend and low-code",
      messaging: "Messaging and databases",
      pipelines: "Data pipelines",
      warehouse: "Lake, warehouse and dashboards",
      delivery: "Delivery, testing and security",
      coursework: "Practised in Zoomcamp coursework"
    }
  },
  education: {
    heading: "Education",
    certsHeading: "Certifications",
    verify: "Verify the badge",
    items: [
      {
        title: "Graduate exchange programme — Artificial Intelligence",
        school: "Université Laval",
        location: "Québec, Canada",
        start: "Aug 2021",
        end: "May 2022",
      },
      {
        title: "Engineering Degree in Data and Software Engineering",
        school: "INSEA",
        location: "Rabat, Morocco",
        start: "Sept 2019",
        end: "May 2022",
      },
    ],
    certs: [
      {
        title: "Astronomer Certified for AI Orchestration Fundamentals",
        issuer: "Astronomer",
        date: "Sept 2026",
        url: "https://www.credly.com/badges/b314e215-a53f-4d43-bb90-f3d4d1f730bd",
      },
      {
        title: "Rapid Developer Certificate",
        issuer: "Mendix",
        date: "Jan 2024",
        credential: "69110",
      },
    ],
  },
  recommendation: {
    heading: "Recommendation",
    quote:
      "What stood out most about Zakaria was his calm confidence and his deep understanding of software development processes. Whether we were troubleshooting critical issues or brainstorming new features, he always brought thoughtful insights and dependable solutions. Beyond his technical talents, he has a remarkable ability to communicate ideas effectively and work seamlessly with both technical and non-technical stakeholders.",
    attribution: "Moncef Tokka",
    context: "Colleague at Agence de Développement du Digital (ADD)",
  },
  contact: {
    heading: "Let's talk about your team",
    intro: "I am open to Software Engineer and Data Engineer roles in French-speaking Europe, especially teams where Java, Kafka and Python meet.",
    email: "Email",
    copy: "Copy email address",
    copied: "Copied",
    phone: "Phone"
  },
  footer: {
    nameLine: "Rabat, Morocco",
  },
  notFound: {
    title: "Page not found — Zakariae Jaafari",
    heading: "This page is not here.",
    body: "The address may have changed, or it was never published.",
    home: "Back to the homepage",
  },
};
