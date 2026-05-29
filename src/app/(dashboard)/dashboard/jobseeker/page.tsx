'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import {
  Briefcase, Bell, User, LogOut,
  CheckCircle, Clock, XCircle, BookmarkCheck,
  TrendingUp, ChevronRight, Search, Plus,
  MapPin, Zap
} from 'lucide-react'

type Profile = {
  full_name: string
  email: string
  location: string | null
}

type Application = {
  id: string
  status: string
  applied_at: string
  jobs: {
    title: string
    location: string
    job_type: string
    employer_profiles: {
      company_name: string
    }
  }
}

const STATUS_STYLES: Record<string, { color: string; icon: React.ReactNode }> = {
  pending:     { color: 'bg-amber-50 text-amber-700',  icon: <Clock size={11} /> },
  reviewed:    { color: 'bg-blue-50 text-blue-700',    icon: <CheckCircle size={11} /> },
  shortlisted: { color: 'bg-green-50 text-green-700',  icon: <CheckCircle size={11} /> },
  rejected:    { color: 'bg-red-50 text-red-600',      icon: <XCircle size={11} /> },
  hired:       { color: 'bg-green-100 text-green-800', icon: <CheckCircle size={11} /> },
}

const JOB_TYPE_LABEL: Record<string, string> = {
  full_time:   'Full-time',
  part_time:   'Part-time',
  gig:         'Gig',
  internship:  'Internship',
  contract:    'Contract',
}

export default function JobseekerDashboard() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [applications, setApplications] = useState<Application[]>([])
  const [savedCount, setSavedCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }

      setUserId(user.id)

      const { data: prof } = await supabase
        .from('profiles')
        .select('full_name, email, location')
        .eq('id', user.id)
        .single()

      const { data: apps } = await supabase
        .from('applications')
        .select(`
          id, status, applied_at,
          jobs (
            title, location, job_type,
            employer_profiles ( company_name )
          )
        `)
        .eq('jobseeker_id', user.id)
        .order('applied_at', { ascending: false })
        .limit(5)

      const { count } = await supabase
        .from('saved_jobs')
        .select('*', { count: 'exact', head: true })
        .eq('jobseeker_id', user.id)

      setProfile(prof)
      setApplications((apps as unknown as Application[]) ?? [])
      setSavedCount(count ?? 0)
      setLoading(false)
    }
    load()
  }, [router])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const stats = {
    total:       applications.length,
    shortlisted: applications.filter(a => a.status === 'shortlisted' || a.status === 'hired').length,
    pending:     applications.filter(a => a.status === 'pending').length,
    saved:       savedCount,
  }

  const firstName = profile?.full_name?.split(' ')[0] ?? 'there'

  // greeting based on time
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-gray-400">
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse inline-block" />
          Loading your dashboard...
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center justify-between sticky top-0 z-10">
        <Link href="/" className="flex items-center gap-2 text-base font-semibold text-gray-900">
          <span className="w-2.5 h-2.5 rounded-full bg-green-600 inline-block" />
          KaziLink
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-1">
          <Link href="/jobs" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
            <Search size={14} />
            Find Jobs
          </Link>
          <Link href="/dashboard/jobseeker/applications" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
            <Briefcase size={14} />
            Applications
          </Link>
          <Link href="/dashboard/jobseeker/saved" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
            <BookmarkCheck size={14} />
            Saved
          </Link>
        </div>

        <div className="flex items-center gap-1">
          <button className="relative w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors text-gray-400">
            <Bell size={17} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-green-500 rounded-full border-2 border-white" />
          </button>
          <Link
            href="/dashboard/jobseeker/profile"
            className="flex items-center gap-2 ml-1 pl-2 pr-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center text-green-700 text-xs font-semibold">
              {firstName.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm text-gray-700 hidden md:block">{firstName}</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-red-50 hover:text-red-500 transition-colors text-gray-400"
            title="Log out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </nav>

      <div className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">

        {/* GREETING HEADER */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-400 mb-1">{greeting},</p>
            <h1 className="text-3xl font-semibold text-gray-900">{firstName} 👋</h1>
            <p className="text-sm text-gray-400 mt-1.5 flex items-center gap-1">
              {profile?.location
                ? <><MapPin size={13} />{profile.location}</>
                : 'Your job search dashboard'
              }
            </p>
          </div>
          <Link
            href="/jobs"
            className="hidden md:flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            <Search size={14} />
            Browse Jobs
          </Link>
        </div>

        {/* STAT CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Applied', value: stats.total, icon: Briefcase, color: 'text-green-600', bg: 'bg-green-50', link: '/dashboard/jobseeker/applications' },
            { label: 'Shortlisted', value: stats.shortlisted, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50', link: '/dashboard/jobseeker/applications' },
            { label: 'Pending Review', value: stats.pending, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', link: '/dashboard/jobseeker/applications' },
            { label: 'Saved Jobs', value: stats.saved, icon: BookmarkCheck, color: 'text-purple-600', bg: 'bg-purple-50', link: '/dashboard/jobseeker/saved' },
          ].map((s) => (
            <Link
              key={s.label}
              href={s.link}
              className="bg-white border border-gray-100 rounded-xl p-5 hover:border-gray-200 hover:shadow-sm transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-gray-400 font-medium">{s.label}</span>
                <div className={`w-8 h-8 ${s.bg} rounded-lg flex items-center justify-center`}>
                  <s.icon size={15} className={s.color} />
                </div>
              </div>
              <div className="text-3xl font-semibold text-gray-900">{s.value}</div>
              <p className="text-xs text-gray-400 mt-1 group-hover:text-green-600 transition-colors">View details →</p>
            </Link>
          ))}
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* RECENT APPLICATIONS — spans 2 cols */}
          <div className="md:col-span-2 space-y-4">

            <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
                <h2 className="text-sm font-semibold text-gray-900">Recent Applications</h2>
                <Link href="/dashboard/jobseeker/applications" className="text-xs text-green-600 hover:text-green-700 font-medium flex items-center gap-1">
                  View all <ChevronRight size={12} />
                </Link>
              </div>

              {applications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 px-6">
                  <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-4">
                    <Briefcase size={24} className="text-gray-300" />
                  </div>
                  <p className="text-sm font-medium text-gray-900 mb-1">No applications yet</p>
                  <p className="text-xs text-gray-400 text-center mb-4">Start applying to jobs and track all your applications here</p>
                  <Link
                    href="/jobs"
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 transition-colors"
                  >
                    <Search size={13} />
                    Browse open jobs
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {applications.map((app) => {
                    const style = STATUS_STYLES[app.status] ?? STATUS_STYLES.pending
                    const date = new Date(app.applied_at).toLocaleDateString('en-KE', {
                      day: 'numeric', month: 'short'
                    })
                    return (
                      <div key={app.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-lg bg-green-50 border border-green-100 flex items-center justify-center text-green-700 font-semibold text-xs flex-shrink-0">
                            {app.jobs?.employer_profiles?.company_name?.charAt(0) ?? '?'}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">{app.jobs?.title}</p>
                            <p className="text-xs text-gray-400 mt-0.5">
                              {app.jobs?.employer_profiles?.company_name} · {app.jobs?.location}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0 ml-3">
                          <span className="text-xs text-gray-300 hidden md:block">{date}</span>
                          <span className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${style.color}`}>
                            {style.icon}
                            {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* SUGGESTED JOBS BANNER */}
            <div className="bg-green-600 rounded-xl p-6 flex items-center justify-between">
              <div>
                <p className="text-white font-semibold text-base mb-1">Find your next opportunity</p>
                <p className="text-green-100 text-xs">Browse hundreds of verified jobs across Kenya</p>
              </div>
              <Link
                href="/jobs"
                className="flex-shrink-0 flex items-center gap-2 px-4 py-2.5 bg-white text-green-700 rounded-lg text-sm font-medium hover:bg-green-50 transition-colors"
              >
                <Zap size={14} />
                Browse now
              </Link>
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">

            {/* PROFILE CARD */}
            <div className="bg-white border border-gray-100 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-700 text-lg font-semibold">
                  {firstName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-gray-900 truncate">{profile?.full_name}</p>
                  <p className="text-xs text-gray-400 truncate">{profile?.email}</p>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-500 font-medium">Profile strength</span>
                  <span className="text-green-600 font-semibold">40%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full transition-all" style={{ width: '40%' }} />
                </div>
              </div>

              <Link
                href="/dashboard/jobseeker/profile"
                className="flex items-center justify-between w-full px-3 py-2.5 bg-gray-50 rounded-lg text-xs text-gray-600 font-medium hover:bg-green-50 hover:text-green-700 transition-colors mt-3"
              >
                <span>Complete your profile</span>
                <ChevronRight size={13} />
              </Link>
            </div>

            {/* QUICK ACTIONS */}
            <div className="bg-white border border-gray-100 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-gray-900 mb-3">Quick actions</h2>
              <div className="space-y-1">
                {[
                  { href: '/jobs', icon: Search, label: 'Browse open jobs' },
                  { href: '/dashboard/jobseeker/profile', icon: User, label: 'Edit your profile' },
                  { href: '/dashboard/jobseeker/saved', icon: BookmarkCheck, label: 'Saved jobs' },
                  { href: '/dashboard/jobseeker/applications', icon: Briefcase, label: 'All applications' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <item.icon size={14} className="text-gray-400 group-hover:text-green-600 transition-colors" />
                      <span className="text-sm text-gray-700 group-hover:text-gray-900">{item.label}</span>
                    </div>
                    <ChevronRight size={13} className="text-gray-300 group-hover:text-gray-400" />
                  </Link>
                ))}
              </div>
            </div>

            {/* SKILL VERIFICATION CTA */}
            <div className="bg-white border border-gray-100 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 bg-amber-50 rounded-lg flex items-center justify-center">
                  <Zap size={13} className="text-amber-600" />
                </div>
                <h2 className="text-sm font-semibold text-gray-900">Verify your skills</h2>
              </div>
              <p className="text-xs text-gray-400 mb-3 leading-relaxed">
                Verified badges make you 3× more likely to get shortlisted by employers.
              </p>
              <Link
                href="/dashboard/jobseeker/profile"
                className="flex items-center justify-center gap-2 w-full py-2.5 border border-green-600 text-green-700 rounded-lg text-xs font-medium hover:bg-green-50 transition-colors"
              >
                <Plus size={13} />
                Add & verify skills
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* MOBILE BOTTOM NAV */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex items-center justify-around">
        {[
          { href: '/dashboard/jobseeker', icon: TrendingUp, label: 'Home' },
          { href: '/jobs', icon: Search, label: 'Jobs' },
          { href: '/dashboard/jobseeker/applications', icon: Briefcase, label: 'Applied' },
          { href: '/dashboard/jobseeker/saved', icon: BookmarkCheck, label: 'Saved' },
          { href: '/dashboard/jobseeker/profile', icon: User, label: 'Profile' },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-green-600 transition-colors"
          >
            <item.icon size={20} />
            <span className="text-xs">{item.label}</span>
          </Link>
        ))}
      </div>

    </div>
  )
}