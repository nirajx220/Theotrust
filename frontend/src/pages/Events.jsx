import {
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  HeartHandshake,
  MapPinned,
  Mountain,
  Trophy,
} from 'lucide-react';

const donationUrl = 'https://jonathansoar.muchloved.com';

const richardProgress = [
  ['26/10/25', '13.3m'], ['02/11/25', '23.1m'], ['09/11/25', '34.2m'], ['16/11/25', '46.5m'],
  ['23/11/25', '57.5m'], ['30/11/25', '67.8m'], ['07/12/25', '80.2m'], ['14/12/25', '91.9m'],
  ['21/12/25', '105.1m'], ['28/12/25', '120.7m'], ['04/01/26', '135.6m'], ['11/01/26', '145.2m'],
  ['18/01/26', '159.1m'], ['25/01/26', '167.3m'], ['01/02/26', '178.9m'], ['08/02/26', '189.3m'],
  ['15/02/26', '201.1m'], ['22/02/26', '213.0m'], ['01/03/26', '223.3m'], ['08/03/26', '235.4m'],
  ['15/03/26', '247.8m'], ['22/03/26', '260.6m'], ['29/03/26', '272.7m'], ['05/04/26', '282.1m'],
  ['12/04/26', '291.8m'], ['19/04/26', '298.4m'], ['26/04/26', '307.6m'], ['03/05/26', 'Injury'],
  ['10/05/26', '308.9m'], ['17/05/26', '313.7m'], ['24/05/26', '323.7m'], ['31/05/26', '333.4m'],
  ['14/06/26', '341.5m'],
];

const jamesProgress = [
  ['Sun 9th November', '10.4km', '90km'], ['Sun 16th November', '10.8km', '31.3km'],
  ['Sun 23rd November', '10.1km', '23.7km'], ['Sun 30th November', '10.3km', '21.3km'],
  ['Sun 4th January 2026', 'injured!', 'injured!'], ['Sun 11th January', '12.7km', '24.8km'],
  ['Sun 18th January', '10.7km', '21.4km'], ['Sun 25th January', '11.1km', '20.5km'],
  ['Sun 1st February', '12.2km', '27.3km'], ['Sun 8th February', '10.7km', '21.8km'],
  ['Sun 15th February', '11.4km', '28.7km'], ['Sun 22nd February', 'poorly :((', 'poorly :(('],
  ['Sun 1st March', '11.3km', '24.5km'], ['Sun 8th March', '11.8km', '56.14km'],
  ['Sun 15th March', '12.4km', '21.7km'], ['Sun 22nd March', '10.5km', '28km'],
  ['Sun 29th March', '11.4km', '27.2km'], ['Sun 5th April', '13.5km', '24.2km'],
  ['Sun 12th April', '11.1km', '26.4km'], ['Sun 19th April', '10.7km', '23.1km'],
  ['Sun 26th April', '11.4km', '26.8km'], ['Sun 3rd May', '14.6km', '24.6km'],
];

const ImageTile = ({ src, alt, className = '' }) => (
  <div className={`overflow-hidden rounded-lg bg-emerald-50 shadow-sm ring-1 ring-emerald-900/10 ${className}`}>
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover"
      onError={(event) => {
        event.currentTarget.style.display = 'none';
        event.currentTarget.parentElement.classList.add('grid', 'place-items-center', 'min-h-48');
        event.currentTarget.parentElement.innerHTML = `<span class="px-5 text-center text-sm font-semibold text-emerald-900">${alt}</span>`;
      }}
    />
  </div>
);

const LinkButton = ({ children, href = donationUrl }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-red-700"
  >
    {children}
    <ExternalLink className="h-4 w-4" />
  </a>
);

const Events = () => {
  return (
    <main className="min-h-screen bg-[#d9f2df] text-slate-800">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center">
            <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-emerald-100">
              <HeartHandshake className="h-4 w-4" />
              Fundraising for Jonathan Soar
            </p>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
              Standing with Jonathan in the fight against Motor Neurone Disease
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">
              In October 2025, three trustees undertook fundraising activities to support our close friend and honorary
              treasurer, Jonathan Soar, as he bravely faces Motor Neurone Disease (MND), for which there is no known cure.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton>Donate on MuchLoved</LinkButton>
              <a href="#timeline" className="inline-flex items-center rounded-full border border-white/30 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">
                View the timeline
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <ImageTile src="/fundraising/richard-patterdale.jpg" alt="Richard Theobald at Patterdale" className="col-span-2 aspect-[16/9]" />
            <ImageTile src="/fundraising/james-archer-bridge.jpg" alt="James Archer during his challenge" className="aspect-square" />
            <ImageTile src="/fundraising/natalie-layla-finish.jpg" alt="Natalie and Layla at the finish line" className="aspect-square" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            ['Trustees taking part', 'James Archer, David Wynne and Richard Theobald'],
            ['Funds passed to', 'Motor Neurone Disease Association via Jonathan’s MND page'],
            ['Dedicated giving page', 'jonathansoar.muchloved.com'],
          ].map(([title, value]) => (
            <div key={title} className="rounded-lg bg-white/80 p-6 shadow-sm ring-1 ring-emerald-900/10">
              <p className="text-sm font-bold uppercase tracking-wider text-emerald-800">{title}</p>
              <p className="mt-3 text-xl font-semibold text-slate-900">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="timeline" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-3">
          <CalendarDays className="h-7 w-7 text-emerald-800" />
          <h2 className="text-3xl font-bold text-slate-950">Fundraising Timeline</h2>
        </div>

        <div className="space-y-10">
          <article className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-emerald-900/10 lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-emerald-800">October 2025 to June 2026</p>
                <h3 className="mt-2 text-3xl font-bold text-slate-950">Trustee Richard Theobald</h3>
                <p className="mt-4 text-lg leading-8">
                  Richard completed a sponsored walk for Jonathan, aiming to walk as far as possible before and after his
                  87th birthday with the help of his Trionic Walker. The challenge took him through winter weather and
                  uneven Lake District ground.
                </p>
                <blockquote className="mt-5 border-l-4 border-emerald-700 pl-4 text-lg font-medium text-slate-700">
                  Out in all the finest Lake District weather!
                </blockquote>
                <div className="mt-6 flex items-center gap-3 text-sm font-bold text-emerald-900">
                  <Mountain className="h-5 w-5" />
                  Final recorded distance: 341.5 miles
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <ImageTile src="/fundraising/richard-lake-district.jpg" alt="Richard on a Lake District path" className="aspect-[4/5]" />
                <ImageTile src="/fundraising/richard-patterdale.jpg" alt="Richard at Patterdale" className="aspect-[4/5]" />
                <ImageTile src="/fundraising/richard-road-walk.jpg" alt="Richard walking beside the road" className="aspect-[4/5]" />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">
              {richardProgress.map(([date, miles]) => (
                <div key={date} className="rounded-md border border-emerald-900/15 bg-emerald-50 p-3 text-center">
                  <p className="text-sm font-bold text-slate-900">{date}</p>
                  <p className="mt-1 text-lg text-slate-700">{miles}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-emerald-900/10 lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <ImageTile src="/fundraising/james-archer-bridge.jpg" alt="James Archer during his Lisbon challenge" className="min-h-96" />
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-emerald-800">Challenge completed after six months</p>
                <h3 className="mt-2 text-3xl font-bold text-slate-950">Trustee James Archer</h3>
                <p className="mt-4 text-lg leading-8">
                  James committed to a six month winter challenge, running at least 10km per week and cycling at least
                  20km per week while based in Lisbon, Portugal. His regular updates helped supporters follow every step
                  and every kilometre.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-emerald-50 p-5">
                    <p className="text-sm font-bold uppercase text-emerald-800">Total run</p>
                    <p className="mt-1 text-3xl font-bold">229.0km</p>
                  </div>
                  <div className="rounded-lg bg-emerald-50 p-5">
                    <p className="text-sm font-bold uppercase text-emerald-800">Total cycled</p>
                    <p className="mt-1 text-3xl font-bold">593.4km</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 overflow-hidden rounded-lg border border-emerald-900/20">
              <div className="grid grid-cols-3 bg-emerald-900 text-sm font-bold uppercase tracking-wide text-white">
                <div className="p-3">End of week</div>
                <div className="p-3 text-center">Run</div>
                <div className="p-3 text-center">Cycled</div>
              </div>
              {jamesProgress.map(([week, run, cycled]) => (
                <div key={week} className="grid grid-cols-3 border-t border-emerald-900/15 bg-emerald-50/70 text-sm sm:text-base">
                  <div className="p-3">{week}</div>
                  <div className="p-3 text-center">{run}</div>
                  <div className="p-3 text-center">{cycled}</div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-emerald-900/10 lg:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-800">January and February 2026</p>
            <h3 className="mt-2 text-3xl font-bold text-slate-950">Callooh Callay Group</h3>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              <ImageTile src="/fundraising/callooh-callay-bar.jpg" alt="Callooh Callay bar interior" className="aspect-[4/3]" />
              <ImageTile src="/fundraising/callooh-callay-donation.jpg" alt="Callooh Callay donation total of 500 pounds" className="aspect-[4/3]" />
              <ImageTile src="/fundraising/callooh-callay-lounge.jpg" alt="Callooh Callay lounge seating" className="aspect-[4/3]" />
            </div>
            <p className="mt-6 text-lg leading-8">
              Callooh Callay Group teamed up again with Three Spirit non-alcoholic spirit brand to support Motor Neurone
              Disease research via Theo Trust. We are delighted and thankful to Callooh Callay Group, and in particular
              Richard Wynne, for raising a fantastic sum for Jonathan Soar and MND. £500 has been passed on to the MND
              Association via Jonathan’s MND page.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton>Support Jonathan’s page</LinkButton>
              <a href="https://calloohcallaybar.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-emerald-900/20 px-5 py-3 text-sm font-bold text-emerald-950 hover:bg-emerald-50">
                Visit Callooh Callay
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </article>

          <article className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-emerald-900/10 lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <ImageTile src="/fundraising/natalie-layla-finish.jpg" alt="Natalie and Layla completed their challenge" className="min-h-96" />
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-900">
                  <CheckCircle2 className="h-4 w-4" />
                  Fundraiser completed
                </p>
                <h3 className="mt-4 text-3xl font-bold text-slate-950">Congratulations Natalie and Layla</h3>
                <p className="mt-4 text-lg leading-8">
                  David’s daughter Natalie and granddaughter Layla, based in Sydney, tackled the Central Coast Half
                  Marathon towards the end of November. Natalie ran the half marathon and Layla, aged 8, ran 5k to help
                  raise funds for MND.
                </p>
                <p className="mt-4 text-lg leading-8">
                  Natalie and Layla completed the half marathon and 5km challenge, with all money raised forwarded to MND.
                </p>
                <div className="mt-6 flex items-center gap-3 text-sm font-bold text-emerald-900">
                  <Trophy className="h-5 w-5" />
                  Completed at the Central Coast event
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-slate-950 px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-emerald-200">
              <MapPinned className="h-4 w-4" />
              Every mile, kilometre and donation matters
            </p>
            <h2 className="mt-3 text-3xl font-bold">Support Jonathan Soar’s Fightback Fund</h2>
          </div>
          <LinkButton>Donate now</LinkButton>
        </div>
      </section>
    </main>
  );
};

export default Events;
