import Link from 'next/link'
import { Briefcase, CheckCircle, Zap, LayoutGrid, UserCheck } from 'lucide-react'

const SAMPLE_JOBS = [
  {
    id: '1',
    initials: 'ST',
    title: 'Frontend Developer',
    company: 'Safaritech Ltd',
    location: 'Nairobi',
    type: 'Full-time',
    remote: true,
    salaryMin: 80000,
    salaryMax: 120000,
    salaryUnit: 'mo',
    salaryNote: '',
  },
  {
    id: '2',
    initials: 'MK',
    title: 'Delivery Rider',
    company: 'MkononiApp',
    location: 'Nairobi',
    type: 'Gig',
    remote: false,
    salaryMin: 600,
    salaryMax: 1200,
    salaryUnit: 'day',
    salaryNote: '',
  },
  {
    id: '3',
    initials: 'VF',
    title: 'Sales Executive',
    company: 'Volta Finance',
    location: 'Westlands',
    type: 'Full-time',
    remote: false,
    salaryMin: 45000,
    salaryMax: 0,
    salaryUnit: 'mo',
    salaryNote: ' + commission',
  },
]

const HOW_IT_WORKS = [
  {
    icon: UserCheck,
    title: 'Verify your skills',
    desc: 'Take short in-app assessments. Earn verified badges employers can trust — no fake CVs.',
  },
  {
    icon: Briefcase,
    title: 'Browse jobs & gigs',
    desc: 'Full-time roles, part-time work, and casual gigs. Filter by type, location, and salary.',
  },
  {
    icon: LayoutGrid,
    title: 'Build your portfolio',
    desc: 'Show your actual work — even with no formal job history yet.',
  },
  {
    icon: Zap,
    title: 'Apply in seconds',
    desc: 'One-tap apply with your KaziLink profile. Track every application in one dashboard.',
  },
]

const SEEKER_FEATURES = [
  'Skill verification badges',
  'Portfolio & project showcase',
  'Track all your applications',
  'Gigs + full-time + internships',
]

const EMPLOYER_FEATURES = [
  'Post jobs in under 5 minutes',
  'Browse verified talent pool',
  'Shortlist & manage pipeline',
  'Filter by skill verification',
]

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
          <span className="w-2.5 h-2.5 rounded-full bg-green-600 inline-block" />
          KaziLink
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-500">
          <Link href="/jobs" className="hover:text-gray-900 transition-colors">Find Jobs</Link>
          <Link href="#how-it-works" className="hover:text-gray-900 transition-colors">How it Works</Link>
          <Link href="#for-employers" className="hover:text-gray-900 transition-colors">For Employers</Link>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="text-sm px-4 py-2 rounded-lg border border-green-600 text-green-700 hover:bg-green-50 transition-colors"
          >
            Log In
          </Link>
          <Link
            href="/register"
            className="text-sm px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="text-center px-6 pt-16 pb-12 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 border border-green-200 px-4 py-1.5 rounded-full text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
          Built for Kenya&apos;s workforce
        </div>
        <h1 className="text-5xl font-semibold leading-tight mb-5 text-gray-900">
          Find <span className="text-green-600">verified talent</span>.
          <br />
          Land your next opportunity.
        </h1>
        <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-lg mx-auto">
          KaziLink connects Kenya&apos;s youth with employers through verified skills,
          not just CVs. Whether you&apos;re hiring or hustling, this is your platform.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link
            href="/register?role=jobseeker"
            className="px-6 py-3 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            I&apos;m looking for work →
          </Link>
          <Link
            href="/register?role=employer"
            className="px-6 py-3 border border-green-600 text-green-700 rounded-lg text-sm font-medium hover:bg-green-50 transition-colors"
          >
            I&apos;m hiring talent →
          </Link>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="grid grid-cols-3 max-w-2xl mx-auto border border-gray-100 rounded-xl overflow-hidden divide-x divide-gray-100 mb-16">
        {[
          { num: '1M+', label: 'Youth enter job market yearly' },
          { num: '67%', label: 'Youth unemployment rate' },
          { num: '74%', label: 'Employers report talent shortage' },
        ].map((s) => (
          <div key={s.label} className="py-6 text-center bg-white">
            <div className="text-3xl font-semibold text-green-600">{s.num}</div>
            <div className="text-xs text-gray-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* JOB LISTINGS PREVIEW */}
      <section className="max-w-4xl mx-auto px-6 mb-16">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-green-600 mb-1">
              Live opportunities
            </p>
            <h2 className="text-2xl font-semibold text-gray-900">Latest jobs &amp; gigs</h2>
          </div>
          <Link href="/jobs" className="text-sm text-green-600 hover:text-green-700 font-medium">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SAMPLE_JOBS.map((job) => (
            <Link
              key={job.id}
              href={`/jobs/${job.id}`}
              className="block p-5 border border-gray-100 rounded-xl hover:border-green-200 hover:-translate-y-0.5 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-green-50 border border-green-100 flex items-center justify-center text-green-700 font-semibold text-sm mb-3">
                {job.initials}
              </div>
              <p className="font-medium text-sm text-gray-900 mb-0.5">{job.title}</p>
              <p className="text-xs text-gray-400 mb-3">{job.company} · {job.location}</p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                  job.type === 'Gig' ? 'bg-amber-50 text-amber-700' : 'bg-green-50 text-green-700'
                }`}>
                  {job.type}
                </span>
                {job.remote && (
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-500">
                    Remote OK
                  </span>
                )}
              </div>
              <p className="text-xs font-medium text-green-700">
                KES {job.salaryMin.toLocaleString()}
                {job.salaryMax ? ` – ${job.salaryMax.toLocaleString()}` : ''}
                /{job.salaryUnit}{job.salaryNote}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="max-w-4xl mx-auto px-6 mb-16">
        <p className="text-xs font-medium uppercase tracking-widest text-green-600 mb-1">
          How it works
        </p>
        <h2 className="text-2xl font-semibold text-gray-900 mb-1">Built differently, for a reason</h2>
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          No more unverified CVs. No more ghosting. KaziLink adds a trust layer that works for both sides.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.title} className="bg-gray-50 rounded-xl p-5">
              <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                <item.icon className="text-green-600" size={18} />
              </div>
              <p className="font-medium text-sm text-gray-900 mb-1">{item.title}</p>
              <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ROLE SPLIT CTA */}
      <section id="for-employers" className="max-w-4xl mx-auto px-6 mb-20">
        <p className="text-xs font-medium uppercase tracking-widest text-green-600 mb-1">
          Who is it for?
        </p>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Two sides. One platform.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Job Seeker */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <p className="text-xs font-medium uppercase tracking-widest text-green-600 mb-2">
              Job Seekers
            </p>
            <h3 className="font-semibold text-gray-900 mb-2">
              Your skills speak louder than your CV
            </h3>
            <p className="text-xs text-gray-500 mb-4 leading-relaxed">
              Create a verified profile, showcase your work, and connect with employers
              who value what you can actually do.
            </p>
            <ul className="space-y-2 mb-5">
              {SEEKER_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/register?role=jobseeker"
              className="block w-full text-center py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
            >
              Create your profile →
            </Link>
          </div>

          {/* Employer */}
          <div className="bg-white border border-gray-100 rounded-xl p-6">
            <p className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-2">
              Employers
            </p>
            <h3 className="font-semibold text-gray-900 mb-2">Hire talent you can trust</h3>
            <p className="text-xs text-gray-500 mb-4 leading-relaxed">
              Post jobs, browse pre-verified candidates, and manage your entire
              hiring pipeline from one simple dashboard.
            </p>
            <ul className="space-y-2 mb-5">
              {EMPLOYER_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                  <CheckCircle className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/register?role=employer"
              className="block w-full text-center py-2.5 border border-green-600 text-green-700 rounded-lg text-sm font-medium hover:bg-green-50 transition-colors"
            >
              Post your first job →
            </Link>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-400">
        <p className="font-medium text-gray-600 text-sm mb-1">
          KaziLink · Kenya&apos;s Verified Talent Platform
        </p>
        <p>Connecting youth to opportunity — one verified skill at a time.</p>
      </footer>

    </main>
  )
}