/**
 * All portfolio copy lives here so components only handle layout.
 *
 * Accuracy rule: every claim below comes from the résumé, from the public
 * product sites, or from skills, roles, and results Clarke has supplied directly.
 * Platform figures (customer counts and the like) are attributed to the
 * product, never to Clarke; `contribution` and `outcome` are Clarke's own work.
 * Anything not supplied is left `undefined` and omitted — never invented.
 */
import ShotCount1Img from "@/assets/projects/shotcount-1.png";
import ShotCount2Img from "@/assets/projects/shotcount-2.png";
import ShotCount3Img from "@/assets/projects/shotcount-3.png";
import KickCheck1Img from "@/assets/projects/kickcheck-1.png";
import OkHere1Img from "@/assets/projects/okhere-1.png";
import OkHere2Img from "@/assets/projects/okhere-2.png";
import OkHere3Img from "@/assets/projects/okhere-3.png";
import TrashTrace1Img from "@/assets/projects/trashtrace-1.png";
import TrashTrace2Img from "@/assets/projects/trashtrace-2.png";
import StorePulse1Img from "@/assets/projects/storepulse-1.png";
import StorePulse2Img from "@/assets/projects/storepulse-2.png";
import StorePulse3Img from "@/assets/projects/storepulse-3.png";

export const profile = {
  firstName: "Clarke",
  lastName: "Wallcraft",
  initials: "CW",
  title: "Computer Vision & IoT Engineer",
  specialization: "Embedded systems · Edge AI · IoT",
  statement:
    "Computer vision and IoT engineer with 8 years of experience across embedded systems, mobile vision, and edge AI. I build real-time perception systems, connect devices and sensors, and deploy reliable AI services from the edge to the cloud.",
  summary:
    "Computer vision and Internet of Things engineer with 8 years across embedded systems, mobile vision, and edge AI. Scaled a retail monitoring prototype to 24 cameras at three stores and cut false alerts by 65% while maintaining 94% event recall on held-out footage.",
  location: "Colorado Springs, Colorado, United States",
  email: "clarkewallcraft@gmail.com",
  phone: undefined as string | undefined,
  phoneHref: undefined as string | undefined,
  /** Not on the résumé. */
  availability: undefined as string | undefined,
};

/** External profiles. `undefined` = not supplied yet (flagged in dev). */
export const links = {
  resume: "/resume",
};

export const heroStats = [
  { value: "24", label: "IP cameras deployed across three stores", source: "Camio" },
  { value: "65%", label: "Reduction in false alerts", source: "Camio" },
  { value: "94%", label: "Event recall on held-out footage", source: "Camio" },
  { value: "15 FPS", label: "Per 1080p stream on Jetson Orin Nano", source: "Camio" },
];

export type Annotation = { x: number; y: number; note: string };

export type Project = {
  title: string;
  category: string;
  link: string;
  image: string;
  images?: string[];
  /** The problem the product solves, in one line. */
  problem: string;
  /** What the product does, in one sentence. */
  summary?: string;
  /** Your personal contribution (renders when supplied). */
  contribution?: string;
  /** A result you can share (renders when supplied). */
  outcome?: string;
  /** Numbered notes pinned on the screenshot (percent coordinates). */
  annotations?: Annotation[];
};

export const featuredProjects: Project[] = [
  {
    title: "SHOTCOUNT",
    category: "Sports · Mobile computer vision",
    link: "https://www.myshotcount.com/",
    image: ShotCount1Img,
    images: [ShotCount1Img, ShotCount2Img, ShotCount3Img],
    problem: "Basketball players need objective shooting feedback without manually counting shots or attaching extra sensors.",
    summary: "A smartphone AI application counts successful and missed shots, tracks the ball, recognizes the hoop, and analyzes shooting mechanics.",
    contribution: "Led the real-time computer vision engine for basketball detection, hoop recognition, player tracking, trajectory estimation, and performance analysis.",
    outcome: "Deployed custom detection, pose analysis, court calibration, and on-device inference for iOS and Android.",
  },
  {
    title: "KickCheck",
    category: "Biomechanics · Pose estimation",
    link: "https://kickcheck.net/",
    image: KickCheck1Img,
    images: [KickCheck1Img],
    problem: "Coaches need detailed soccer kicking analysis without specialized motion-capture equipment.",
    summary: "KickCheck converts ordinary smartphone videos into biomechanical assessments, coaching reports, and personalized training recommendations.",
    contribution: "Designed the pose-analysis pipeline, kicking-phase segmentation, temporal smoothing, joint-angle scoring, and automated reporting.",
    outcome: "Benchmarked movement against age-specific criteria and generated annotated PDF reports.",
  },
  {
    title: "OKHERE",
    category: "IoT · Senior wellness",
    link: "https://www.okhere.com/",
    image: OkHere1Img,
    images: [OkHere1Img, OkHere2Img, OkHere3Img],
    problem: "Senior living teams need to detect missed wellness check-ins and device failures before an issue becomes an emergency.",
    summary: "OKHERE combines passive wireless sensors, edge gateways, voice and SMS check-ins, and real-time staff dashboards.",
    contribution: "Led the IoT architecture, Zigbee gateway integration, MQTT event processing, offline buffering, device health monitoring, and escalation workflows.",
    outcome: "Added encrypted communication, role-based access, Alexa fallback, audit logging, and automatic event synchronization.",
  },
  {
    title: "TrashTrace",
    category: "Edge AI · Smart cities",
    link: "https://optara-labs.com/trashtrace",
    image: TrashTrace1Img,
    images: [TrashTrace1Img, TrashTrace2Img],
    problem: "Municipal teams need geospatial waste observations that are reliable across changing roads, weather, and camera conditions.",
    summary: "TrashTrace processes vehicle-mounted video, identifies roadside waste, joins detections to GPS coordinates, and builds waste hotspot maps.",
    contribution: "Led model annotation and fine-tuning, multi-object tracking, GPS synchronization, spatial deduplication, and Jetson deployment.",
    outcome: "Built offline storage, cloud synchronization, field testing, and geospatial analytics for real-world cleanup operations.",
  },
  {
    title: "StorePulse",
    category: "Retail · AI video surveillance",
    link: "https://storepulse.ai/",
    image: StorePulse1Img,
    images: [StorePulse1Img, StorePulse2Img, StorePulse3Img],
    problem: "Existing CCTV systems need real-time operational analytics without replacing camera infrastructure.",
    summary: "StorePulse turns multi-camera video feeds into footfall, dwell-time, conversion, restricted-area, and incident analytics.",
    contribution: "Architected multi-camera ingestion, real-time detection and tracking, edge inference, dashboards, alerts, and remote camera recovery.",
    outcome: "Built for retail, food and beverage, manufacturing, and industrial automation across multiple locations.",
  },
];

export const moreProjects: Project[] = [];

/* ------------------------------------------------------------------ */
/* Case study — built only from the Corteva Agriscience résumé entry.  */
/* ------------------------------------------------------------------ */

export type DiagramNode =
  | "report"
  | "extract"
  | "api"
  | "workers"
  | "review"
  | "quality"
  | "dash"
  | "infra";

export type CaseStep = {
  id: string;
  label: string;
  /** Diagram nodes highlighted while this step is being read. */
  focus: DiagramNode[];
  body?: string;
  list?: string[];
  decisions?: { title: string; tradeoff: string }[];
  stats?: { value: string; label: string }[];
  headline?: string;
};

export const caseStudy = {
  eyebrow: "Case study · Corteva Agriscience · 2023 – 2026",
  title: "Extracting plot IDs and yields from field trial reports",
  /** Phrase inside `title` drawn in the accent italic. */
  titleAccent: "field trial reports",
  lede: "A Python extraction service on Microsoft Azure, with a C# API and workers that resume interrupted imports. Median staff review time fell from 14 to 8 minutes per report.",
  stack: [
    "Python",
    "C#",
    "ASP.NET Core",
    ".NET",
    "Azure Service Bus",
    "React",
    "TypeScript",
    "App Service",
    "Azure Pipelines",
    "Application Insights",
  ],
  steps: [
    {
      id: "problem",
      label: "Problem",
      focus: ["report", "review"],
      body: "Staff reviewed field trial reports for plot IDs and yields. In the six weeks before the extraction service launched, median review time was 14 minutes per report.",
    },
    {
      id: "constraints",
      label: "Constraints",
      focus: ["extract", "workers", "quality"],
      list: [
        "Handwritten plot IDs were misread.",
        "Yield units were inconsistent from report to report.",
        "An interrupted import had to resume without writing the result twice.",
      ],
    },
    {
      id: "decisions",
      label: "Key decisions",
      focus: ["extract", "api", "workers", "review", "infra"],
      decisions: [
        {
          title: "Python service for plot IDs and yields",
          tradeoff:
            "The service extracts plot IDs and yields from the report. Median review time in the six weeks after launch was compared with the six weeks before.",
        },
        {
          title: "C# API and .NET workers on Azure Service Bus",
          tradeoff:
            "Job keys and checkpoints so an interrupted import can resume. In a recovery test, all 30 resumed without duplicate results.",
        },
        {
          title: "Correct the value beside its source page",
          tradeoff:
            "A React and TypeScript screen to submit a report, follow its progress, and edit an extracted value next to the page it came from. Original and corrected values are both saved.",
        },
        {
          title: "Azure Pipelines and managed identities",
          tradeoff:
            "App Service deploys are automated and worker permissions stay scoped. The release dashboard shows latency, failure rate, and Azure cost per completed report.",
        },
      ],
    },
    {
      id: "evaluation",
      label: "Evaluation",
      focus: ["extract", "quality", "review"],
      body: "Accuracy criteria were set with agronomists. Reviewers’ corrections became release tests for misread handwritten plot IDs and inconsistent yield units.",
      stats: [
        { value: "8 min", label: "median review time per report, down from 14" },
        { value: "25", label: "production reports audited each week" },
        { value: "30", label: "interrupted imports resumed without duplicates" },
      ],
    },
    {
      id: "outcome",
      label: "Outcome",
      focus: ["dash", "workers", "infra"],
      headline: "8 min",
      body: "Median staff review time per report in the six weeks after launch, down from 14 minutes in the six weeks before. When a growing worker pool exhausted database connections, Application Insights traces isolated the bottleneck. Capping concurrency cleared 180 queued reports in 45 minutes.",
    },
    {
      id: "lessons",
      label: "Lessons",
      focus: ["report", "extract", "api", "workers", "review", "quality", "dash", "infra"],
      list: [
        "Median review time moved from 14 minutes to 8, measured across the six weeks before launch and the six weeks after.",
        "Reviewers’ corrections became release tests for misread handwritten plot IDs and inconsistent yield units.",
        "Job keys and checkpoints let all 30 interrupted imports in the recovery test resume without duplicate results.",
        "Application Insights traces isolated the database-connection bottleneck. Capping concurrency cleared 180 queued reports in 45 minutes.",
      ],
    },
  ] as CaseStep[],
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export const experiences = [
  {
    company: "Camio",
    role: "Senior Computer Vision & IoT Engineer",
    location: "Remote from Colorado Springs, Colorado, United States",
    period: "Jan 2024 – Present",
    start: "2024",
    oneLine: "Multi-camera retail monitoring, edge AI deployment, real-time dashboards, and roadside waste detection.",
    metrics: ["24 cameras at three stores", "40 to 14 false alerts", "7 to 15 FPS"],
    tech: ["Python", "OpenCV", "YOLOv8", "ByteTrack", "TensorRT", "Jetson", "FastAPI", "AWS"],
    highlights: [
      "Led a two-camera retail pilot and rollout to 24 IP cameras at three stores.",
      "Used OpenCV to ingest RTSP feeds and ByteTrack to count entries and exits, measure dwell time, and flag restricted-area access.",
      "Fine-tuned YOLOv8 in PyTorch on glare and low-light footage. Zone masks and track-duration rules cut false alerts from 40 to 14 over 120 test hours while recall held at 94%.",
      "Exported YOLOv8n via ONNX to TensorRT FP16 on a Jetson Orin Nano. Throughput rose from 7 to 15 frames per second per 1080p feed in an eight-hour, two-stream test.",
      "Deployed FastAPI services in Docker on AWS Linux hosts with WebSocket updates, PostgreSQL counts, S3 snapshots, configurable alerts, REST APIs, and automatic recovery.",
      "Piloted roadside waste detection for five classes, matching tracks to GPS data to merge repeat sightings and queueing events offline until connectivity returned.",
    ],
  },
  {
    company: "MobiDev",
    role: "Computer Vision Engineer",
    location: "Remote from Colorado Springs, Colorado, United States",
    period: "Jul 2021 – Dec 2023",
    start: "2021",
    oneLine: "Mobile basketball tracking and soccer biomechanics with Core ML and TensorFlow Lite.",
    metrics: ["Shot tracking through occlusion", "Pose-based soccer analysis", "On-device iOS and Android"],
    tech: ["Python", "Kalman filter", "MediaPipe Pose", "Core ML", "TensorFlow Lite"],
    highlights: [
      "Used a Kalman filter to track basketballs through occlusion and score shots from ball and rim positions.",
      "Deployed vision models on iOS with Core ML and Android with TensorFlow Lite.",
      "Used MediaPipe Pose to identify soccer foot plant, ball contact, and follow-through.",
      "Smoothed joint landmarks before measuring knee and hip angles and reviewed annotated reports with coaches.",
    ],
  },
  {
    company: "Very",
    role: "IoT Software Engineer",
    location: "Remote from Colorado Springs, Colorado, United States",
    period: "Jul 2018 – Jun 2021",
    start: "2018",
    oneLine: "Zigbee gateways, ESP32 firmware, MQTT sensor integration, and buffered wellness alerts.",
    metrics: ["1,260 events recovered", "Four-hour outage test", "No duplicate events"],
    tech: ["Python", "C++", "ESP32", "Raspberry Pi", "Zigbee", "MQTT"],
    highlights: [
      "Built a Python gateway on Raspberry Pi for Zigbee motion and door sensors in senior housing.",
      "Wrote ESP32 firmware in C++ to send temperature and humidity readings over MQTT.",
      "Distinguished missed check-ins from device outages on a staff dashboard and automated call and SMS alerts.",
      "Synced 1,260 buffered events after a four-hour outage test without duplicates.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Science in Computer Science",
  school: "Colorado Mesa University",
  location: undefined as string | undefined,
  year: "2018",
  period: "2018",
  note: undefined as string | undefined,
};

export const professionalDevelopment: { name: string; provider: string; period: string }[] = [];

export const skillCategories = [
  {
    category: "Computer vision",
    skills: ["Python", "OpenCV", "PyTorch", "YOLOv8", "ByteTrack", "MediaPipe Pose", "Object detection", "Object tracking"],
  },
  {
    category: "Edge computing",
    skills: ["NVIDIA Jetson Orin Nano", "TensorRT", "ONNX", "Raspberry Pi", "ESP32", "C++"],
  },
  {
    category: "Device integration",
    skills: ["IP cameras", "RTSP", "MQTT", "Zigbee", "HTTP", "WebSockets", "Sensor fusion"],
  },
  {
    category: "Cloud and infrastructure",
    skills: ["FastAPI", "REST APIs", "PostgreSQL", "SQLite", "Docker", "Linux", "AWS"],
  },
];

/** Titles and descriptions are unique per URL. Home copy matches index.html. */
export const pageMeta = {
  home: {
    title: "Clarke Wallcraft: Computer Vision & IoT Engineer",
    description:
      "Clarke Wallcraft, computer vision and IoT engineer in Colorado Springs. Edge AI, mobile vision, embedded systems, and real-time camera analytics.",
  },
  resume: {
    title: "Clarke Wallcraft: Résumé",
    description:
      "Résumé of Clarke Wallcraft, computer vision and IoT engineer in Colorado Springs. Roles, projects, results, and technical skills.",
  },
  notFound: {
    title: "Page not found: Clarke Wallcraft",
    description: "This address is not a page on Clarke Wallcraft's computer vision and IoT portfolio.",
  },
};

export const navItems = [
  { label: "Projects", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];
