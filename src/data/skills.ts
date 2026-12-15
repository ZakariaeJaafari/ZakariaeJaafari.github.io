/** Each group names the jobs and repositories where the tools were used. */
export interface SkillGroup {
  id:
    | "genai"
    | "ml"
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
  /** Shows the note about the RAG project, whose code is not public. */
  ragNote?: boolean;
}

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    items: ["Java 21", "Spring Boot", "Spring Cloud", "Spring Security", ".NET 8 / C#", "REST, SOAP and OData APIs", "Microservices"],
    roles: ["add", "inetum"],
    projects: ["chantiepro"],
  },
  {
    id: "frontend",
    items: ["Angular", "React", "Next.js", "TypeScript", "JavaScript", "Mendix"],
    roles: ["add", "inetum"],
    projects: ["chantiepro"],
  },
  {
    id: "messaging",
    items: ["Kafka", "Redpanda", "PostgreSQL", "SQL Server", "Oracle", "Redis", "Flyway"],
    roles: ["add", "inetum"],
    projects: ["chantiepro", "streaming-kafka-pyflink"],
  },
  {
    id: "genai",
    items: ["RAG", "LLM agents", "Function calling", "LangChain", "LangGraph", "Embeddings", "pgvector", "Elasticsearch", "Hybrid search", "LLM evaluation", "vLLM", "FastAPI", "Grafana"],
    roles: [],
    projects: [],
    ragNote: true,
  },
  {
    id: "ml",
    items: ["Python", "scikit-learn", "PyTorch", "Pandas", "NumPy", "Power BI"],
    roles: ["beneva"],
    projects: [],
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
    items: ["Docker", "Kubernetes", "Terraform", "Azure", "GitLab CI", "GitHub Actions", "Jenkins", "Sonar", "JUnit", "Mockito", "Testcontainers", "Keycloak", "Git"],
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
