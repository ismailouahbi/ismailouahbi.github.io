export interface Project {
 title: string; shortDescription: string; fullDescription: string; tech: string[]; github: string; demo?: string; image: string; isFeatured?: boolean; status?: string;
}
export const projects: Project[] = [
  {
    "title": "Industrial Quality Inspection",
    "shortDescription": "Computer vision for automated industrial quality inspection.",
    "fullDescription": "Designed and evaluated vision systems to support industrial quality assurance, covering data preparation, model assessment, and integration.",
    "tech": [
      "Computer Vision",
      "Machine Learning",
      "Data Preparation"
    ],
    "isFeatured": true,
    "status": "Industrial AI",
    "image": "/projects/vision.svg",
    "github": ""
  },
  {
    "title": "Enterprise Knowledge Assistant",
    "shortDescription": "Generative AI to help teams find information across business documents.",
    "fullDescription": "Developed document processing and retrieval workflows that help teams access relevant information from business materials.",
    "tech": [
      "Generative AI",
      "RAG",
      "Document Processing"
    ],
    "isFeatured": true,
    "status": "Industrial AI",
    "image": "/projects/rag.svg",
    "github": ""
  },
  {
    "title": "Engineering Document Processing",
    "shortDescription": "AI-assisted extraction of structured information from technical documents.",
    "fullDescription": "Worked on AI workflows that make technical document information easier to extract, review, and use in engineering processes.",
    "tech": [
      "Generative AI",
      "Document Processing",
      "Data Extraction"
    ],
    "isFeatured": true,
    "status": "Industrial AI",
    "image": "/projects/drawing.svg",
    "github": ""
  },
  {
    "title": "Automated Cost Estimation",
    "shortDescription": "Predictive modeling to support estimation tasks.",
    "fullDescription": "Built machine learning workflows that prepare data, produce estimates, and integrate predictions into operational tools.",
    "tech": [
      "Machine Learning",
      "Data Pipelines",
      "Model Integration"
    ],
    "status": "Industrial AI",
    "image": "/projects/cost.svg",
    "github": ""
  },
  {
    "title": "Text Classification",
    "shortDescription": "Natural language processing for organizing operational feedback.",
    "fullDescription": "Developed text classification workflows that help teams organize feedback and support analysis.",
    "tech": [
      "NLP",
      "Machine Learning",
      "Text Classification"
    ],
    "status": "Industrial AI",
    "image": "/projects/nvh.svg",
    "github": ""
  },
  {
    "title": "Industrial Video Analysis",
    "shortDescription": "Computer vision to support operational monitoring.",
    "fullDescription": "Developed video analysis workflows that turn visual information into useful indicators for operational teams.",
    "tech": [
      "Computer Vision",
      "Video Analysis",
      "Model Integration"
    ],
    "status": "Industrial AI",
    "image": "/projects/badge.svg",
    "github": ""
  }
];
