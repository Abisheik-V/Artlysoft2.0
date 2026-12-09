import ServicePageLayout from "../components/ServicePageLayout";
import officeImage2 from "../assets/images/Office/office image 2.jpg";

const CLOUD_HERO_COPY = {
    eyebrow: "Artlysoft Cloud Engineering",
    headline: ["Architect, migrate", "and scale cloud", "platforms with"],
    accentWord: "resilience.",
    body: "Artlysoft Private Limited designs multi-region AWS, Azure, and GCP platforms engineered for high availability, FinOps cost control, and zero-trust security.",
    primaryCta: "Start Cloud Build",
    secondaryCta: "See how we build",
};

const CLOUD_HERO_METRICS = [
    { value: "99.99%", label: "Multi-AZ uptime", icon: "shield" },
    { value: "-38%", label: "Cloud cost savings", icon: "star" },
    { value: "< 45s", label: "Auto-scale failover", icon: "users" },
];

const CLOUD_HERO_STAGES = [
    {
        title: "Multi-Cloud Landing",
        items: ["VPC Mesh", "IAM & SSO", "Compliance"],
        apps: ["AWS", "GCloud", "Azure"],
        icon: "sources",
        side: "right",
    },
    {
        title: "Infrastructure as Code",
        items: ["Terraform", "Immutable", "GitOps Drift"],
        apps: ["Terraform", "GitHub", "Docker"],
        icon: "context",
        side: "left",
    },
    {
        title: "Cloud Core Platform",
        items: ["Kubernetes", "Edge CDN", "Service Mesh"],
        apps: ["Kubernetes", "Cloudflare", "Docker"],
        side: "right",
        main: true,
    },
    {
        title: "Managed Cloud Data",
        items: ["Multi-AZ DB", "Read Replicas", "Encrypted Storage"],
        apps: ["PostgreSQL", "Redis", "Supabase"],
        icon: "automation",
        side: "left",
    },
    {
        title: "Observability & FinOps",
        items: ["SLOs & Alerts", "Zero Trust", "Cost Telemetry"],
        apps: ["Prometheus", "Grafana", "Guardrails"],
        icon: "outcomes",
        side: "right",
    },
];

const CLOUD_PROVIDER_BADGES = [
    { title: "AWS", icon: "AWS" },
    { title: "Google Cloud", icon: "GCloud" },
    { title: "Microsoft Azure", icon: "Azure" },
    { title: "Cloudflare Edge", icon: "Cloudflare" },
];

const CLOUD_ARCH_LAYERS = [
    {
        title: "Provisioning",
        tools: [
            { name: "Terraform IaC", icon: "Terraform" },
            { name: "GitOps Pipelines", icon: "GitHub" },
            { name: "Secrets Vault", icon: "Vault" },
        ],
    },
    {
        title: "Compute & Edge",
        tools: [
            { name: "Kubernetes", icon: "Kubernetes" },
            { name: "Docker Containers", icon: "Docker" },
            { name: "Cloudflare Edge", icon: "Cloudflare" },
            { name: "AWS Serverless", icon: "AWS" },
        ],
    },
    {
        title: "Security & IAM",
        tools: [
            { name: "Zero-Trust Guardrails", icon: "Guardrails" },
            { name: "Azure Entra IAM", icon: "Azure" },
            { name: "GCP Private Mesh", icon: "GCloud" },
        ],
    },
    {
        title: "Managed Data",
        tools: [
            { name: "PostgreSQL HA", icon: "PostgreSQL" },
            { name: "Redis Cluster", icon: "Redis" },
            { name: "Supabase Cloud", icon: "Supabase" },
        ],
    },
    {
        title: "Observability",
        tools: [
            { name: "Prometheus", icon: "Prometheus" },
            { name: "Grafana SLOs", icon: "Grafana" },
            { name: "Sentry Tracing", icon: "Sentry" },
        ],
    },
];

const CLOUD_OUTCOMES = [
    {
        title: "99.99% Availability",
        subtitle: "Multi-AZ redundancy & automated failover",
        delay: "0s",
    },
    {
        title: "FinOps Efficiency",
        subtitle: "Right-sized clusters & smart auto-scaling",
        delay: "0.4s",
    },
    {
        title: "Zero-Trust Security",
        subtitle: "Private subnets, KMS encryption & edge WAF",
        delay: "0.8s",
    },
    {
        title: "Unified Telemetry",
        subtitle: "Real-time metrics, logs & SLO alerting",
        delay: "1.2s",
    },
];

const CLOUD_TECH_STACK = [
    {
        id: "aws",
        name: "Amazon Web Services",
        role: "Primary Cloud Fabric",
        desc: "Multi-account AWS Organizations across EKS, Lambda, Aurora, S3, and private VPC backbones.",
    },
    {
        id: "gcp",
        name: "Google Cloud",
        role: "Data, AI & GKE",
        desc: "High-throughput GKE Autopilot clusters, BigQuery analytics lakes, and Cloud Run workloads.",
    },
    {
        id: "azure",
        name: "Microsoft Azure",
        role: "Enterprise Hybrid Cloud",
        desc: "Seamless Entra ID federation, AKS enterprise networking, and regulated regional deployments.",
    },
    {
        id: "kubernetes",
        name: "Kubernetes",
        role: "Container Orchestration",
        desc: "Hardened managed clusters with HPA/Karpenter auto-scaling, canary rollouts, and service meshes.",
    },
    {
        id: "terraform",
        name: "Terraform",
        role: "Infrastructure as Code",
        desc: "Version-controlled, peer-reviewed cloud modules ensuring reproducible zero-drift environments.",
    },
    {
        id: "docker",
        name: "Docker",
        role: "Portable Runtimes",
        desc: "Minimal distroless container images scanned continuously for CVEs across every build artifact.",
    },
    {
        id: "cloudflare",
        name: "Cloudflare Edge",
        role: "Global CDN & WAF",
        desc: "Sub-50ms edge routing, DDoS mitigation, rate limiting, and Zero Trust access tunnels.",
    },
    {
        id: "grafana",
        name: "Prometheus & Grafana",
        role: "Observability & SLOs",
        desc: "Full-stack distributed tracing, container saturation dashboards, and automated PagerDuty alerts.",
    },
];

const CLOUD_SOLUTIONS = [
    {
        id: "landing-zones",
        title: "Cloud Landing Zones & Multi-Region VPCs",
        desc: "Clean enterprise foundations separating production, staging, and sandbox accounts with centralized IAM and private network peering.",
        tag: "Foundation Architecture",
        points: ["Multi-account AWS / GCP / Azure", "Transit Gateway private peering", "Automated SCP & IAM guardrails"],
    },
    {
        id: "migrations",
        title: "Zero-Downtime Cloud Migrations",
        desc: "Modernize legacy on-premise servers or single-region VMs into containerized cloud services without interrupting active customer traffic.",
        tag: "Cloud Modernization",
        points: ["Live database replication & DMS", "Incremental traffic cutovers", "Rollback-safe validation drills"],
    },
    {
        id: "kubernetes",
        title: "Kubernetes & Serverless Platforms",
        desc: "Right-sized elastic compute combining hardened managed Kubernetes clusters with event-driven serverless functions and queues.",
        tag: "Elastic Compute",
        points: ["Karpenter & spot node scaling", "Zero-downtime blue/green deploys", "Event-driven async workers"],
    },
    {
        id: "finops",
        title: "FinOps & Cloud Cost Optimization",
        desc: "Eliminate over-provisioned clusters, idle NAT gateways, and unmonitored egress while tracking cost per customer or tenant.",
        tag: "Cloud Economics",
        points: ["Cluster & RDS right-sizing", "Automated off-peak scaling", "Per-service spend telemetry"],
    },
    {
        id: "security",
        title: "Zero-Trust Security & Compliance",
        desc: "Defense-in-depth infrastructure built with envelope KMS encryption, Vault secret rotation, edge WAF shields, and audit logging.",
        tag: "SecOps & Governance",
        points: ["KMS & Vault secret rotation", "SOC 2 & ISO 27001 readiness", "Edge WAF & DDoS protection"],
    },
    {
        id: "sre",
        title: "Disaster Recovery & SRE Observability",
        desc: "Cross-region encrypted backups, verified RPO/RTO failover playbooks, and unified Grafana alerting that catches bottlenecks early.",
        tag: "SRE & Resilience",
        points: ["Cross-region immutable backups", "Unified metrics, logs & traces", "Automated SLO error-budget alerts"],
    },
];

const CLOUD_BENCHMARKS = [
    {
        tag: "High Availability",
        label: "Multi-AZ Uptime SLA",
        value: "99.99%",
        percent: 99,
        detail: "Active-active zone redundancy, health-checked load balancers, and automated regional failover.",
        standard: "Verified via chaos & failover drills",
    },
    {
        tag: "FinOps Engineering",
        label: "Cloud Spend Reduction",
        value: "-38%",
        percent: 92,
        detail: "Autoscaling spot pools, storage tiering, and telemetry-driven right-sizing lower monthly bills.",
        standard: "Continuous FinOps tag governance",
    },
    {
        tag: "Infrastructure as Code",
        label: "Drift-Free Provisioning",
        value: "100%",
        percent: 100,
        detail: "Every VPC, cluster, and IAM policy is versioned in Terraform with automated plan-on-PR reviews.",
        standard: "GitOps state locking enforced",
    },
    {
        tag: "CIS & Zero-Trust",
        label: "Security Baseline Pass",
        value: "100%",
        percent: 100,
        detail: "Encrypted data at rest and in transit, least-privilege IAM roles, and continuous posture scans.",
        standard: "CIS Benchmark & SOC 2 aligned",
    },
];

function CloudTechSvgLogo({ id }) {
    switch (id) {
        case "aws":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <text
                        x="24"
                        y="24"
                        textAnchor="middle"
                        fill="#232F3E"
                        fontWeight="800"
                        fontSize="16"
                        fontFamily="sans-serif"
                    >
                        aws
                    </text>
                    <path
                        d="M9 30.5 Q24 39 39 30.5"
                        stroke="#FF9900"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                    <path
                        d="M35.5 28.2 L40 30.5 L36.6 34.4"
                        stroke="#FF9900"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );
        case "gcp":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#EA4335"
                        d="M24.6 15.2l5-5C26.8 7.6 23 6 19 6 11.2 6 4.8 11.8 4 19.4c1.4-.6 3-1 4.6-1 2.2 0 4.2.6 6 1.8 1.6-3 4.8-5 8.4-5h1.6Z"
                    />
                    <path
                        fill="#4285F4"
                        d="M39.6 20.4C38.6 15.6 35 11.8 30.2 10.4l-5 5c3.4.8 6 3.8 6 7.6v1h4c2.8 0 5 2.2 5 5s-2.2 5-5 5h-8v6h8c6 0 11-5 11-11 0-5.4-4-10-8.6-10.6Z"
                    />
                    <path
                        fill="#34A853"
                        d="M15 40h12v-6H15c-2.8 0-5-2.2-5-5 0-1.6.8-3 2-4l-4.2-4.2C5.4 22.8 4 25.8 4 29c0 6 5 11 11 11Z"
                    />
                    <path
                        fill="#FBBC05"
                        d="M15 18C9 18 4 23 4 29c0 3.2 1.4 6.2 3.8 8.2L12 33c-1.2-1-2-2.4-2-4 0-2.8 2.2-5 5-5 1.6 0 3 .8 4 2l4.2-4.2C21.2 19.4 18.2 18 15 18Z"
                    />
                </svg>
            );
        case "azure":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#0078D4"
                        d="M26.4 6 13 33h8.4L28 19l7.6 17H10L6 42h36L26.4 6Z"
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
        case "cloudflare":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#F38020"
                        d="M33.8 31.6c.4-1.2.2-2.4-.6-3.2-.8-.8-2-1.2-3.4-1.2l-14.4-.2c-.4 0-.6-.2-.8-.4-.2-.2-.2-.6 0-.8.2-.4.6-.8 1-.8l14.6-.2c1.8 0 3.6-1.4 4.4-3.2l.8-2v-.6c-1-4-4.6-7-8.8-7-4 0-7.4 2.6-8.6 6.2-.8-.6-1.8-1-3-.8-2 .2-3.6 1.8-3.8 3.8v1c-3.4 1.6-6.2 4.4-6.2 8 0 3.6 3 6.6 6.8 6.6h20.8c.6 0 1-.4 1.2-1v-3.2Z"
                    />
                    <path
                        fill="#FAAE40"
                        d="M36.6 22.6h-1l-.2.2-.8 2.6c-.4 1.2-.2 2.4.6 3.2.8.8 2 1.2 3.4 1.2h2.6c.4 0 .6.2.8.4.2.2.2.6 0 .8-.2.4-.6.8-1 .8l-2.8.2c-1.8 0-3.8 1.4-4.4 3.2l-.2.8h8.8c2.6 0 4.6-2 4.6-4.6 0-2.4-1.8-4.4-4.2-4.6-.2-2.4-2.4-4.2-5.2-4.2Z"
                    />
                </svg>
            );
        default:
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#F46800"
                        d="M39.6 21.4c.4 2.6-.2 5.2-1.4 7.6l2.4 2.2-1.8 3.2-3-1.2c-1.8 1.8-4 3.2-6.6 4l.2 3.2-3.6.6-1.4-2.8c-2.6.2-5.2-.4-7.6-1.8l-2 2.4-3-2 1.2-2.8c-1.8-1.8-3-4.2-3.6-6.8l-3.2.2-.6-3.6 3-1.4c0-2.6.6-5.2 2-7.4L9.4 13l2-3 2.8 1.4c2-1.6 4.4-2.8 7-3.2L21 5l3.6-.4 1.4 2.8c2.6 0 5.2.8 7.4 2.2l2.2-2.4 2.8 2.2-1.4 2.8c1.6 2 2.8 4.4 3.2 7l3-.2.4 3.6-3 .8Z"
                    />
                    <circle cx="24" cy="24" r="8.4" fill="#FFFFFF" />
                    <circle cx="24" cy="24" r="4.2" fill="#F46800" />
                </svg>
            );
    }
}

export default function Cloud() {
    return (
        <ServicePageLayout
            hero={{
                copy: CLOUD_HERO_COPY,
                metrics: CLOUD_HERO_METRICS,
                stages: CLOUD_HERO_STAGES,
                titleId: "cloud-hero-title",
                secondaryHref: "#cloud-architecture",
                visualLabel: "How Artlysoft architects resilient cloud systems",
                inspectLabel: "Inspect Artlysoft cloud architecture layers",
            }}
            architecture={{
                sectionId: "cloud-architecture",
                headingId: "cloud-arch-pipeline-heading",
                eyebrow: "Connected Cloud Ecosystem",
                title: "Every Infrastructure Layer Connects Seamlessly",
                subtitle:
                    "From Terraform landing zones and Kubernetes clusters to multi-region databases, edge firewalls, and live telemetry — see how Artlysoft builds resilient cloud foundations.",
                cloudBadges: CLOUD_PROVIDER_BADGES,
                leftPillLines: ["Where", "workloads live"],
                boxHeader: "Every cloud layer connects",
                layers: CLOUD_ARCH_LAYERS,
                highlightText: "20+ cloud & SRE primitives",
                captionMiddle: "automated cleanly across your regions.",
                ctaLabel: "Plan cloud architecture",
                outcomes: CLOUD_OUTCOMES,
            }}
            techSection={{
                headingId: "cloud-tech-heading",
                eyebrow: "Modern Cloud Stack",
                title: "Proven Platforms Behind Every Cloud",
                subtitle:
                    "Hyperscale cloud providers, infrastructure-as-code, container orchestrators, and telemetry pipelines working as one system.",
                items: CLOUD_TECH_STACK,
                renderLogo: (id) => <CloudTechSvgLogo id={id} />,
            }}
            solutionsSection={{
                headingId: "cloud-solutions-heading",
                eyebrow: "What We Build",
                titleLead: "Cloud Platforms Tailored to",
                titleAccent: "Your Scale",
                lead: "Manual provisioning slows shipping and inflates cloud spend. As you scroll through our cloud capabilities, see how Artlysoft architects self-healing, compliant environments engineered for predictable growth.",
                ctaLabel: "Consult Our Cloud Architects",
                items: CLOUD_SOLUTIONS,
            }}
            benchmarksSection={{
                headingId: "cloud-benchmarks-heading",
                eyebrow: "Quality Standards",
                title: "Built for Uptime, Security & FinOps",
                subtitle:
                    "Every cloud blueprint is validated against multi-AZ failover drills, CIS security benchmarks, IaC drift checks, and cost-efficiency targets.",
                backgroundImage: officeImage2,
                metrics: CLOUD_BENCHMARKS,
            }}
            ctaSection={{
                headingId: "cloud-cta-heading",
                title: "Integrate across your cloud platforms",
                subtitle:
                    "Connect multi-region clouds, Kubernetes clusters, Infrastructure as Code, and edge security into one resilient foundation.",
                ctaLabel: "Get Started",
                ctaHref: "/contact/enquiry",
                outerTools: [
                    { id: "aws", name: "AWS" },
                    { id: "gcp", name: "Google Cloud" },
                    { id: "azure", name: "Microsoft Azure" },
                ],
                innerTools: [
                    { id: "kubernetes", name: "Kubernetes" },
                    { id: "terraform", name: "Terraform" },
                    { id: "cloudflare", name: "Cloudflare" },
                ],
            }}
        />
    );
}
