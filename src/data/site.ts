import documentManagement from "@/assets/Document Management.png";
import informationManagement from "@/assets/Information Management.png";
import documentValidation from "@/assets/Document Validation.png";
import workflowApproval from "@/assets/Workflow & Approval.png";
import reportingInsights from "@/assets/Reporting & Insights.png";
import securityGovernance from "@/assets/Security & Governance.png";
import portraitOne from "@/assets/12.png";
import portraitTwo from "@/assets/13.png";
import portraitThree from "@/assets/14.png";

export const siteUrl = "https://dokuvera.net";

type SeoOptions = {
  title: string;
  description: string;
  path: string;
  keywords: string;
};

export function seoHead({ title, description, path, keywords }: SeoOptions) {
  const url = `${siteUrl}${path}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "Dokuvera" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export const navLinks = [
  { label: "Home", hash: "top" },
  { label: "Features", hash: "features" },
  { label: "Pricing", hash: "pricing" },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
] as const;

export type Feature = { title: string; image: string; points: string[] };

export const features: Feature[] = [
  {
    title: "Document Management",
    image: documentManagement,
    points: [
      "Upload and maintain digital documents",
      "Categorize documents",
      "Manage document metadata",
      "Search and retrieve files",
    ],
  },
  {
    title: "Information Management",
    image: informationManagement,
    points: [
      "Maintain structured document information",
      "Organize reference numbers, dates, names and classifications",
      "Manually enter and update extracted information",
      "Link information records to original documents",
    ],
  },
  {
    title: "Document Validation",
    image: documentValidation,
    points: [
      "Configure validation requirements",
      "Record validation outcomes",
      "Identify missing information and inconsistencies",
      "Maintain reviewer observations",
    ],
  },
  {
    title: "Workflow & Approval",
    image: workflowApproval,
    points: [
      "Manage processing stages",
      "Assign document reviewers",
      "Track approval statuses",
      "Coordinate required corrections",
    ],
  },
  {
    title: "Reporting & Insights",
    image: reportingInsights,
    points: [
      "Monitor document volumes",
      "Review processing timelines",
      "Track pending approvals",
      "Identify outstanding validation issues",
    ],
  },
  {
    title: "Security & Governance",
    image: securityGovernance,
    points: [
      "Role-based access control",
      "Document activity histories",
      "Permission management",
      "Archival tracking",
    ],
  },
];

export const workflow = [
  { n: "01", title: "Upload Documents", text: "Bring digital documents into one central library." },
  { n: "02", title: "Organize & Categorize", text: "Assign categories, departments and metadata." },
  {
    n: "03",
    title: "Manage Information",
    text: "Enter or import processing results as structured records.",
  },
  {
    n: "04",
    title: "Validate Details",
    text: "Check records against configured validation requirements.",
  },
  {
    n: "05",
    title: "Review & Approve",
    text: "Route documents through assigned reviewers and stages.",
  },
  {
    n: "06",
    title: "Archive & Track",
    text: "Archive with full activity history and traceability.",
  },
];

export const plans = [
  {
    name: "Essential Plan",
    tagline: "",
    price: "$49 /month",
    items: [
      "Up to 1,000 documents/month",
      "Document organization",
      "Basic information extraction",
      "Document search",
      "Content review",
      "Standard support",
      "Activity tracking",
    ],
    highlight: false,
  },
  {
    name: "Business Plan",
    tagline: "",
    price: "$129 /month",
    items: [
      "Up to 5,000 documents/month",
      "Advanced document classification",
      "Structured information extraction",
      "Document validation",
      "Automated review workflows",
      "Team collaboration",
      "Detailed activity reports",
      "Priority support",
    ],
    highlight: false,
  },
  {
    name: "Enterprise Plan",
    tagline: "",
    price: "Custom Pricing",
    items: [
      "High-volume document processing",
      "Custom workflow management",
      "Advanced document understanding",
      "Flexible user access",
      "Custom integrations",
      "Enhanced data controls",
      "Dedicated support",
      "Tailored business solutions",
    ],
    highlight: true,
  },
];

export const faqs = [
  {
    q: "What is Dokuvera?",
    a: "Dokuvera is an intelligent document management and processing platform that centralizes digital documents, their structured information, validation and approval workflows in one workspace.",
  },
  {
    q: "How does Dokuvera help manage documents?",
    a: "You upload documents, organize them with categories and metadata, maintain structured information records linked to each document, and search and retrieve files from one library.",
  },
  {
    q: "Can I organize documents by category and department?",
    a: "Yes. Documents can be categorized and managed with metadata, and departmental management is available for larger organizations.",
  },
  {
    q: "Does Dokuvera support document validation?",
    a: "Yes. You can configure validation requirements, record validation outcomes, flag missing information or inconsistencies, and keep reviewer observations.",
  },
  {
    q: "Can multiple users participate in document reviews?",
    a: "Yes. Reviewers can be assigned to documents, and each processing stage and its outcome is tracked.",
  },
  {
    q: "Does Dokuvera support approval workflows?",
    a: "Yes. Dokuvera manages processing stages, tracks approval statuses and coordinates required corrections. Approvals are always made by people.",
  },
  {
    q: "How does Dokuvera manage document permissions?",
    a: "Through role-based access control, permission management and full document activity histories.",
  },
  {
    q: "Does Dokuvera currently provide automated OCR extraction?",
    a: "Not in the initial release. The platform supports manually entered or imported processing results. Advanced OCR and automated AI-based extraction are outside the initial implementation scope.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Dokuvera helps us keep business documents organized and makes important information easier to find and understand.",
    name: "Kavin Rajendran",
    role: "Document Operations Manager",
    company: "Clearpath Solutions",
    image: portraitOne,
  },
  {
    quote:
      "Our document workflows feel more organized, and reviewing business information has become a much simpler process.",
    name: "Olivia Bennett",
    role: "Business Process Director",
    company: "Westmoor Technologies",
    image: portraitTwo,
  },
  {
    quote:
      "Dokuvera provides a clear approach to document management, helping our team maintain structured and accessible records.",
    name: "Tharshini Sivakumar",
    role: "Information Management Specialist",
    company: "Nexbridge Consulting",
    image: portraitThree,
  },
];

export const offices = [
  {
    region: "Sri Lanka",
    entity: "Dokuvera Technologies (Private) Limited",
    address: "No. 103, Chatham Street, Colombo 01, Sri Lanka",
    phone: "+94 11 765 2500",
  },
  {
    region: "United States",
    entity: "Dokuvera Innovations, Inc.",
    address: "600 1st Avenue, Suite 330, Seattle, WA 98104, USA",
    phone: "+1 888-585-9150",
  },
];
