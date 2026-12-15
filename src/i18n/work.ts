import type { Locale } from "./locales";

/** Short homepage copy, key figures and the pipeline strip for each project. */
export interface WorkCopy {
  short: string;
  figures: { value: string; label: string }[];
  /** Ordered stops: [name, what happens there]. */
  flow: [string, string][];
}

const en: Record<string, WorkCopy> = {
  transitpulse: {
    short:
      "Tube line status and London weather travel from public APIs into a MinIO lake, through Airflow, dlt and dbt, to a Streamlit dashboard on MotherDuck. Live arrival predictions land in Redpanda alongside. It has run on my laptop and on an Azure VM built with Terraform.",
    figures: [
      { value: "4", label: "Airflow DAGs" },
      { value: "8", label: "dbt models" },
      { value: "19", label: "data tests" },
    ],
    flow: [
      ["TfL + Open-Meteo", "Line status, arrivals, weather"],
      ["MinIO", "Raw JSON, then typed Parquet"],
      ["Airflow + dlt", "Schedules and loads each source"],
      ["MotherDuck", "Cloud DuckDB warehouse"],
      ["dbt", "Staging, marts, data tests"],
      ["Streamlit", "Dashboard on the marts"],
    ],
  },
  chantiepro: {
    short:
      "A construction-site management platform split into 13 business services and 3 platform services. Each service owns its PostgreSQL schema, changes travel between them as Kafka events, and an Angular 18 workspace sits on top.",
    figures: [
      { value: "16", label: "Spring Boot services" },
      { value: "6", label: "shared libraries" },
      { value: "31", label: "Flyway migrations" },
    ],
    flow: [
      ["Angular 18", "Nx workspace, Signal Store"],
      ["API Gateway", "Checks the JWT, routes"],
      ["13 services", "Found through Eureka"],
      ["PostgreSQL", "One schema per service"],
      ["Kafka", "Audit, finance, notification"],
    ],
  },
  "data-analytics": {
    short:
      "Raw taxi trips modelled into a documented star schema. I found a weak key that was dropping 202,906 valid trips and fixed it. A CI test now guards against it.",
    figures: [
      { value: "109M", label: "source rows" },
      { value: "34", label: "tests in CI" },
    ],
    flow: [
      ["Parquet", "Monthly TLC files"],
      ["DuckDB", "Local warehouse"],
      ["Staging", "Cast and rename"],
      ["Intermediate", "Union, build the trip key"],
      ["Marts", "Star schema, revenue"],
    ],
  },
  "dataplatforme-bruin": {
    short:
      "One pipeline that runs on a local DuckDB file or on MotherDuck in the cloud. Trips arrive in small batches, get deduplicated in staging, then feed a report.",
    figures: [
      { value: "6.4M", label: "rows in the cloud" },
      { value: "150k", label: "rows per batch" },
    ],
    flow: [
      ["TLC Parquet", "Cached locally"],
      ["PyArrow", "150,000-row batches"],
      ["Staging", "Filter, join, deduplicate"],
      ["Report", "312 aggregated rows"],
    ],
  },
  "streaming-kafka-pyflink": {
    short:
      "Simulated taxi rides published to Redpanda, counted per pickup zone and hour by Flink, and written to PostgreSQL. Late rides still land in the right hour.",
    figures: [
      { value: "1 h", label: "event-time buckets" },
      { value: "3", label: "parallel tasks" },
      { value: "10 s", label: "between checkpoints" },
    ],
    flow: [
      ["Producer", "Rides, about 20% late"],
      ["Redpanda", "Kafka-compatible topic"],
      ["PyFlink", "Hourly totals by event time"],
      ["PostgreSQL", "Trips and revenue per zone"],
    ],
  },
  "workflow-orchestration": {
    short:
      "A scheduled flow that loads a month of taxi data into PostgreSQL and can be run again without duplicating rows.",
    figures: [{ value: "7.8M", label: "rows in a verified run" }],
    flow: [
      ["Download", "One TLC month"],
      ["COPY", "Into a staging table"],
      ["Row key", "Deterministic MD5"],
      ["MERGE", "New rows only"],
    ],
  },
  "nyc-taxi-ingestion-pipeline": {
    short:
      "Loads multi-million-row files into PostgreSQL in fixed-size chunks, so memory use stays flat however large the file.",
    figures: [{ value: "100k", label: "rows per chunk" }],
    flow: [
      ["CSV over HTTP", "Public TLC release"],
      ["pandas", "100,000-row chunks"],
      ["Fixed dtypes", "Same schema every chunk"],
      ["PostgreSQL", "Create once, then append"],
    ],
  },
};

const fr: Record<string, WorkCopy> = {
  transitpulse: {
    short:
      "L'état des lignes du métro et la météo de Londres passent des API publiques à un lac MinIO, puis par Airflow, dlt et dbt, jusqu'à un tableau de bord Streamlit sur MotherDuck. Les prédictions d'arrivée en direct alimentent Redpanda en parallèle. Le projet a tourné sur mon poste et sur une VM Azure créée avec Terraform.",
    figures: [
      { value: "4", label: "DAG Airflow" },
      { value: "8", label: "modèles dbt" },
      { value: "19", label: "tests de données" },
    ],
    flow: [
      ["TfL + Open-Meteo", "Lignes, arrivées, météo"],
      ["MinIO", "JSON brut, puis Parquet typé"],
      ["Airflow + dlt", "Orchestre et charge les sources"],
      ["MotherDuck", "Entrepôt DuckDB cloud"],
      ["dbt", "Staging, marts, tests"],
      ["Streamlit", "Tableau de bord sur les marts"],
    ],
  },
  chantiepro: {
    short:
      "Une plateforme de gestion de chantiers découpée en 13 services métier et 3 services de plateforme. Chaque service possède son schéma PostgreSQL, les changements circulent sous forme d'événements Kafka, et un espace de travail Angular 18 complète l'ensemble.",
    figures: [
      { value: "16", label: "services Spring Boot" },
      { value: "6", label: "bibliothèques partagées" },
      { value: "31", label: "migrations Flyway" },
    ],
    flow: [
      ["Angular 18", "Espace Nx, Signal Store"],
      ["API Gateway", "Vérifie le JWT, route"],
      ["13 services", "Découverts via Eureka"],
      ["PostgreSQL", "Un schéma par service"],
      ["Kafka", "Audit, finance, notification"],
    ],
  },
  "data-analytics": {
    short:
      "Des courses de taxi brutes modélisées en schéma en étoile documenté. J'ai trouvé une clé trop faible qui supprimait 202 906 courses valides et je l'ai corrigée. Un test en CI empêche son retour.",
    figures: [
      { value: "109 M", label: "lignes en source" },
      { value: "34", label: "tests en CI" },
    ],
    flow: [
      ["Parquet", "Fichiers TLC mensuels"],
      ["DuckDB", "Entrepôt local"],
      ["Staging", "Typage et renommage"],
      ["Intermediate", "Union, clé de course"],
      ["Marts", "Schéma en étoile, revenus"],
    ],
  },
  "dataplatforme-bruin": {
    short:
      "Un seul pipeline, exécutable sur un fichier DuckDB local ou sur MotherDuck dans le cloud. Les courses arrivent par petits lots, sont dédupliquées en staging, puis alimentent un rapport.",
    figures: [
      { value: "6,4 M", label: "lignes dans le cloud" },
      { value: "150 k", label: "lignes par lot" },
    ],
    flow: [
      ["Parquet TLC", "Mis en cache localement"],
      ["PyArrow", "Lots de 150 000 lignes"],
      ["Staging", "Filtre, jointure, déduplication"],
      ["Rapport", "312 lignes agrégées"],
    ],
  },
  "streaming-kafka-pyflink": {
    short:
      "Des courses de taxi simulées, publiées dans Redpanda, comptées par zone de départ et par heure avec Flink, puis écrites dans PostgreSQL. Une course en retard tombe quand même dans la bonne heure.",
    figures: [
      { value: "1 h", label: "tranches en temps événement" },
      { value: "3", label: "tâches parallèles" },
      { value: "10 s", label: "entre deux checkpoints" },
    ],
    flow: [
      ["Producteur", "Courses, environ 20 % en retard"],
      ["Redpanda", "Topic compatible Kafka"],
      ["PyFlink", "Totaux horaires en temps événement"],
      ["PostgreSQL", "Courses et revenus par zone"],
    ],
  },
  "workflow-orchestration": {
    short:
      "Un flux planifié qui charge un mois de courses dans PostgreSQL et peut être relancé sans dupliquer de lignes.",
    figures: [{ value: "7,8 M", label: "lignes lors d'un run vérifié" }],
    flow: [
      ["Téléchargement", "Un mois TLC"],
      ["COPY", "Vers une table de staging"],
      ["Clé de ligne", "MD5 déterministe"],
      ["MERGE", "Nouvelles lignes seulement"],
    ],
  },
  "nyc-taxi-ingestion-pipeline": {
    short:
      "Charge des fichiers de plusieurs millions de lignes dans PostgreSQL par blocs fixes : la mémoire reste stable quelle que soit la taille du fichier.",
    figures: [{ value: "100 k", label: "lignes par bloc" }],
    flow: [
      ["CSV via HTTP", "Publication TLC publique"],
      ["pandas", "Blocs de 100 000 lignes"],
      ["Types fixes", "Même schéma à chaque bloc"],
      ["PostgreSQL", "Création, puis ajout"],
    ],
  },
};

const ar: Record<string, WorkCopy> = {
  transitpulse: {
    short:
      "تنتقل حالة خطوط مترو لندن وبيانات الطقس من واجهات عامة إلى بحيرة بيانات MinIO، ثم عبر Airflow وdlt وdbt إلى لوحة Streamlit فوق MotherDuck. وتصل توقعات الوصول المباشرة إلى Redpanda بالتوازي. شُغّل المشروع على حاسوبي وعلى خادم Azure أُنشئ بواسطة Terraform.",
    figures: [
      { value: "4", label: "مسارات Airflow" },
      { value: "8", label: "نماذج dbt" },
      { value: "19", label: "اختبار بيانات" },
    ],
    flow: [
      ["TfL + Open-Meteo", "الخطوط والوصول والطقس"],
      ["MinIO", "JSON خام ثم Parquet مضبوط الأنواع"],
      ["Airflow + dlt", "جدولة المصادر وتحميلها"],
      ["MotherDuck", "مستودع DuckDB سحابي"],
      ["dbt", "تحويلات واختبارات بيانات"],
      ["Streamlit", "لوحة معلومات فوق الجداول النهائية"],
    ],
  },
  chantiepro: {
    short:
      "منصة لإدارة ورش البناء مقسّمة إلى 13 خدمة أعمال و3 خدمات للمنصة. لكل خدمة مخطط PostgreSQL خاص بها، وتنتقل التغييرات بينها كأحداث Kafka، مع واجهة Angular 18.",
    figures: [
      { value: "16", label: "خدمة Spring Boot" },
      { value: "6", label: "مكتبات مشتركة" },
      { value: "31", label: "عملية ترحيل Flyway" },
    ],
    flow: [
      ["Angular 18", "مساحة عمل Nx"],
      ["API Gateway", "التحقق من JWT والتوجيه"],
      ["13 خدمة", "تُكتشف عبر Eureka"],
      ["PostgreSQL", "مخطط لكل خدمة"],
      ["Kafka", "التدقيق والمالية والإشعارات"],
    ],
  },
  "data-analytics": {
    short:
      "رحلات تاكسي خام منمذجة في مخطط نجمي موثّق. اكتشفت مفتاحاً ضعيفاً كان يُسقط 202,906 رحلات صالحة وأصلحته، ويمنع اختبار في CI عودة الخطأ.",
    figures: [
      { value: "109M", label: "صف في المصدر" },
      { value: "34", label: "اختباراً في CI" },
    ],
    flow: [
      ["Parquet", "ملفات TLC الشهرية"],
      ["DuckDB", "مستودع محلي"],
      ["Staging", "ضبط الأنواع والأسماء"],
      ["Intermediate", "الدمج وبناء مفتاح الرحلة"],
      ["Marts", "مخطط نجمي وإيرادات"],
    ],
  },
  "dataplatforme-bruin": {
    short:
      "مسار بيانات واحد يعمل على ملف DuckDB محلي أو على MotherDuck في السحابة. تصل الرحلات على دفعات صغيرة، ويُزال تكرارها، ثم تغذّي تقريراً.",
    figures: [
      { value: "6.4M", label: "صف في السحابة" },
      { value: "150k", label: "صف في الدفعة" },
    ],
    flow: [
      ["TLC Parquet", "نسخة محلية مخزّنة"],
      ["PyArrow", "دفعات من 150,000 صف"],
      ["Staging", "تصفية وربط وإزالة التكرار"],
      ["التقرير", "312 صفاً مجمّعاً"],
    ],
  },
  "streaming-kafka-pyflink": {
    short:
      "رحلات تاكسي مُحاكاة تُنشر في Redpanda، ويحسبها Flink حسب منطقة الانطلاق والساعة، ثم تُكتب في PostgreSQL. وتُحتسب الرحلة المتأخرة في ساعتها الصحيحة.",
    figures: [
      { value: "1 h", label: "فترات حسب زمن الحدث" },
      { value: "3", label: "مهام متوازية" },
      { value: "10 s", label: "بين نقاط الحفظ" },
    ],
    flow: [
      ["المنتِج", "رحلات، نحو 20% منها متأخرة"],
      ["Redpanda", "موضوع متوافق مع Kafka"],
      ["PyFlink", "مجاميع كل ساعة حسب زمن الحدث"],
      ["PostgreSQL", "الرحلات والإيرادات لكل منطقة"],
    ],
  },
  "workflow-orchestration": {
    short:
      "مسار مجدول يحمّل شهراً من بيانات التاكسي إلى PostgreSQL، ويمكن إعادة تشغيله دون تكرار الصفوف.",
    figures: [{ value: "7.8M", label: "صف في تشغيل تم التحقق منه" }],
    flow: [
      ["التنزيل", "شهر واحد من TLC"],
      ["COPY", "إلى جدول مؤقت"],
      ["مفتاح الصف", "MD5 ثابت النتيجة"],
      ["MERGE", "الصفوف الجديدة فقط"],
    ],
  },
  "nyc-taxi-ingestion-pipeline": {
    short:
      "يحمّل ملفات من ملايين الصفوف إلى PostgreSQL على دفعات ثابتة الحجم، فيبقى استهلاك الذاكرة مستقراً مهما كبر الملف.",
    figures: [{ value: "100k", label: "صف في الدفعة" }],
    flow: [
      ["CSV عبر HTTP", "إصدار TLC العام"],
      ["pandas", "دفعات من 100,000 صف"],
      ["أنواع ثابتة", "المخطط نفسه لكل دفعة"],
      ["PostgreSQL", "إنشاء ثم إضافة"],
    ],
  },
};

export const work: Record<Locale, Record<string, WorkCopy>> = { en, fr, ar };
