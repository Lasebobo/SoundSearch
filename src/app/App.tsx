import { useState, useMemo } from "react";
import {
  Search,
  X,
  SlidersHorizontal,
  ArrowLeft,
  Music2,
  Disc3,
} from "lucide-react";

type Genre = "Rock" | "Pop" | "Jazz" | "Hip-Hop" | "Classical" | "Electronic" | "R&B" | "Country";
type Format = "CD" | "Vinyl" | "Digital" | "Streaming";
type SortOption = "relevance" | "newest" | "rating" | "title";

interface Song {
  id: number;
  trackTitle: string;
  artist: string;
  album: string;
  genre: Genre;
  releaseYear: number;
  duration: string;
  label: string;
  format: Format;
  country: string;
  rating: number;
  description: string;
}

const SONGS: Song[] = [
  { id: 1, trackTitle: "Purple Haze", artist: "Jimi Hendrix", album: "Are You Experienced", genre: "Rock", releaseYear: 1967, duration: "2:50", label: "Track Records", format: "Vinyl", country: "United States", rating: 5, description: "A psychedelic rock classic featuring Hendrix's revolutionary guitar work. The track defined an era with its distorted riffs and hallucinatory imagery." },
  { id: 2, trackTitle: "Bohemian Rhapsody", artist: "Queen", album: "A Night at the Opera", genre: "Rock", releaseYear: 1975, duration: "5:55", label: "EMI", format: "Vinyl", country: "United Kingdom", rating: 5, description: "A genre-defying six-minute rock opera weaving ballad, hard rock, and mock opera. Freddie Mercury's magnum opus remains unrivaled in its sheer ambition." },
  { id: 3, trackTitle: "Smells Like Teen Spirit", artist: "Nirvana", album: "Nevermind", genre: "Rock", releaseYear: 1991, duration: "5:01", label: "DGC Records", format: "CD", country: "United States", rating: 5, description: "The anthem of Generation X and the song that launched grunge into the mainstream. Kurt Cobain's raw energy collides with Butch Vig's surprisingly polished production." },
  { id: 4, trackTitle: "Hotel California", artist: "Eagles", album: "Hotel California", genre: "Rock", releaseYear: 1977, duration: "6:30", label: "Asylum Records", format: "Vinyl", country: "United States", rating: 5, description: "A haunting allegory about excess and the dark side of the American dream. The dual-guitar outro between Joe Walsh and Don Felder is one of rock's finest moments." },
  { id: 5, trackTitle: "Black", artist: "Pearl Jam", album: "Ten", genre: "Rock", releaseYear: 1991, duration: "5:44", label: "Epic Records", format: "CD", country: "United States", rating: 4, description: "A devastating heartbreak ballad from grunge's definitive debut album. Eddie Vedder's emotive vocal delivery transforms a simple breakup into something universal." },
  { id: 6, trackTitle: "Everlong", artist: "Foo Fighters", album: "The Colour and the Shape", genre: "Rock", releaseYear: 1997, duration: "4:10", label: "Roswell Records", format: "CD", country: "United States", rating: 5, description: "Dave Grohl's most personal and powerful song, written in an all-night burst of inspiration. The dynamic shifts between quiet verse and explosive chorus are unforgettable." },
  { id: 7, trackTitle: "Paranoid", artist: "Black Sabbath", album: "Paranoid", genre: "Rock", releaseYear: 1970, duration: "2:48", label: "Vertigo Records", format: "Vinyl", country: "United Kingdom", rating: 4, description: "Written in under five minutes, this heavy metal cornerstone set the template for the genre. Tony Iommi's down-tuned riff remains one of the most recognized in rock history." },
  { id: 8, trackTitle: "Sweet Child O' Mine", artist: "Guns N' Roses", album: "Appetite for Destruction", genre: "Rock", releaseYear: 1987, duration: "5:56", label: "Geffen Records", format: "CD", country: "United States", rating: 5, description: "Slash's iconic opening riff was originally a finger-warming exercise that became one of hard rock's greatest songs. The track showcases the band at their melodic peak." },
  { id: 9, trackTitle: "Under the Bridge", artist: "Red Hot Chili Peppers", album: "Blood Sugar Sex Magik", genre: "Rock", releaseYear: 1992, duration: "4:24", label: "Warner Bros.", format: "CD", country: "United States", rating: 4, description: "Anthony Kiedis's most vulnerable lyric, depicting his isolation during addiction in Los Angeles. The song marks the RHCP's breakthrough to mainstream audiences." },
  { id: 10, trackTitle: "Where the Streets Have No Name", artist: "U2", album: "The Joshua Tree", genre: "Rock", releaseYear: 1987, duration: "5:37", label: "Island Records", format: "CD", country: "Ireland", rating: 5, description: "The Edge's swelling guitar intro builds into one of U2's most transcendent anthems. Inspired by Belfast's geography, the song became a rallying cry for a generation." },
  { id: 11, trackTitle: "Thriller", artist: "Michael Jackson", album: "Thriller", genre: "Pop", releaseYear: 1982, duration: "5:57", label: "Epic Records", format: "Vinyl", country: "United States", rating: 5, description: "The title track from the best-selling album of all time, featuring Vincent Price's unforgettable spoken-word segment. Quincy Jones's production is a masterclass in pop craft." },
  { id: 12, trackTitle: "Like a Prayer", artist: "Madonna", album: "Like a Prayer", genre: "Pop", releaseYear: 1989, duration: "5:41", label: "Sire Records", format: "CD", country: "United States", rating: 4, description: "A career-defining blend of gospel and pop that sparked controversy and conversation alike. The music video remains one of the most visually stunning of the MTV era." },
  { id: 13, trackTitle: "Baby One More Time", artist: "Britney Spears", album: "...Baby One More Time", genre: "Pop", releaseYear: 1998, duration: "3:30", label: "Jive Records", format: "CD", country: "United States", rating: 3, description: "Max Martin's production debut masterpiece launched Britney Spears into global superstardom. The track's driving synth line and Britney's delivery redefined teen pop." },
  { id: 14, trackTitle: "Rolling in the Deep", artist: "Adele", album: "21", genre: "Pop", releaseYear: 2010, duration: "3:48", label: "XL Recordings", format: "Digital", country: "United Kingdom", rating: 5, description: "Adele's scorched-earth breakup anthem anchored one of pop's most commercially successful albums. Paul Epworth's soulful production perfectly frames her powerhouse vocal." },
  { id: 15, trackTitle: "Shape of You", artist: "Ed Sheeran", album: "÷ (Divide)", genre: "Pop", releaseYear: 2017, duration: "3:53", label: "Asylum Records", format: "Streaming", country: "United Kingdom", rating: 4, description: "A tropical-pop earworm that spent record-breaking weeks atop charts worldwide. Ed Sheeran wrote the track in under an hour, originally intended for Rihanna." },
  { id: 16, trackTitle: "Blinding Lights", artist: "The Weeknd", album: "After Hours", genre: "Pop", releaseYear: 2019, duration: "3:20", label: "Republic Records", format: "Streaming", country: "Canada", rating: 5, description: "A synth-pop homage to 80s new wave that became the longest-charting Hot 100 song of all time. Max Martin's production layers perfectly with the Weeknd's nocturnal aesthetic." },
  { id: 17, trackTitle: "As It Was", artist: "Harry Styles", album: "Harry's House", genre: "Pop", releaseYear: 2022, duration: "2:37", label: "Columbia Records", format: "Streaming", country: "United Kingdom", rating: 4, description: "A bittersweet reflection on change and isolation that topped charts in over fifty countries. The sparse production and melancholic delivery contrast with its danceable beat." },
  { id: 18, trackTitle: "Flowers", artist: "Miley Cyrus", album: "Endless Summer Vacation", genre: "Pop", releaseYear: 2023, duration: "3:20", label: "Columbia Records", format: "Streaming", country: "United States", rating: 4, description: "A triumphant self-love anthem that broke multiple streaming records upon release. Cyrus delivers her most controlled and confident vocal performance to date." },
  { id: 19, trackTitle: "So What", artist: "Miles Davis", album: "Kind of Blue", genre: "Jazz", releaseYear: 1959, duration: "9:22", label: "Columbia Records", format: "Vinyl", country: "United States", rating: 5, description: "The opening track from the best-selling jazz album in history, introducing modal jazz to the world. Bill Evans's chord voicings and Davis's restrained trumpet set a new standard." },
  { id: 20, trackTitle: "Take Five", artist: "Dave Brubeck Quartet", album: "Time Out", genre: "Jazz", releaseYear: 1959, duration: "5:24", label: "Columbia Records", format: "Vinyl", country: "United States", rating: 5, description: "The only jazz instrumental ever to go platinum, written in an unusual 5/4 time signature. Paul Desmond's alto saxophone melody is instantly recognizable worldwide." },
  { id: 21, trackTitle: "A Love Supreme, Pt. I", artist: "John Coltrane", album: "A Love Supreme", genre: "Jazz", releaseYear: 1965, duration: "7:07", label: "Impulse! Records", format: "Vinyl", country: "United States", rating: 5, description: "Coltrane's spiritual magnum opus, the opening movement of a four-part suite dedicated to his higher power. Widely regarded as one of the most important recordings in music history." },
  { id: 22, trackTitle: "Round Midnight", artist: "Thelonious Monk", album: "Genius of Modern Music Vol. 2", genre: "Jazz", releaseYear: 1957, duration: "5:29", label: "Blue Note Records", format: "Vinyl", country: "United States", rating: 4, description: "The most-recorded jazz standard ever written, composed by Monk as a teenager. Its complex harmonies and melancholic atmosphere define bebop's emotional range." },
  { id: 23, trackTitle: "Autumn Leaves", artist: "Bill Evans Trio", album: "Portrait in Jazz", genre: "Jazz", releaseYear: 1962, duration: "5:57", label: "Riverside Records", format: "Vinyl", country: "United States", rating: 5, description: "Bill Evans's definitive piano trio recording captures the intimacy of jazz at its most conversational. Scott LaFaro's bass and Paul Motian's drums create unprecedented interplay." },
  { id: 24, trackTitle: "God Bless the Child", artist: "Billie Holiday", album: "Lady Day", genre: "Jazz", releaseYear: 1972, duration: "2:57", label: "Columbia Records", format: "Vinyl", country: "United States", rating: 5, description: "Holiday co-wrote this devastating meditation on self-reliance after an argument with her mother. Originally recorded in 1941, this Columbia reissue introduced her artistry to new generations." },
  { id: 25, trackTitle: "Chameleon", artist: "Herbie Hancock", album: "Head Hunters", genre: "Jazz", releaseYear: 1973, duration: "15:41", label: "Columbia Records", format: "Vinyl", country: "United States", rating: 4, description: "The pioneering jazz-funk crossover that introduced synthesizers to jazz audiences. The repetitive bass riff and electric keyboard textures were revolutionary in 1973." },
  { id: 26, trackTitle: "Rapper's Delight", artist: "Sugarhill Gang", album: "Rapper's Delight", genre: "Hip-Hop", releaseYear: 1979, duration: "14:37", label: "Sugar Hill Records", format: "Vinyl", country: "United States", rating: 4, description: "The first rap song to crack the top forty, introducing hip-hop culture to mainstream audiences globally. The track built on Chic's Good Times bassline to create something entirely new." },
  { id: 27, trackTitle: "Fight the Power", artist: "Public Enemy", album: "Fear of a Black Planet", genre: "Hip-Hop", releaseYear: 1989, duration: "4:43", label: "Def Jam Recordings", format: "CD", country: "United States", rating: 5, description: "Spike Lee commissioned this incendiary anthem for Do the Right Thing, and it became hip-hop's defining political statement. The Bomb Squad's dense sample collage remains unmatched." },
  { id: 28, trackTitle: "Nuthin' But a G Thang", artist: "Dr. Dre ft. Snoop Dogg", album: "The Chronic", genre: "Hip-Hop", releaseYear: 1992, duration: "4:02", label: "Death Row Records", format: "CD", country: "United States", rating: 5, description: "The lead single that defined West Coast G-funk and launched Snoop Dogg's career. Dr. Dre's heavy bass and whining synths became a genre blueprint overnight." },
  { id: 29, trackTitle: "C.R.E.A.M.", artist: "Wu-Tang Clan", album: "Enter the Wu-Tang (36 Chambers)", genre: "Hip-Hop", releaseYear: 1993, duration: "4:12", label: "Loud Records", format: "CD", country: "United States", rating: 5, description: "RZA's haunting vocal sample over a minimalist beat frames Raekwon and Inspectah Deck's vivid tales of street life. The initialism became one of hip-hop's most enduring mantras." },
  { id: 30, trackTitle: "NY State of Mind", artist: "Nas", album: "Illmatic", genre: "Hip-Hop", releaseYear: 1994, duration: "4:53", label: "Columbia Records", format: "CD", country: "United States", rating: 5, description: "DJ Premier's cinematic production frames one of rap's most celebrated lyrical performances. Nas painted Queensbridge with the precision of a novelist at age nineteen." },
  { id: 31, trackTitle: "Ms. Jackson", artist: "OutKast", album: "Stankonia", genre: "Hip-Hop", releaseYear: 2000, duration: "4:30", label: "LaFace Records", format: "CD", country: "United States", rating: 4, description: "A heartfelt apology to André 3000's ex-girlfriend's mother, wrapped in a southern funk production. The track crossed hip-hop and pop boundaries to become one of OutKast's biggest hits." },
  { id: 32, trackTitle: "HUMBLE.", artist: "Kendrick Lamar", album: "DAMN.", genre: "Hip-Hop", releaseYear: 2017, duration: "2:57", label: "Top Dawg Entertainment", format: "Streaming", country: "United States", rating: 5, description: "A minimalist Mike WiLL Made-It production strips away excess to let Kendrick's confrontational delivery dominate. The music video directed by Dave Meyers became an instant visual classic." },
  { id: 33, trackTitle: "Symphony No. 5 in C minor", artist: "Berliner Philharmoniker", album: "Beethoven: Symphonies", genre: "Classical", releaseYear: 1963, duration: "33:00", label: "Deutsche Grammophon", format: "Vinyl", country: "Germany", rating: 5, description: "Karajan's definitive 1963 recording of Beethoven's most iconic symphony captures the four-note fate motif with unrivaled intensity. Composed in 1808, this work remains the pinnacle of the symphonic form." },
  { id: 34, trackTitle: "The Four Seasons: Spring", artist: "Academy of St Martin in the Fields", album: "Vivaldi: The Four Seasons", genre: "Classical", releaseYear: 1969, duration: "10:03", label: "Decca Records", format: "Vinyl", country: "Italy", rating: 5, description: "Marriner's celebrated 1969 recording of Vivaldi's 1725 concerto describes birdsong and flowing streams in vivid musical detail. The accompanying sonnets Vivaldi wrote complete the narrative." },
  { id: 35, trackTitle: "Clair de Lune", artist: "Samson François", album: "Debussy: Piano Works", genre: "Classical", releaseYear: 1971, duration: "5:00", label: "EMI Classics", format: "Vinyl", country: "France", rating: 5, description: "Debussy's impressionistic piano poem evokes moonlight on water with a delicacy unmatched in the classical repertoire. This 1971 recording by Samson François captures its dreamlike fragility perfectly." },
  { id: 36, trackTitle: "Moonlight Sonata", artist: "Wilhelm Backhaus", album: "Beethoven: Piano Sonatas", genre: "Classical", releaseYear: 1964, duration: "14:00", label: "Deutsche Grammophon", format: "CD", country: "Germany", rating: 5, description: "Backhaus's 1964 recording of Beethoven's most beloved piano sonata balances tenderness and drama with rare authority. The rolling triplets of the first movement are hauntingly beautiful." },
  { id: 37, trackTitle: "Gymnopédie No. 1", artist: "Aldo Ciccolini", album: "Satie: Gymnopédies & Gnossiennes", genre: "Classical", releaseYear: 1968, duration: "3:04", label: "EMI Classics", format: "CD", country: "France", rating: 4, description: "Satie's hauntingly simple waltz-like piece anticipates minimalism by nearly a century. Ciccolini's 1968 recording remains the most elegantly paced version of this ubiquitous melody." },
  { id: 38, trackTitle: "One More Time", artist: "Daft Punk", album: "Discovery", genre: "Electronic", releaseYear: 2000, duration: "5:20", label: "Virgin Records", format: "CD", country: "France", rating: 5, description: "The filtered house anthem that made Daft Punk global icons and the vocoder a mainstream instrument. Romanthony's soulful vocal sample soars over an impossibly euphoric groove." },
  { id: 39, trackTitle: "Blue Lines", artist: "Massive Attack", album: "Blue Lines", genre: "Electronic", releaseYear: 1991, duration: "5:15", label: "Wild Bunch Records", format: "CD", country: "United Kingdom", rating: 4, description: "The foundational track of trip-hop, blending hip-hop beats with soul samples and an almost dreamlike atmosphere. This album is widely credited as founding an entire genre." },
  { id: 40, trackTitle: "Strobe", artist: "deadmau5", album: "For Lack of a Better Name", genre: "Electronic", releaseYear: 2009, duration: "10:33", label: "mau5trap", format: "Digital", country: "Canada", rating: 5, description: "A ten-minute progressive house odyssey that builds from ambient textures into a cathartic melodic climax. Joel Zimmermann considers it his finest composition and rarely performs it live." },
  { id: 41, trackTitle: "Levels", artist: "Avicii", album: "Levels EP", genre: "Electronic", releaseYear: 2011, duration: "5:51", label: "PRMD Music", format: "Digital", country: "Sweden", rating: 4, description: "The Etta James sample-driven track that launched EDM into a global phenomenon and made Avicii a household name. The euphoric build-and-drop became the festival EDM template." },
  { id: 42, trackTitle: "Midnight City", artist: "M83", album: "Hurry Up, We're Dreaming", genre: "Electronic", releaseYear: 2011, duration: "4:03", label: "Mute Records", format: "Digital", country: "France", rating: 5, description: "Anthony Gonzalez's synth-pop masterpiece opens with an iconic saxophone riff and builds into a shimmering wall of sound. The track captures the adolescent feeling of a city at night." },
  { id: 43, trackTitle: "Blue (Da Ba Dee)", artist: "Eiffel 65", album: "Europop", genre: "Electronic", releaseYear: 1998, duration: "3:40", label: "Bliss Corporation", format: "CD", country: "Italy", rating: 3, description: "The synth-heavy Eurodance track that became one of the most recognizable songs of the late nineties. Its absurdist lyrics and relentless hook achieved massive airplay across multiple continents." },
  { id: 44, trackTitle: "I Will Always Love You", artist: "Whitney Houston", album: "The Bodyguard", genre: "R&B", releaseYear: 1992, duration: "4:31", label: "Arista Records", format: "CD", country: "United States", rating: 5, description: "Dolly Parton's tender country original is transformed by Houston's vocal power into one of the greatest performances in popular music. The a cappella opening remains breathtaking decades later." },
  { id: 45, trackTitle: "Superstition", artist: "Stevie Wonder", album: "Talking Book", genre: "R&B", releaseYear: 1972, duration: "4:03", label: "Tamla Records", format: "Vinyl", country: "United States", rating: 5, description: "Stevie Wonder plays nearly every instrument on this funk classic, written during a session with Jeff Beck. The clavinet riff and syncopated rhythm section create an irresistible groove." },
  { id: 46, trackTitle: "No Scrubs", artist: "TLC", album: "FanMail", genre: "R&B", releaseYear: 1999, duration: "3:32", label: "LaFace Records", format: "CD", country: "United States", rating: 4, description: "TLC's frank rejection of low-ambition men became a feminist anthem for the late nineties. Kevin Briggs's production captures the futuristic sound TLC had perfectly mastered." },
  { id: 47, trackTitle: "Crazy in Love", artist: "Beyoncé ft. Jay-Z", album: "Dangerously in Love", genre: "R&B", releaseYear: 2003, duration: "3:56", label: "Columbia Records", format: "CD", country: "United States", rating: 5, description: "The horn-driven debut single that announced Beyoncé's solo career with breathtaking confidence. Jay-Z's guest verse and the classic Chi-Lites sample make this an era-defining R&B record." },
  { id: 48, trackTitle: "Ring of Fire", artist: "Johnny Cash", album: "Ring of Fire: The Best of Johnny Cash", genre: "Country", releaseYear: 1963, duration: "2:37", label: "Columbia Records", format: "Vinyl", country: "United States", rating: 5, description: "June Carter Cash wrote this fiery love song about her feelings for Johnny, who recorded it with unconventional Mexican-inspired mariachi brass. A timeless classic of American music." },
  { id: 49, trackTitle: "Friends in Low Places", artist: "Garth Brooks", album: "No Fences", genre: "Country", releaseYear: 1990, duration: "4:18", label: "Capitol Nashville", format: "CD", country: "United States", rating: 4, description: "Garth Brooks's signature song made him a country superstar and appealed to audiences well beyond Nashville. The bar-room singalong became an anthem for anyone who has ever been jilted." },
  { id: 50, trackTitle: "Jolene", artist: "Dolly Parton", album: "Jolene", genre: "Country", releaseYear: 1973, duration: "2:41", label: "RCA Records", format: "Vinyl", country: "United States", rating: 5, description: "One of country music's most emotionally raw songs, written by Parton about a real bank teller she felt threatened by. The urgency of the plea and Parton's extraordinary voice are timeless." },
];

const GENRES: Genre[] = ["Rock", "Pop", "Jazz", "Hip-Hop", "Classical", "Electronic", "R&B", "Country"];
const FORMATS: Format[] = ["CD", "Vinyl", "Digital", "Streaming"];
const MIN_YEAR = 1940;
const MAX_YEAR = 2026;

const GENRE_COLORS: Record<Genre, string> = {
  "Rock": "bg-red-500/15 text-red-400 border-red-500/25",
  "Pop": "bg-pink-500/15 text-pink-400 border-pink-500/25",
  "Jazz": "bg-amber-500/15 text-amber-400 border-amber-500/25",
  "Hip-Hop": "bg-lime-500/15 text-lime-400 border-lime-500/25",
  "Classical": "bg-sky-500/15 text-sky-400 border-sky-500/25",
  "Electronic": "bg-teal-500/15 text-teal-400 border-teal-500/25",
  "R&B": "bg-violet-500/15 text-violet-400 border-violet-500/25",
  "Country": "bg-orange-500/15 text-orange-400 border-orange-500/25",
};

function coverUrl(id: number) {
  return `https://picsum.photos/seed/soundsearch${id}/400/400`;
}

function highlight(text: string, query: string) {
  if (!query.trim()) return <>{text}</>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="bg-teal-400/25 text-teal-300 rounded-sm px-0.5">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

function StarDisplay({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-5 h-5" : "w-3.5 h-3.5";
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`${cls} ${i < rating ? "text-amber-400" : "text-white/15"}`} viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

function GenreBadge({ genre }: { genre: Genre }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${GENRE_COLORS[genre]}`}>
      {genre}
    </span>
  );
}

// ---- Checkbox ----
function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group select-none">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={onChange}
        className={`w-4 h-4 rounded flex-shrink-0 border flex items-center justify-center transition-all ${
          checked ? "bg-primary border-primary" : "border-white/20 group-hover:border-white/40"
        }`}
      >
        {checked && (
          <svg className="w-2.5 h-2.5 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        )}
      </button>
      <span className="text-sm text-foreground/75 group-hover:text-foreground transition-colors">{label}</span>
    </label>
  );
}

// ---- Filters ----
interface Filters {
  genres: Genre[];
  yearMin: number;
  yearMax: number;
  formats: Format[];
  minRating: number;
}

const DEFAULT_FILTERS: Filters = {
  genres: [],
  yearMin: MIN_YEAR,
  yearMax: MAX_YEAR,
  formats: [],
  minRating: 1,
};

function FilterPanel({ filters, onChange }: { filters: Filters; onChange: (f: Filters) => void }) {
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) => onChange({ ...filters, [key]: value });

  const toggleGenre = (g: Genre) => {
    const next = filters.genres.includes(g) ? filters.genres.filter((x) => x !== g) : [...filters.genres, g];
    set("genres", next);
  };

  const toggleFormat = (f: Format) => {
    const next = filters.formats.includes(f) ? filters.formats.filter((x) => x !== f) : [...filters.formats, f];
    set("formats", next);
  };

  return (
    <div className="space-y-7">
      {/* Genre */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">Genre</p>
        <div className="space-y-2.5">
          {GENRES.map((g) => (
            <Checkbox key={g} checked={filters.genres.includes(g)} onChange={() => toggleGenre(g)} label={g} />
          ))}
        </div>
      </div>

      {/* Year Range */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">Release Year</p>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground/80">{filters.yearMin}</span>
            <span className="text-sm font-medium text-foreground/80">{filters.yearMax}</span>
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground w-7 flex-shrink-0">From</span>
              <input
                type="range"
                min={MIN_YEAR}
                max={MAX_YEAR}
                value={filters.yearMin}
                onChange={(e) => set("yearMin", Math.min(parseInt(e.target.value), filters.yearMax))}
                className="flex-1 h-1 accent-[#10D4C0] cursor-pointer"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground w-7 flex-shrink-0">To</span>
              <input
                type="range"
                min={MIN_YEAR}
                max={MAX_YEAR}
                value={filters.yearMax}
                onChange={(e) => set("yearMax", Math.max(parseInt(e.target.value), filters.yearMin))}
                className="flex-1 h-1 accent-[#10D4C0] cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Format */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">Format</p>
        <div className="space-y-2.5">
          {FORMATS.map((f) => (
            <Checkbox key={f} checked={filters.formats.includes(f)} onChange={() => toggleFormat(f)} label={f} />
          ))}
        </div>
      </div>

      {/* Min Rating */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">Min Rating</p>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => set("minRating", filters.minRating === star ? 1 : star)}
              className={`transition-colors ${star <= filters.minRating ? "text-amber-400" : "text-white/20 hover:text-white/40"}`}
              title={`${star} star${star > 1 ? "s" : ""} minimum`}
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </button>
          ))}
        </div>
        {filters.minRating > 1 && (
          <p className="text-xs text-muted-foreground mt-1.5">{filters.minRating}+ stars</p>
        )}
      </div>
    </div>
  );
}

// ---- Song Card ----
function SongCard({ song, query, onClick }: { song: Song; query: string; onClick: () => void }) {
  return (
    <article
      className="bg-card border border-border rounded-xl overflow-hidden cursor-pointer group hover:border-white/20 hover:shadow-xl hover:shadow-black/50 hover:-translate-y-0.5 transition-all duration-200"
      onClick={onClick}
    >
      <div className="relative aspect-square bg-muted overflow-hidden">
        <img
          src={coverUrl(song.id)}
          alt={`${song.trackTitle} by ${song.artist}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute bottom-2 left-2">
          <GenreBadge genre={song.genre} />
        </div>
        <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm rounded-md px-1.5 py-0.5 text-xs text-white/70 font-mono">
          {song.duration}
        </div>
      </div>
      <div className="p-3.5">
        <p className="font-semibold text-sm text-foreground leading-snug truncate" style={{ fontFamily: "Outfit, sans-serif" }}>
          {highlight(song.trackTitle, query)}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5 truncate">
          {highlight(song.artist, query)}
        </p>
        <p className="text-xs text-foreground/40 mt-0.5 truncate">{song.album}</p>
        <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t border-border">
          <StarDisplay rating={song.rating} />
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-foreground/30 uppercase tracking-wide">{song.format}</span>
            <span className="text-foreground/20">·</span>
            <span className="text-xs text-foreground/40">{song.releaseYear}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

// ---- Detail View ----
function DetailView({
  song,
  onBack,
  allSongs,
  onSelect,
}: {
  song: Song;
  onBack: () => void;
  allSongs: Song[];
  onSelect: (id: number) => void;
}) {
  const related = useMemo(
    () => allSongs.filter((s) => s.genre === song.genre && s.id !== song.id).slice(0, 3),
    [song, allSongs]
  );

  const meta: [string, string | number][] = [
    ["Album", song.album],
    ["Artist", song.artist],
    ["Release Year", song.releaseYear],
    ["Duration", song.duration],
    ["Genre", song.genre],
    ["Label", song.label],
    ["Format", song.format],
    ["Country", song.country],
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Nav bar */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to results
          </button>
          <span className="text-border">·</span>
          <span className="text-sm text-foreground/50 truncate">{song.trackTitle}</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Main layout */}
        <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 lg:gap-12">
          {/* Cover art */}
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl overflow-hidden bg-muted aspect-square shadow-2xl shadow-black/60 ring-1 ring-white/5">
              <img
                src={coverUrl(song.id)}
                alt={`${song.trackTitle} cover art`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden md:flex flex-col gap-1.5">
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Rating</p>
              <StarDisplay rating={song.rating} size="md" />
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="mb-3">
              <GenreBadge genre={song.genre} />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>
              {song.trackTitle}
            </h1>
            <p className="text-xl text-primary font-medium mb-1">{song.artist}</p>
            <p className="text-foreground/50 mb-4">{song.album}</p>

            <div className="md:hidden mb-4">
              <StarDisplay rating={song.rating} size="md" />
            </div>

            {/* Metadata table */}
            <div className="bg-card border border-border rounded-xl overflow-hidden mb-4">
              <table className="w-full text-sm">
                <tbody>
                  {meta.map(([label, value], i) => (
                    <tr key={label} className={i < meta.length - 1 ? "border-b border-border" : ""}>
                      <td className="px-4 py-2.5 text-muted-foreground font-medium w-32 align-top">{label}</td>
                      <td className="px-4 py-2.5 text-foreground">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Description */}
            <div className="bg-card border border-border rounded-xl p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">About</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{song.description}</p>
            </div>
          </div>
        </div>

        {/* Related records */}
        {related.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px flex-1 bg-border" />
              <p className="text-sm font-medium text-muted-foreground">More {song.genre}</p>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {related.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelect(s.id)}
                  className="bg-card border border-border rounded-xl overflow-hidden flex gap-3 p-3 hover:border-white/20 hover:shadow-lg hover:shadow-black/30 transition-all text-left group"
                >
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <img
                      src={coverUrl(s.id)}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex flex-col justify-center">
                    <p className="font-semibold text-sm text-foreground truncate" style={{ fontFamily: "Outfit, sans-serif" }}>
                      {s.trackTitle}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">{s.artist}</p>
                    <div className="mt-1">
                      <StarDisplay rating={s.rating} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---- App ----
export default function App() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortOption>("relevance");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const results = useMemo(() => {
    let list = SONGS.filter((song) => {
      if (filters.genres.length > 0 && !filters.genres.includes(song.genre)) return false;
      if (song.releaseYear < filters.yearMin || song.releaseYear > filters.yearMax) return false;
      if (filters.formats.length > 0 && !filters.formats.includes(song.format)) return false;
      if (song.rating < filters.minRating) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const haystack = [song.trackTitle, song.artist, song.album, song.description].join(" ").toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sort === "relevance" && query.trim()) {
      const q = query.toLowerCase();
      const score = (s: Song) =>
        (s.trackTitle.toLowerCase().includes(q) ? 4 : 0) +
        (s.artist.toLowerCase().includes(q) ? 3 : 0) +
        (s.album.toLowerCase().includes(q) ? 2 : 0) +
        (s.description.toLowerCase().includes(q) ? 0.5 : 0);
      list = [...list].sort((a, b) => score(b) - score(a));
    } else if (sort === "newest") {
      list = [...list].sort((a, b) => b.releaseYear - a.releaseYear);
    } else if (sort === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else if (sort === "title") {
      list = [...list].sort((a, b) => a.trackTitle.localeCompare(b.trackTitle));
    }

    return list;
  }, [query, filters, sort]);

  const selectedSong = selectedId !== null ? SONGS.find((s) => s.id === selectedId) ?? null : null;

  const hasActiveFilters =
    filters.genres.length > 0 ||
    filters.formats.length > 0 ||
    filters.yearMin > MIN_YEAR ||
    filters.yearMax < MAX_YEAR ||
    filters.minRating > 1;

  const clearAll = () => {
    setFilters(DEFAULT_FILTERS);
    setQuery("");
  };

  if (selectedSong) {
    return (
      <DetailView
        song={selectedSong}
        onBack={() => setSelectedId(null)}
        allSongs={SONGS}
        onSelect={setSelectedId}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-teal-500/30">
                <Disc3 className="w-4.5 h-4.5 text-primary-foreground" style={{ width: "18px", height: "18px" }} />
              </div>
              <span className="font-bold text-lg tracking-tight hidden sm:block" style={{ fontFamily: "Outfit, sans-serif" }}>
                Sound<span className="text-primary">Search</span>
              </span>
            </div>

            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="search"
                placeholder="Search tracks, artists, albums, descriptions..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-muted border border-border rounded-xl pl-9 pr-9 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary/40 transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Mobile filter button */}
            <button
              type="button"
              className="md:hidden flex items-center gap-1.5 bg-muted border border-border rounded-xl px-3 py-2.5 text-sm text-foreground hover:border-white/20 transition-colors flex-shrink-0"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden xs:inline">Filters</span>
              {hasActiveFilters && <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex gap-6">
          {/* Desktop sidebar */}
          <aside className="hidden md:block w-60 flex-shrink-0">
            <div className="bg-card border border-border rounded-xl p-5 sticky top-[69px]">
              <div className="flex items-center justify-between mb-5">
                <span className="font-semibold text-sm text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>Filters</span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => setFilters(DEFAULT_FILTERS)}
                    className="text-xs text-primary hover:text-primary/70 transition-colors"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <FilterPanel filters={filters} onChange={setFilters} />
            </div>
          </aside>

          {/* Results */}
          <main className="flex-1 min-w-0">
            {/* Count + sort bar */}
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground font-semibold">{results.length}</span>
                {" "}of{" "}
                <span className="text-foreground font-semibold">50</span>
                {" "}records
                {(query || hasActiveFilters) && " match"}
              </p>
              <div className="flex items-center gap-2">
                {(query || hasActiveFilters) && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
                  >
                    <X className="w-3 h-3" />
                    Clear
                  </button>
                )}
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="bg-card border border-border rounded-lg px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary/40 cursor-pointer hover:border-white/20 transition-colors"
                >
                  <option value="relevance">Relevance</option>
                  <option value="newest">Newest first</option>
                  <option value="rating">Highest rated</option>
                  <option value="title">Title A–Z</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {results.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-28 text-center">
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-5">
                  <Music2 className="w-9 h-9 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>
                  No records found
                </h3>
                <p className="text-sm text-muted-foreground mb-6 max-w-xs">
                  Try a different search term or adjust your filters to find more music.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="bg-primary text-primary-foreground px-5 py-2 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-teal-500/20"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                {results.map((song) => (
                  <SongCard
                    key={song.id}
                    song={song}
                    query={query}
                    onClick={() => setSelectedId(song.id)}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile filter bottom sheet */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border rounded-t-2xl max-h-[85vh] flex flex-col">
            {/* Sheet header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border flex-shrink-0">
              <span className="font-bold text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>Filters</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable filters */}
            <div className="overflow-y-auto flex-1 px-5 py-5">
              <FilterPanel filters={filters} onChange={setFilters} />
            </div>

            {/* Sheet footer */}
            <div className="px-5 py-4 border-t border-border flex gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => { setFilters(DEFAULT_FILTERS); setMobileFiltersOpen(false); }}
                className="flex-1 border border-border rounded-xl py-3 text-sm text-foreground hover:bg-muted transition-colors"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 bg-primary text-primary-foreground rounded-xl py-3 text-sm font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-teal-500/20"
              >
                Show {results.length} results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
