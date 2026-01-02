import RegisterForm from '@/components/auth/RegisterForm'
import Link from 'next/link'

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <h1 className="text-3xl font-bold text-primary-500">Investment Tracker</h1>
          </Link>
          <p className="text-slate-400 mt-2">Create your account</p>
        </div>

        <div className="bg-background-secondary border border-slate-700 rounded-xl p-8">
          <RegisterForm />
        </div>
      </div>
    </div>
  )
}
