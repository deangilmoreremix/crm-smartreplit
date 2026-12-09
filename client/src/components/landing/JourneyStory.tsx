import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  UserPlus,
  FolderOpen,
  Target,
  CalendarCheck,
  KanbanSquare,
  BadgeCheck,
  HeartHandshake,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Step = { icon: LucideIcon; title: string; body: string; to: string; cta: string };

// Every step maps to a shipped SmartCRM module; no figures or outcomes are claimed.
const STEPS: Step[] = [
  {
    icon: UserPlus,
    title: 'Capture a prospect',
    body: 'Add contacts one at a time or bring in a whole list with bulk import.',
    to: '/features/contacts',
    cta: 'Contact management',
  },
  {
    icon: FolderOpen,
    title: 'Organize contact information',
    body: 'Keep profile details, custom fields and activity history together on one record.',
    to: '/features/contacts',
    cta: 'Contact profiles',
  },
  {
    icon: Target,
    title: 'Qualify the opportunity',
    body: 'AI enrichment and lead scoring help you decide who deserves your time first.',
    to: '/features/ai-tools',
    cta: 'AI tools',
  },
  {
    icon: CalendarCheck,
    title: 'Manage follow-up',
    body: 'Tasks, appointments and the communication hub keep the next step visible.',
    to: '/features/communication',
    cta: 'Communication',
  },
  {
    icon: KanbanSquare,
    title: 'Progress the deal',
    body: 'Move deals through your pipeline stages with drag and drop.',
    to: '/features/pipeline',
    cta: 'Sales pipeline',
  },
  {
    icon: BadgeCheck,
    title: 'Convert the prospect',
    body: 'Close the deal and invoice the customer without leaving SmartCRM.',
    to: '/features',
    cta: 'All features',
  },
  {
    icon: HeartHandshake,
    title: 'Maintain the relationship',
    body: 'Keep conversations, appointments and reporting around every customer.',
    to: '/features/analytics',
    cta: 'Analytics',
  },
];

export default function JourneyStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Content is always visible; GSAP only adds emphasis. With reduced motion we skip it entirely.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-step]', root.current);
        const fill = root.current?.querySelector<HTMLElement>('[data-rail-fill]');

        if (fill) {
          gsap.fromTo(
            fill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '[data-steps]',
                start: 'top 60%',
                end: 'bottom 60%',
                scrub: 0.4,
              },
            }
          );
        }

        cards.forEach((card) => {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 65%',
            end: 'bottom 45%',
            onToggle: (self) => card.setAttribute('data-active', String(self.isActive)),
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="journey"
      aria-labelledby="journey-heading"
      className="py-20 bg-slate-50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 id="journey-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            From first contact to long-term customer
          </h2>
          <p className="text-lg text-gray-700">
            One workspace for each stage of the sales relationship.
          </p>
        </div>

        <div data-steps className="relative max-w-3xl mx-auto">
          {/* Progress rail: transform-only fill driven by scroll position */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-2 bottom-2 w-0.5 bg-slate-200 rounded-full"
          >
            <div
              data-rail-fill
              className="h-full w-full origin-top rounded-full bg-blue-600"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>

          <ol className="space-y-6">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                data-step
                data-active="false"
                className="group relative pl-16 data-[active=true]:[&>div]:border-blue-600 data-[active=true]:[&>div]:shadow-md data-[active=true]:[&>span]:bg-blue-600 data-[active=true]:[&>span]:text-white"
              >
                <span className="absolute left-0 top-4 flex h-10 w-10 items-center justify-center rounded-full border-2 border-blue-600 bg-white text-blue-700 font-semibold transition-colors duration-200">
                  {i + 1}
                </span>
                <div className="rounded-xl border border-slate-200 bg-white p-6 transition-[border-color,box-shadow] duration-200">
                  <div className="flex items-start gap-4">
                    <step.icon className="h-6 w-6 shrink-0 text-blue-700" aria-hidden="true" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                      <p className="mt-1 text-gray-700">{step.body}</p>
                      <Link
                        to={step.to}
                        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-blue-600"
                      >
                        {step.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
