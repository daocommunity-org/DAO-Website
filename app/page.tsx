import { albumMedia, defyGallery } from "@/lib/gallery";
import {
  FutureHero,
  About,
  Teams,
  EventTicket,
  Photos,
  Prints,
  Resources,
  Impact,
  BoardPasses,
  Partners,
  Questions,
  Contact,
} from "@/components/community";
import CrewCutout from "@/components/crew-cutout";
export default function Home() {
  return (
    <main className="isolate flex w-full flex-col overflow-clip">
      <div className="club" id="home">
        <FutureHero />
      </div>
      <div className="club" id="about">
        <About />
      </div>
      <div className="club" id="teams">
        <Teams />
      </div>
      <div className="club" id="events">
        <EventTicket />
      </div>
      <div className="club" id="gallery">
        <Photos
          gallery={defyGallery()}
          neuralMedia={albumMedia("neuraldao2")}
        />
      </div>
      <div className="club" id="archive">
        <Prints />
      </div>
      <div className="club" id="resources">
        <Resources />
      </div>
      <div className="club" id="impact">
        <Impact />
      </div>
      <CrewCutout />
      <div className="club" id="board">
        <BoardPasses />
      </div>
      <div className="club" id="partners">
        <Partners />
      </div>
      <div className="club" id="faq">
        <Questions />
      </div>
      <div className="club" id="contact">
        <Contact />
      </div>
    </main>
  );
}
