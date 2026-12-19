import { Code, Database, BrainCircuit, Eye, Cloud, Server } from "lucide-react";
export const skillCategories = [
{ title: "Computer Vision", icon: Eye, skills: ["YOLO", "EfficientAD", "CNNs", "Vision Transformers", "PyTorch", "TensorFlow"] },
{ title: "Generative & Agentic AI", icon: BrainCircuit, skills: ["VLMs", "CrewAI", "LangChain", "Ollama", "RAG", "Prompt Engineering"] },
{ title: "ML Engineering", icon: Server, skills: ["MLflow", "Model Registry", "Unity Catalog", "Model Serving", "FastAPI", "Docker"] },
{ title: "Cloud & Data Platforms", icon: Cloud, skills: ["Azure Databricks", "OVHcloud", "GCP", "BigQuery", "Spark", "Azure Data Factory"] },
{ title: "Data & Retrieval", icon: Database, skills: ["Qdrant", "BM25", "Embeddings", "ETL", "SQL Server", "Tableau", "Power BI"] },
{ title: "Programming & Integration", icon: Code, skills: ["Python", "SQL", "R", "REST APIs", "Microsoft Graph", "Git & GitHub"] }
];
export const certifications = [
{ title: "IBM Machine Learning Professional Certificate", issuer: "IBM · Coursera · 2023" },
{ title: "AI Agentic Design Patterns with AutoGen", issuer: "DeepLearning.AI · completion shared on LinkedIn · 2025" }
];