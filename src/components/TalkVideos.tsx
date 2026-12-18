import { useRef, useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play, Instagram, Youtube, Clock3, Radio, LoaderCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { featuredWebinar, talkVideos, type TalkVideo } from "@/data/talkVideos";

type PlayableTalk = TalkVideo | typeof featuredWebinar;

export default function TalkVideos() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<PlayableTalk | null>(null);
  const [playerLoaded, setPlayerLoaded] = useState(false);
  const [failedPosters, setFailedPosters] = useState<Record<string, boolean>>({});
  const trigger = useRef<HTMLButtonElement | null>(null);
  const sessions = talkVideos.filter(video => video.platform === "YouTube");
  const highlights = talkVideos.filter(video => video.platform === "Instagram");

  function openSession(video: PlayableTalk, event: MouseEvent<HTMLButtonElement>) {
    trigger.current = event.currentTarget;
    setPlayerLoaded(false);
    setSelected(video);
  }
  const reveal = (index: number) => ({
    initial: reduce ? false as const : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: reduce ? 0 : 0.45, delay: reduce ? 0 : index * 0.06 },
  });

  return <section id="talks" className="py-20 md:py-24 talks-section relative overflow-hidden">
    <div className="talks-glow" aria-hidden="true" />
    <div className="container max-w-6xl mx-auto px-4 relative">
      <motion.div {...reveal(0)} className="text-center mb-14">
        <p className="section-eyebrow">Off the keyboard / Into the conversation</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-5">Talks in <span className="text-gradient">Motion</span></h2>
        <p className="text-lg text-secondary-custom max-w-2xl mx-auto">Sharing what I learn. Learning from the room.<br className="hidden sm:block" /> Sessions, workshops, and moments with the community.</p>
      </motion.div>

      <motion.div {...reveal(0)} className="mb-8">
        <Card className="service-card">
          <CardContent className="p-6 grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
            <img src={featuredWebinar.announcement} alt="Official ENIAC Voices poster featuring Ismail Ouahbi and Alae Jelouane"
              width={1024} height={1280} loading="lazy" className="w-full h-auto rounded-lg self-start" />
            <div>
              <p className="section-eyebrow mb-2">Featured webinar</p>
              <h3 className="text-2xl font-semibold leading-snug">{featuredWebinar.title}</h3>
              <p className="text-xs text-primary mt-2">{featuredWebinar.event}</p>
              <p className="text-sm text-secondary-custom leading-relaxed mt-3">{featuredWebinar.description}</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mt-3 text-sm">
                <button type="button" onClick={event => openSession(featuredWebinar, event)} className="talk-watch-button">
                  <Play size={14} aria-hidden="true" /> Watch Story <span className="text-xs text-secondary-custom">{featuredWebinar.duration}</span>
                </button>
                <a href={featuredWebinar.announcement} target="_blank" rel="noopener noreferrer" className="text-secondary-custom hover:text-primary inline-flex items-center gap-1 py-1.5">
                  View official poster <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {sessions.length > 0 && <div>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div><h3 className="text-2xl font-semibold">Watch the full conversation</h3><p className="text-sm text-secondary-custom mt-2">In-depth sessions from BinatnaData.</p></div>
          <span className="talks-platform-label"><Youtube size={16} />{sessions.length} sessions</span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions.map((video, index) => <motion.div key={video.id} {...reveal(index)} className="min-w-0">
            <Card className="service-card overflow-hidden h-full flex flex-col">
              <button onClick={event => openSession(video, event)} className="talk-poster group"
                aria-label={"Watch " + video.title}>
                {video.poster && !failedPosters[video.id] ?
                  <img src={video.poster} alt="" loading="lazy" width={1280} height={720}
                    onError={() => setFailedPosters(previous => ({ ...previous, [video.id]: true }))}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  : <div className="absolute inset-0 bg-gradient-to-br from-primary/25 to-purple-500/20" />}
                <span className="talk-poster-shade" />
                <span className="talk-play"><Play size={22} fill="currentColor" /></span>
                <span className="talk-duration"><Clock3 size={12} />{video.duration}</span>
                <span className="talk-poster-platform"><Youtube size={16} />Full session</span>
              </button>
              <CardContent className="p-6 flex flex-col flex-grow">
                <p className="text-xs text-primary mb-3">{video.event}</p>
                <h4 className="text-xl font-semibold mb-3 leading-snug">{video.title}</h4>
                <p className="text-sm text-secondary-custom leading-relaxed mb-6 flex-grow">{video.description}</p>
                <div className="flex justify-between items-center gap-3 text-sm">
                  <button onClick={event => openSession(video, event)} aria-label={"Watch session: " + video.title} className="talk-watch-button">Watch session <Play size={14} /></button>
                  <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-secondary-custom hover:text-primary inline-flex items-center gap-1"
                    aria-label={"Open " + video.title + " on YouTube"}>YouTube <ArrowUpRight size={15} /></a>
                </div>
              </CardContent>
            </Card>
          </motion.div>)}
        </div>
      </div>}

      {highlights.length > 0 && <div className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div><h3 className="text-2xl font-semibold">Moments from the community</h3><p className="text-sm text-secondary-custom mt-2">Short highlights and event posts on Instagram.</p></div>
          <span className="talks-platform-label"><Instagram size={16} />{highlights.length} highlights</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {highlights.map((video, index) => <motion.a key={video.id} {...reveal(index)} href={video.url} target="_blank"
            rel="noopener noreferrer" className={"event-reel group event-reel-" + index}
            aria-label={"Open " + video.title + " on Instagram"}>
            <div className="event-reel-top"><Instagram size={20} /><span>{video.format}</span><ArrowUpRight size={18} className="ml-auto transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></div>
            <div className="event-reel-art" aria-hidden="true"><span className="reel-orbit" /><span className="reel-orbit reel-orbit-inner" /><Radio size={34} /><span className="reel-index">0{index + 1}</span></div>
            <div className="relative mt-auto"><p className="text-xs text-[#b8c8f0] mb-2">{video.event}</p><h4 className="text-xl font-semibold mb-3">{video.title}</h4><p className="text-xs text-secondary-custom leading-relaxed mb-5">{video.description}</p><span className="event-reel-link">Open Instagram <ArrowUpRight size={15} /></span></div>
          </motion.a>)}
        </div>
      </div>}
    </div>

    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
      {selected && <DialogContent className={`talk-player-dialog bg-card border-border text-foreground p-4 sm:p-6 ${"announcement" in selected ? "talk-story-dialog" : ""}`}
        onCloseAutoFocus={event => { event.preventDefault(); trigger.current?.focus(); }}>
        <DialogHeader className="pr-7">
          <DialogTitle className="text-xl sm:text-2xl">{selected.title}</DialogTitle>
          <DialogDescription className="text-secondary-custom">{selected.event}</DialogDescription>
        </DialogHeader>
        {"announcement" in selected ? <>
          <video key={selected.id} src={selected.clip} poster={selected.poster} controls playsInline preload="metadata"
            aria-label={selected.title + " Instagram Story"}
            className="mx-auto block h-[min(58dvh,34rem)] w-auto max-w-full aspect-[9/16] rounded-lg bg-black object-contain" />
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-secondary-custom">
            <span>Instagram Story · {selected.duration}</span>
            <a href={selected.clip} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline">Open video <ArrowUpRight size={16} /></a>
          </div>
        </> : <>
          <div className="relative bg-black rounded-lg overflow-hidden">
            {!playerLoaded && <div className="absolute inset-0 flex items-center justify-center pointer-events-none" role="status"><LoaderCircle className="animate-spin mr-2" size={20} /><span className="text-sm">Loading player…</span></div>}
            <iframe key={selected.id} className="talk-player-frame" title={selected.title + " — YouTube player"}
              src={"https://www.youtube.com/embed/" + selected.videoId + "?playsinline=1&rel=0"}
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen referrerPolicy="strict-origin-when-cross-origin" onLoad={() => setPlayerLoaded(true)} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-secondary-custom">
            <span>Full session · {selected.duration}</span>
            <a href={selected.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline">Watch on YouTube <ArrowUpRight size={16} /></a>
          </div>
        </>}
      </DialogContent>}
    </Dialog>
  </section>;
}
