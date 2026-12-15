/** Each group names the jobs and repositories where the tools were used. */
export interface SkillGroup {
  id:
    | "backend"
    | "frontend"
    | "messaging"
    | "pipelines"
    | "warehouse"
    | "delivery"
    | "coursework";
  items: string[];
  /** Role ids from i18n experience. */
  roles: string[];
  /** Project slugs. */
  projects: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    items: ["Java 21", "Spring Boot", "Spring Cloud", "Spring Security", "Spring Data JPA", "Hibernate", "REST APIs", "Microservices"],
    roles: ["add", "inetum"],
    projects: ["chantiepro"],
  },
  {
    id: "frontend",
    items: ["Angular", "React", "TypeScript", "JavaScript"],
    roles: ["add", "inetum"],
    projects: ["chantiepro"],
  },
  {
    id: "messaging",
    items: ["Kafka", "Redpanda", "PostgreSQL", "SQL", "Oracle DB", "Redis", "Flyway"],
    roles: ["inetum"],
    projects: ["chantiepro", "streaming-kafka-pyflink"],
  },
  {
    id: "pipelines",
    items: ["Python", "Airflow", "Kestra", "Flink", "dlt", "Bruin", "pandas", "PyArrow"],
    roles: [],
    projects: ["transitpulse", "dataplatforme-bruin", "workflow-orchestration"],
  },
  {
    id: "warehouse",
    items: ["dbt", "DuckDB", "MotherDuck", "MinIO", "Parquet", "Streamlit"],
    roles: [],
    projects: ["transitpulse", "data-analytics"],
  },
  {
    id: "delivery",
    items: ["Docker", "Kubernetes", "Terraform", "Azure", "GitHub Actions", "GitLab CI", "Jenkins", "JUnit", "Mockito", "Testcontainers", "Keycloak", "Maven", "Git", "Mendix"],
    roles: ["add", "inetum"],
    projects: ["chantiepro", "transitpulse"],
  },
  {
    id: "coursework",
    items: ["Spark", "Kafka Streams", "KSQL", "Avro", "BigQuery", "GCP", "GCS"],
    roles: [],
    projects: [],
  },
];
