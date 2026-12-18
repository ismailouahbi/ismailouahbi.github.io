export interface TalkVideo {
  id: string;
  title: string;
  event: string;
  description: string;
  platform: "Instagram" | "YouTube";
  url: string;
  videoId?: string;
  duration?: string;
  format: "Full session" | "Event reel" | "Event post";
  poster?: string;
  clip?: string;
  captions?: string;
  captionsLanguage?: string;
  captionsLabel?: string;
  portrait?: boolean;
}

export const featuredWebinar = {
  id: "eniac-voices",
  title: "ENIAC Voices · Episode 1",
  event: "ENIAC Club · Online webinar · November 7, 2026",
  description: "I joined software engineer Alae Jelouane for a conversation about our career paths in data science, AI, and software engineering.",
  announcement: "/talks/eniac-voices-poster.jpg",
  poster: "/talks/eniac-voices-story-poster.jpg",
  clip: "/talks/eniac-voices-story.mp4",
  duration: "0:13",
};

// Source URLs were selected by the user. YouTube metadata was checked on the
// source pages; neutral Instagram labels avoid assigning unverified event names.
export const talkVideos: TalkVideo[] = [
  {
    id: "data-analyst-session",
    title: "How to Become a Data Analyst",
    event: "BinatnaData × CEC Club · Session 2",
    description: "A practical conversation about becoming a data analyst, with an example covering data collection and cleaning.",
    platform: "YouTube",
    videoId: "oiqOkkk2sdo",
    url: "https://www.youtube.com/watch?v=oiqOkkk2sdo",
    duration: "2:15:08",
    format: "Full session",
    poster: "https://i.ytimg.com/vi/oiqOkkk2sdo/maxresdefault.jpg",
  },
  {
    id: "data-analysis-competition",
    title: "Inside a Data Analysis Competition",
    event: "BinatnaData · Session 3",
    description: "A community session around a data analysis competition, sharing the experience and lessons from the challenge.",
    platform: "YouTube",
    videoId: "6QPBNy7HkzQ",
    url: "https://www.youtube.com/watch?v=6QPBNy7HkzQ",
    duration: "3:35:34",
    format: "Full session",
    poster: "https://i.ytimg.com/vi/6QPBNy7HkzQ/maxresdefault.jpg",
  },
  {
    id: "data-career-roadmap",
    title: "Data Science, Analytics & Engineering Roadmap",
    event: "BinatnaData × DSCC · 2024",
    description: "Exploring the paths into data science, data analytics, and data engineering in a BinatnaData community session.",
    platform: "YouTube",
    videoId: "rPPmtAMim3k",
    url: "https://www.youtube.com/watch?v=rPPmtAMim3k",
    duration: "1:33:07",
    format: "Full session",
    poster: "https://i.ytimg.com/vi/rPPmtAMim3k/maxresdefault.jpg",
  },
  {
    id: "instagram-DHKNjbstfPV",
    title: "Event Highlight 01",
    event: "From the community",
    description: "A selected moment from my talks and community activities.",
    platform: "Instagram",
    url: "https://www.instagram.com/p/DHKNjbstfPV/",
    format: "Event post",
    portrait: true,
  },
  {
    id: "instagram-DQKImVtgpGd",
    title: "GDG Marrakesh",
    event: "Shared by @gdg_marrakesh",
    description: "A community highlight shared by GDG Marrakesh.",
    platform: "Instagram",
    url: "https://www.instagram.com/reel/DQKImVtgpGd/",
    format: "Event reel",
    portrait: true,
  },
  {
    id: "instagram-DJ9_UG_v_Qg",
    title: "Event Highlight 02",
    event: "From the community",
    description: "A selected reel from my speaking and community activities.",
    platform: "Instagram",
    url: "https://www.instagram.com/reel/DJ9_UG_v_Qg/",
    format: "Event reel",
    portrait: true,
  },
  {
    id: "instagram-C7ZkNnuq9k8",
    title: "Event Highlight 03",
    event: "From the community",
    description: "Another moment from the conversations and events I take part in.",
    platform: "Instagram",
    url: "https://www.instagram.com/reel/C7ZkNnuq9k8/",
    format: "Event reel",
    portrait: true,
  },
];
