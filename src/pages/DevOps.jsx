import ServicePageLayout from "../components/ServicePageLayout";
import officeImage2 from "../assets/images/Office/office image 2.jpg";

const DEVOPS_HERO_COPY = {
    eyebrow: "Artlysoft DevOps & SRE",
    headline: ["Automate, ship", "and harden every", "release with"],
    accentWord: "velocity.",
    body: "Artlysoft Private Limited builds automated CI/CD pipelines, GitOps delivery loops, and zero-trust DevSecOps workflows engineered for frequent, rollback-safe production releases.",
    primaryCta: "Automate Your Delivery",
    secondaryCta: "See how we build",
};

const DEVOPS_HERO_METRICS = [
    { value: "10x", label: "Deploy frequency", icon: "star" },
    { value: "< 8m", label: "CI build-to-prod", icon: "users" },
    { value: "< 60s", label: "Automated rollback", icon: "shield" },
];

const DEVOPS_HERO_STAGES = [
    {
        title: "Source & CI Automation",
        items: ["Parallel Tests", "SAST Scans", "Image Build"],
        apps: ["GitHub", "GitLab", "Docker"],
        icon: "sources",
        side: "right",
    },
    {
        title: "GitOps & Infra State",
        items: ["Terraform", "ArgoCD Sync", "Config State"],
        apps: ["Terraform", "ArgoCD", "Ansible"],
        icon: "context",
        side: "left",
    },
    {
        title: "Artlysoft Delivery Core",
        items: ["Canary Deploy", "Policy Gates", "Vault Secrets"],
        apps: ["Kubernetes", "Docker", "Vault"],
        side: "right",
        main: true,
    },
    {
        title: "DevSecOps & Governance",
        items: ["SBOM Sign", "RBAC Guard", "Key Rotation"],
        apps: ["Guardrails", "AWS", "Azure"],
        icon: "automation",
        side: "left",
    },
    {
        title: "Observability & SRE",
        items: ["DORA Metrics", "SLO Alerts", "Chaos Checks"],
        apps: ["Prometheus", "Grafana", "Datadog"],
        icon: "outcomes",
        side: "right",
    },
];

const DEVOPS_CLOUD_BADGES = [
    { title: "GitHub Actions", icon: "GitHub" },
    { title: "GitLab CI/CD", icon: "GitLab" },
    { title: "Kubernetes", icon: "Kubernetes" },
    { title: "AWS Cloud", icon: "AWS" },
];

const DEVOPS_ARCH_LAYERS = [
    {
        title: "CI Pipelines",
        tools: [
            { name: "GitHub Actions", icon: "GitHub" },
            { name: "GitLab Runners", icon: "GitLab" },
            { name: "Docker BuildKit", icon: "Docker" },
        ],
    },
    {
        title: "GitOps & IaC",
        tools: [
            { name: "Terraform", icon: "Terraform" },
            { name: "Argo CD", icon: "ArgoCD" },
            { name: "Ansible", icon: "Ansible" },
        ],
    },
    {
        title: "DevSecOps",
        tools: [
            { name: "Vault Secrets", icon: "Vault" },
            { name: "OPA Policy Gates", icon: "Guardrails" },
            { name: "Cloudflare Edge", icon: "Cloudflare" },
        ],
    },
    {
        title: "Clusters",
        tools: [
            { name: "Kubernetes", icon: "Kubernetes" },
            { name: "AWS EKS / ECS", icon: "AWS" },
            { name: "Azure AKS", icon: "Azure" },
            { name: "GCP GKE", icon: "GCloud" },
        ],
    },
    {
        title: "SRE Telemetry",
        tools: [
            { name: "Prometheus", icon: "Prometheus" },
            { name: "Grafana", icon: "Grafana" },
            { name: "Datadog", icon: "Datadog" },
            { name: "Sentry", icon: "Sentry" },
        ],
    },
];

const DEVOPS_OUTCOMES = [
    {
        title: "10x Release Velocity",
        subtitle: "Ship tested builds daily with zero manual ops",
        delay: "0s",
    },
    {
        title: "Built-In DevSecOps",
        subtitle: "SAST, CVE scanning & OPA checks on every PR",
        delay: "0.4s",
    },
    {
        title: "Sub-Minute Rollbacks",
        subtitle: "Instant canary revert on SLO degradation",
        delay: "0.8s",
    },
    {
        title: "Elite DORA Metrics",
        subtitle: "Shorter lead times & near-zero failure rates",
        delay: "1.2s",
    },
];

const DEVOPS_TECH_STACK = [
    {
        id: "github",
        name: "GitHub Actions",
        role: "CI/CD Orchestration",
        desc: "Matrix test suites, OIDC keyless deploys, reusable workflow templates, and fast ephemeral runners.",
    },
    {
        id: "gitlab",
        name: "GitLab CI & Runners",
        role: "Unified DevSecOps",
        desc: "Self-hosted build fleets, built-in SAST/DAST dependency scans, and automated container registries.",
    },
    {
        id: "argocd",
        name: "Argo CD",
        role: "Declarative GitOps",
        desc: "Continuous cluster reconciliation, drift alerts, and automated progressive canary deployments.",
    },
    {
        id: "terraform",
        name: "Terraform",
        role: "Provisioning as Code",
        desc: "Modular infrastructure blueprints with remote state locking and automated PR plan previews.",
    },
    {
        id: "docker",
        name: "Docker",
        role: "Immutable Artifacts",
        desc: "Multi-stage distroless builds, layer caching, SBOM generation, and cryptographic image signing.",
    },
    {
        id: "kubernetes",
        name: "Kubernetes",
        role: "Self-Healing Clusters",
        desc: "Zero-downtime rolling updates, horizontal pod autoscaling, and automated health probes.",
    },
    {
        id: "vault",
        name: "HashiCorp Vault",
        role: "Secrets & Dynamic PKI",
        desc: "Short-lived database credentials, automated mTLS rotation, and zero hardcoded environment secrets.",
    },
    {
        id: "prometheus",
        name: "Prometheus & SLOs",
        role: "Alerting & Telemetry",
        desc: "High-cardinality metrics scraping, burn-rate SLO alerts, and end-to-end distributed tracing.",
    },
];

const DEVOPS_SOLUTIONS = [
    {
        id: "cicd",
        title: "End-to-End CI/CD Pipelines",
        desc: "Eliminate flaky builds and slow release queues with parallelized testing, remote build caches, and one-click promotion gates.",
        tag: "Continuous Delivery",
        points: ["Parallel lint, unit & E2E runners", "Ephemeral PR preview environments", "Cached multi-stage container builds"],
    },
    {
        id: "gitops",
        title: "GitOps & Progressive Delivery",
        desc: "Ship fearlessly using ArgoCD declarative sync, canary traffic shifting, and automatic rollback triggers tied to error rates.",
        tag: "Zero-Downtime Releases",
        points: ["ArgoCD declarative cluster sync", "Blue/green & canary traffic splits", "Metric-driven auto-rollbacks"],
    },
    {
        id: "devsecops",
        title: "DevSecOps & Supply-Chain Security",
        desc: "Embed security directly into pull requests with static analysis, container vulnerability gates, signed SBOMs, and OPA policies.",
        tag: "Shift-Left Security",
        points: ["SAST, DAST & CVE pull-request gates", "Signed SBOM & SLSA provenance", "Secret leak & OPA policy checks"],
    },
    {
        id: "idp",
        title: "Internal Developer Platforms (IDP)",
        desc: "Empower product squads to spin up compliant microservices, databases, and staging environments in minutes via golden templates.",
        tag: "Platform Engineering",
        points: ["Self-service golden service templates", "Standardized Terraform app modules", "Automated preview teardown"],
    },
    {
        id: "secrets",
        title: "Secrets Management & Dynamic IAM",
        desc: "Replace static API keys with short-lived OIDC federation, HashiCorp Vault leases, and automated SSL/mTLS certificate rotation.",
        tag: "Zero-Trust Access",
        points: ["Keyless GitHub/GitLab OIDC auth", "HashiCorp Vault & AWS Secrets sync", "Automated mTLS cert rotation"],
    },
    {
        id: "sre",
        title: "SRE Monitoring, Logging & Incident Ops",
        desc: "Turn noisy alerts into actionable engineering signals with OpenTelemetry traces, SLO burn-rate dashboards, and clean runbooks.",
        tag: "Production Reliability",
        points: ["OpenTelemetry logs & traces", "SLO error-budget burn alerts", "Automated on-call & runbook routing"],
    },
];

const DEVOPS_BENCHMARKS = [
    {
        tag: "DORA Lead Time",
        label: "CI Build-to-Production",
        value: "< 8m",
        percent: 95,
        detail: "Parallelized test shards and remote Docker layer caching take commits to production safely under 8 minutes.",
        standard: "Verified per release pipeline",
    },
    {
        tag: "Deployment Safety",
        label: "Change Failure Rate",
        value: "< 1.5%",
        percent: 98,
        detail: "Mandatory automated integration gates, canary checks, and IaC plan previews catch regressions pre-merge.",
        standard: "DORA Elite tier benchmark",
    },
    {
        tag: "Mean Time to Recover",
        label: "Automated Rollback",
        value: "< 60s",
        percent: 97,
        detail: "ArgoCD health checks and error-rate triggers revert faulty revisions automatically before users feel impact.",
        standard: "Canary & immutable artifacts",
    },
    {
        tag: "DevSecOps Compliance",
        label: "Security Gate Coverage",
        value: "100%",
        percent: 100,
        detail: "Every build image is CVE-scanned, SBOM-attested, and secret-checked with zero hardcoded credentials.",
        standard: "SLSA & OPA policy enforced",
    },
];

function DevOpsTechSvgLogo({ id }) {
    switch (id) {
        case "github":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#181717"
                        d="M24 4C12.96 4 4 13.16 4 24.52c0 9 5.74 16.64 13.68 19.34 1 .18 1.36-.44 1.36-.98 0-.48-.02-1.76-.02-3.46-5.56 1.24-6.74-2.74-6.74-2.74-.9-2.36-2.22-3-2.22-3-1.82-1.28.14-1.24.14-1.24 2 .14 3.06 2.1 3.06 2.1 1.78 3.12 4.68 2.22 5.82 1.7.18-1.32.7-2.22 1.26-2.74-4.44-.52-9.12-2.28-9.12-10.14 0-2.24.78-4.06 2.06-5.5-.2-.52-.9-2.6.2-5.42 0 0 1.68-.56 5.5 2.1A18.76 18.76 0 0 1 24 13.68c1.7 0 3.42.24 5.02.7 3.82-2.66 5.5-2.1 5.5-2.1 1.1 2.82.4 4.9.2 5.42 1.28 1.44 2.06 3.26 2.06 5.5 0 7.88-4.68 9.62-9.14 10.12.72.64 1.36 1.88 1.36 3.8 0 2.74-.02 4.96-.02 5.62 0 .54.36 1.18 1.38.98A20.54 20.54 0 0 0 44 24.52C44 13.16 35.04 4 24 4Z"
                    />
                </svg>
            );
        case "gitlab":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path fill="#E24329" d="M24 41.6 31.2 19.6H16.8L24 41.6Z" />
                    <path fill="#FC6D26" d="M24 41.6 16.8 19.6H6.6L24 41.6Z" />
                    <path fill="#FCA326" d="M6.6 19.6 4.4 26.4c-.2.6 0 1.4.6 1.8L24 41.6 6.6 19.6Z" />
                    <path fill="#E24329" d="M6.6 19.6h10.2L12.4 6.2c-.2-.6-1.2-.6-1.4 0L6.6 19.6Z" />
                    <path fill="#FC6D26" d="M24 41.6 31.2 19.6h10.2L24 41.6Z" />
                    <path fill="#FCA326" d="M41.4 19.6l2.2 6.8c.2.6 0 1.4-.6 1.8L24 41.6l17.4-22Z" />
                    <path fill="#E24329" d="M41.4 19.6H31.2l4.4-13.4c.2-.6 1.2-.6 1.4 0l4.4 13.4Z" />
                </svg>
            );
        case "argocd":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <circle cx="24" cy="24" r="19" fill="#EF7B4D" />
                    <path
                        d="M15 22a9.6 9.6 0 0 1 16.8-4.2M33 26a9.6 9.6 0 0 1-16.8 4.2"
                        stroke="#FFFFFF"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                    />
                    <polygon points="33.6,13.2 34,20.4 27.6,18" fill="#FFFFFF" />
                    <polygon points="14.4,34.8 14,27.6 20.4,30" fill="#FFFFFF" />
                </svg>
            );
        case "terraform":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path fill="#7B42BC" d="M7 8.4 17.4 14.4v12L7 20.4v-12Z" />
                    <path fill="#7B42BC" d="M19.2 15.4 29.6 21.4v12l-10.4-6v-12Z" />
                    <path fill="#5C4EE5" d="M31.4 21.4 41.8 15.4v12l-10.4 6v-12Z" />
                    <path fill="#7B42BC" d="M19.2 29.4 29.6 35.4v11l-10.4-6v-11Z" />
                </svg>
            );
        case "docker":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        d="M25.6 10.5h4.8v4.5h-4.8v-4.5Zm-6 0h4.8v4.5h-4.8v-4.5Zm-6 5.6h4.8v4.5h-4.8v-4.5Zm6 0h4.8v4.5h-4.8v-4.5Zm6 0h4.8v4.5h-4.8v-4.5Zm-12 5.6h4.8v4.5h-4.8v-4.5Zm6 0h4.8v4.5h-4.8v-4.5Zm6 0h4.8v4.5h-4.8v-4.5Zm6 0h4.8v4.5h-4.8v-4.5Zm7.6 5.2c-.9-.7-3-.9-4-.5-.2-1.4-1-2.5-2.1-3.4l-.8-.6-.6.8c-.8 1.2-1 2.9-.6 4.2-.6.4-1.6.6-2.7.6H5.4c-.7 4.2.4 9.5 3.9 12.7 2.7 2.5 6.5 3.7 11.2 3.7 9.7 0 16.9-4.4 20.1-12.6 1.3 0 4.2 0 5.7-2.9 0 0 .2-.6.4-1l-.8-.9Z"
                        fill="#1D63ED"
                    />
                </svg>
            );
        case "kubernetes":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#326CE5"
                        d="M24 4.8 39.2 12.2 43 28.8 32.4 42H15.6L5 28.8 8.8 12.2 24 4.8Z"
                    />
                    <circle cx="24" cy="24" r="4.4" fill="#FFFFFF" />
                    <path
                        d="M24 12.4v7.2m0 8.8v7.2M14 18.2l6.2 3.6m7.6 4.4 6.2 3.6M34 18.2l-6.2 3.6m-7.6 4.4L14 29.8"
                        stroke="#FFFFFF"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                    />
                </svg>
            );
        case "vault":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path fill="#111827" d="M6 8h36L24 41 6 8Z" />
                    <circle cx="24" cy="17" r="2.2" fill="#FFD814" />
                    <circle cx="19.6" cy="20.4" r="2.2" fill="#FFFFFF" />
                    <circle cx="28.4" cy="20.4" r="2.2" fill="#FFFFFF" />
                    <circle cx="24" cy="24" r="2.2" fill="#FFD814" />
                </svg>
            );
        default:
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <circle cx="24" cy="24" r="19" fill="#E6522C" />
                    <path
                        d="M24 10.8c1 3.6-2 5.2-.6 8.6 1.4 3.4 4.6 1.8 5.2 5.6.4 2.8-1.2 5.2-3.2 6.4H31V35H17v-3.6h5.6c-2.6-1.4-4.4-4-4-7.4.4-3.6 3.2-4.6 2.8-8-.4-2.2 1.4-4 2.6-5.2Z"
                        fill="#FFFFFF"
                    />
                </svg>
            );
    }
}

export default function DevOps() {
    return (
        <ServicePageLayout
            hero={{
                copy: DEVOPS_HERO_COPY,
                metrics: DEVOPS_HERO_METRICS,
                stages: DEVOPS_HERO_STAGES,
                titleId: "devops-hero-title",
                secondaryHref: "#devops-architecture",
                visualLabel: "How Artlysoft automates CI/CD and SRE delivery",
                inspectLabel: "Inspect Artlysoft DevOps architecture layers",
            }}
            architecture={{
                sectionId: "devops-architecture",
                headingId: "devops-arch-pipeline-heading",
                eyebrow: "Connected DevOps Ecosystem",
                title: "Every Delivery Stage Connects Into One Loop",
                subtitle:
                    "From git pull requests and automated security gates to ArgoCD progressive rollouts and live SLO telemetry — see how Artlysoft wires engineering pipelines for zero-drama deployments.",
                cloudBadges: DEVOPS_CLOUD_BADGES,
                leftPillLines: ["Where", "code ships"],
                boxHeader: "Every pipeline gate connects",
                layers: DEVOPS_ARCH_LAYERS,
                highlightText: "20+ CI/CD & SRE integrations",
                captionMiddle: "automated cleanly from commit to production.",
                ctaLabel: "Automate pipelines",
                outcomes: DEVOPS_OUTCOMES,
            }}
            techSection={{
                headingId: "devops-tech-heading",
                eyebrow: "Modern DevOps Stack",
                title: "Proven Toolchains Behind Every Release",
                subtitle:
                    "CI runners, declarative GitOps controllers, secrets vaults, and SRE observability working together safely.",
                items: DEVOPS_TECH_STACK,
                renderLogo: (id) => <DevOpsTechSvgLogo id={id} />,
            }}
            solutionsSection={{
                headingId: "devops-solutions-heading",
                eyebrow: "What We Build",
                titleLead: "DevOps Systems Tailored to",
                titleAccent: "Your Velocity",
                lead: "Manual deployments slow engineering teams and create preventable outages. As you scroll through our DevOps capabilities, see how Artlysoft engineers automated CI/CD, self-service platforms, and battle-tested SRE reliability.",
                ctaLabel: "Audit Your CI/CD Pipeline",
                items: DEVOPS_SOLUTIONS,
            }}
            benchmarksSection={{
                headingId: "devops-benchmarks-heading",
                eyebrow: "Quality Standards",
                title: "Built for Velocity, Safety & Uptime",
                subtitle:
                    "Every release pipeline is benchmarked against DORA lead times, shift-left security gates, sub-minute rollbacks, and reproducibility.",
                backgroundImage: officeImage2,
                metrics: DEVOPS_BENCHMARKS,
            }}
            ctaSection={{
                headingId: "devops-cta-heading",
                title: "Integrate with your delivery toolchain",
                subtitle:
                    "Connect source control, CI/CD runners, GitOps controllers, secrets vaults, and telemetry into one automated loop.",
                ctaLabel: "Get Started",
                ctaHref: "/contact/enquiry",
                outerTools: [
                    { id: "github", name: "GitHub Actions" },
                    { id: "argocd", name: "ArgoCD" },
                    { id: "gitlab", name: "GitLab CI" },
                ],
                innerTools: [
                    { id: "docker", name: "Docker" },
                    { id: "kubernetes", name: "Kubernetes" },
                    { id: "terraform", name: "Terraform" },
                ],
            }}
        />
    );
}
