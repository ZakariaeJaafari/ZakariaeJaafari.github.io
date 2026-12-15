import type { ImageMetadata } from "astro";
import tpDashboard from "../assets/projects/transitpulse/dashboard.png";
import cpLogin from "../assets/projects/chantiepro/login.png";
import cpRegister from "../assets/projects/chantiepro/register.png";
import dbtFact from "../assets/projects/data-analytics/dbt-fct-trips.png";
import dbtSchema from "../assets/projects/data-analytics/duckdb-prod-schema.png";
import dbtDocs from "../assets/projects/data-analytics/dbt-docs-overview.png";
import kestraRun from "../assets/projects/workflow-orchestration/kestra-success-execution.png";
import kestraTopology from "../assets/projects/workflow-orchestration/kestra-success-topology.png";

export type ProjectColor =
  | "blue"
  | "red"
  | "yellow"
  | "teal"
  | "purple"
  | "magenta"
  | "slate";

export interface Project {
  slug: string;
  name: string;
  /** Band colour on the homepage and case study, and line colour on the map. */
  color: ProjectColor;
  /** How prominently the homepage shows it. */
  tier: "feature" | "half" | "list";
  stack: string[];
  github: string;
  screenshots?: { src: ImageMetadata; alt: string }[];
}

const gh = "https://github.com/ZakariaeJaafari";

/** Display order. All copy lives in src/i18n. */
export const projects: Project[] = [
  {
    slug: "transitpulse",
    name: "TransitPulse London",
    color: "red",
    tier: "feature",
    stack: [
      "Airflow",
      "dlt",
      "dbt",
      "MinIO",
      "MotherDuck",
      "Redpanda",
      "PyFlink",
      "Streamlit",
      "Terraform",
      "Azure",
      "Docker Compose",
    ],
    // The default branch holds only the spec; the code is on FirstUpload.
    github: `${gh}/transitpulse-london-ops-dashboard/tree/FirstUpload`,
    screenshots: [
      {
        src: tpDashboard,
        alt: "TransitPulse dashboard: a bar chart of service disruption by Tube line on 30 October 2026, with Bakerloo part suspended, next to a line chart of hourly rainfall in London",
      },
    ],
  },
  {
    slug: "chantiepro",
    name: "ChantiePro",
    color: "blue",
    tier: "feature",
    stack: [
      "Java 21",
      "Spring Boot 3.3",
      "Spring Cloud",
      "Kafka",
      "PostgreSQL",
      "Redis",
      "MinIO",
      "Angular 18",
      "Nx",
      "Testcontainers",
      "Docker",
    ],
    github: `${gh}/chantiepro`,
    screenshots: [
      { src: cpLogin, alt: "ChantiePro sign-in screen on a phone" },
      { src: cpRegister, alt: "ChantiePro registration form on a phone" },
    ],
  },
  {
    slug: "data-analytics",
    name: "NYC Taxi dbt Analytics",
    color: "teal",
    tier: "half",
    stack: ["dbt", "DuckDB", "SQL", "Python", "Parquet", "Docker Compose"],
    github: `${gh}/data-analytics`,
    screenshots: [
      {
        src: dbtFact,
        alt: "dbt docs page for the incremental fct_trips model",
      },
      {
        src: dbtDocs,
        alt: "dbt docs overview of the taxi_rides_ny project",
      },
      {
        src: dbtSchema,
        alt: "DuckDB explorer showing the yellow_tripdata and green_tripdata tables",
      },
    ],
  },
  {
    slug: "dataplatforme-bruin",
    name: "NYC Taxi ELT with Bruin",
    color: "purple",
    tier: "half",
    stack: ["Bruin", "DuckDB", "MotherDuck", "Python", "PyArrow", "SQL"],
    github: `${gh}/DataPlatforme-Bruin`,
  },
  {
    slug: "streaming-kafka-pyflink",
    name: "Taxi Streaming with PyFlink",
    color: "yellow",
    tier: "list",
    stack: ["PyFlink", "Redpanda", "PostgreSQL", "Python", "Docker Compose"],
    github: `${gh}/Streaming-Kafka-PyFlink`,
  },
  {
    slug: "workflow-orchestration",
    name: "NYC Taxi Orchestration with Kestra",
    color: "magenta",
    tier: "list",
    stack: ["Kestra", "PostgreSQL", "Docker Compose", "SQL"],
    github: `${gh}/Workflow-Orchestration`,
    screenshots: [
      {
        src: kestraRun,
        alt: "Kestra execution overview showing the January 2021 load completed successfully",
      },
      {
        src: kestraTopology,
        alt: "Kestra topology view of the PostgreSQL staging and merge tasks",
      },
    ],
  },
  {
    slug: "nyc-taxi-ingestion-pipeline",
    name: "NYC Taxi Ingestion Pipeline",
    color: "slate",
    tier: "list",
    stack: ["Python 3.13", "pandas", "SQLAlchemy", "PostgreSQL", "Docker Compose", "uv"],
    github: `${gh}/nyc-taxi-ingestion-pipeline`,
  },
];

/** ChantiePro's thirteen business services and their ports. */
export const chantieServices = [
  ["auth", 8081],
  ["user", 8082],
  ["referentiel", 8083],
  ["project", 8084],
  ["material", 8085],
  ["equipment", 8086],
  ["hr", 8087],
  ["expense", 8088],
  ["finance", 8089],
  ["notification", 8090],
  ["document", 8091],
  ["file", 8092],
  ["audit", 8093],
] as const;
