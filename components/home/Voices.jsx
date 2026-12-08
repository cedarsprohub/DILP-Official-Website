import Reveal from '@/components/Reveal';
import { heading2Class, Accent } from '@/components/Heading2';
import Carousel from '@/components/Carousel';

const VOICES = [
  {
    quote:
      'I came in to learn, but I left with more than I expected. It taught me that growth often comes with discomfort, and that sometimes you have to try things you\u2019re not entirely confident about. After my training, I got a job at Cedars Productivity Centre, where my learning began.',
    name: 'Mariam Yakubu',
    track: 'Data Analytics',
    avatar: '/assets/img/voice-mariam-yakubu.webp',
    tone: 'bg-blue-1 text-blue-7',
  },
  {
    quote:
      'I joined to learn Data Analytics, but I gained so much more than technical skills. DILP helped me build my confidence, improve my communication and leadership skills, and come out of my shell. It made me realise that I am capable of more than I thought.',
    name: 'Awhuru Merit',
    track: 'Data Analytics',
    avatar: '/assets/img/voice-awhuru-merit.webp',
    tone: 'bg-surface-soft text-black',
  },
  {
    quote:
      'Before DILP, I struggled to set a clear structure in my business: tracking sales, knowing what sells most, separating profit and expenses. Now a single click answers my questions. My profit has increased greatly, and I have grown in leadership too.',
    name: 'Vivian Geofrey Allison',
    track: 'Data Analytics',
    avatar: '/assets/img/voice-vivian-allison.webp',
    tone: 'bg-blue-1 text-blue-7',
  },
  {
    quote:
      'The leadership class taught me how to leverage networks and relationships for growth. As a front-end developer, it shifted my mindset from just writing code to leading, collaborating and building impactful solutions. The skills have helped me start my own project.',
    name: 'David Chima Ogbu',
    track: 'Front-End Web Development',
    avatar: '/assets/img/voice-david-ogbu.webp',
    tone: 'bg-surface-soft text-black',
  },
];

export default function Voices() {
  return (
    <section className="bg-white" id="voices">
      <div className="shell flex flex-col items-center gap-10 py-20 w760:py-14">
        <Reveal as="h2" className={heading2Class('center')}>
          <span>Testimonials from</span>
          <Accent>DILP Stars</Accent>
        </Reveal>

        <Carousel label="Testimonial" itemNoun="testimonial">
          {VOICES.map((voice) => (
            <figure
              key={voice.name}
              /* The carousel writes an exact pixel width on each slide once it
                 has measured the viewport. This is the same figure in CSS, so
                 the row is already right before that runs. */
              className={`flex min-h-[300px] w-[calc((100%-18px)/2)] flex-none flex-col justify-between gap-6 rounded-2xl p-7 w980:w-full w760:min-h-[280px] ${voice.tone}`}
            >
              <div className="flex flex-col gap-3">
                <span className="font-body text-[60px] leading-[1.2] font-bold tracking-[-1.2px]" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="m-0 flex flex-col gap-3.5 font-alt text-[15px] leading-[1.55]">
                  <p className="m-0">{voice.quote}</p>
                </blockquote>
              </div>

              <figcaption className="flex items-center gap-3">
                {/* Each alumna's own headshot, supplied by the programme. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={voice.avatar}
                  alt=""
                  width="40"
                  height="40"
                  loading="lazy"
                  className="size-10 flex-none rounded-[50%] bg-text-2 object-cover"
                />
                {/* The wrapper carries the smaller size too, so the line box
                    under the name is set by the role, not by the name. */}
                <span className="text-sm font-medium">
                  <strong className="block font-alt text-base font-semibold">{voice.name}</strong>
                  <span className="text-sm font-medium">{voice.track}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
