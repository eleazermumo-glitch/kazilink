'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Briefcase, User, Eye, EyeOff } from 'lucide-react'

type Role = 'jobseeker' | 'employer'

function RegisterForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const defaultRole = (searchParams.get('role') as Role) ?? null

  const [step, setStep] = useState<'role' | 'details'>(defaultRole ? 'details' : 'role')
  const [role, setRole] = useState<Role | null>(defaultRole)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
    phone: '',
    company_name: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!role) return
    setLoading(true)
    setError(null)

    try {
      const supabase = createClient()

      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: { data: { full_name: form.full_name, role } },
      })

      if (authError) throw authError
      if (!authData.user) throw new Error('No user returned')

      if (authData.session) {
        await supabase.auth.setSession(authData.session)
      }

      const userId = authData.user.id

      const { error: profileError } = await supabase.from('profiles').insert({
        id: userId,
        role,
        full_name: form.full_name,
        email: form.email,
        phone: form.phone || null,
      })

      if (profileError) throw profileError

      if (role === 'jobseeker') {
        const { error: e } = await supabase
          .from('jobseeker_profiles')
          .insert({ id: userId })
        if (e) throw e
      } else {
        const { error: e } = await supabase
          .from('employer_profiles')
          .insert({ id: userId, company_name: form.company_name })
        if (e) throw e
      }

      router.push(role === 'jobseeker' ? '/dashboard/jobseeker' : '/dashboard/employer')

    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">

      {step === 'role' && (
        <>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Create your account</h1>
          <p className="text-sm text-gray-400 mb-6">First, tell us how you&apos;ll be using KaziLink.</p>
          <div className="space-y-3">
            <button
              onClick={() => { setRole('jobseeker'); setStep('details') }}
              className="w-full flex items-start gap-4 p-4 border border-gray-100 rounded-xl hover:border-green-300 hover:bg-green-50 text-left transition-all group"
            >
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
                <User className="w-5 h-5 text-green-700" />
              </div>
              <div>
                <p className="font-medium text-sm text-gray-900 mb-0.5">I&apos;m looking for work</p>
                <p className="text-xs text-gray-400">Create a verified profile, showcase skills, and apply for jobs & gigs</p>
              </div>
            </button>

            <button
              onClick={() => { setRole('employer'); setStep('details') }}
              className="w-full flex items-start gap-4 p-4 border border-gray-100 rounded-xl hover:border-green-300 hover:bg-green-50 text-left transition-all group"
            >
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
                <Briefcase className="w-5 h-5 text-gray-600 group-hover:text-green-700 transition-colors" />
              </div>
              <div>
                <p className="font-medium text-sm text-gray-900 mb-0.5">I&apos;m hiring talent</p>
                <p className="text-xs text-gray-400">Post jobs, find verified candidates, and manage your hiring pipeline</p>
              </div>
            </button>
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-green-600 font-medium hover:underline">Log in</Link>
          </p>
        </>
      )}

      {step === 'details' && role && (
        <>
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setStep('role')}
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              ← Back
            </button>
            <div className="flex-1">
              <h1 className="text-xl font-semibold text-gray-900">
                {role === 'jobseeker' ? 'Create your profile' : 'Set up your company'}
              </h1>
              <p className="text-xs text-gray-400 mt-0.5">
                Registering as a{' '}
                <span className="text-green-600 font-medium">
                  {role === 'jobseeker' ? 'Job Seeker' : 'Employer'}
                </span>
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg text-xs text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Full Name</label>
              <input
                name="full_name"
                type="text"
                required
                value={form.full_name}
                onChange={handleChange}
                placeholder="e.g. Amina Wanjiku"
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100 transition-all"
              />
            </div>

            {role === 'employer' && (
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Company Name</label>
                <input
                  name="company_name"
                  type="text"
                  required
                  value={form.company_name}
                  onChange={handleChange}
                  placeholder="e.g. Safaritech Ltd"
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100 transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Email Address</label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="amina@example.com"
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Phone <span className="text-gray-300 font-normal">(optional)</span>
              </label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+254 7XX XXX XXX"
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Password</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="At least 8 characters"
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 pr-10 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors mt-2"
            >
              {loading ? 'Creating account...' : 'Create Account →'}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-5">
            Already have an account?{' '}
            <Link href="/login" className="text-green-600 font-medium hover:underline">Log in</Link>
          </p>
        </>
      )}
    </div>
  )
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">
      <Link href="/" className="flex items-center gap-2 mb-8 text-lg font-semibold text-gray-900">
        <span className="w-2.5 h-2.5 rounded-full bg-green-600 inline-block" />
        KaziLink
      </Link>

      <Suspense fallback={
        <div className="w-full max-w-md bg-white rounded-2xl border border-gray-100 p-8 shadow-sm text-center text-sm text-gray-400">
          Loading...
        </div>
      }>
        <RegisterForm />
      </Suspense>

      <p className="text-xs text-gray-300 mt-6 text-center max-w-xs">
        By creating an account you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  )
}