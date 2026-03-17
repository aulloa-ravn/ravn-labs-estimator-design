import { Zap, AlertCircle, X, Loader2, ArrowRight } from 'lucide-react'
import type { UserSignInProps } from '@/../product/sections/user-sign-in/types'

export function UserSignIn({
  state,
  branding,
  onSignIn,
  onDismissError,
  onRetry,
}: UserSignInProps) {
  const productName = branding?.productName ?? 'The Estimator'
  const byLine = branding?.byLine ?? 'by Ravn'
  const tagline = branding?.tagline ?? 'AI-powered project estimation that learns from every engagement.'
  const subtitle = branding?.subtitle ?? 'Sign in with your Ravn account to continue.'

  const isLoading = state.status === 'loading'
  const hasError = state.status === 'error' && state.error

  return (
    <div
      className="min-h-screen flex bg-white dark:bg-slate-950"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* ─── Left Brand Panel ─── */}
      <div className="hidden md:flex md:w-[46%] lg:w-[44%] relative overflow-hidden bg-indigo-950 flex-col justify-between p-10 lg:p-14">
        {/* Gradient mesh background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950" />
          {/* Decorative orbs */}
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-violet-600/10 blur-3xl" />
        </div>

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />

        {/* Diagonal accent line */}
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-indigo-400/20 to-transparent" />

        {/* Content */}
        <div className="relative z-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-indigo-300" strokeWidth={2} />
            </div>
            <div>
              <span className="text-lg font-semibold text-white tracking-tight">
                {productName}
              </span>
            </div>
          </div>
        </div>

        {/* Tagline - centered area */}
        <div className="relative z-10 max-w-sm">
          <p className="text-3xl lg:text-[2.5rem] font-semibold text-white leading-[1.15] tracking-tight">
            {tagline}
          </p>

          {/* Accent bar */}
          <div className="mt-8 flex items-center gap-3">
            <div className="h-px w-12 bg-indigo-400/40" />
            <span className="text-sm text-indigo-300/70 font-medium tracking-wide uppercase">
              Estimate smarter
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <p className="text-sm text-indigo-400/50 font-medium">
            {byLine}
          </p>
        </div>
      </div>

      {/* ─── Right Sign-In Panel ─── */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile header */}
        <div className="md:hidden px-6 pt-8 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Zap className="w-4.5 h-4.5 text-white" strokeWidth={2} />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
                {productName}
              </span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">
                {byLine}
              </span>
            </div>
          </div>
        </div>

        {/* Centered sign-in area */}
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-sm">
            {/* Logo (desktop only - mobile has header) */}
            <div className="hidden md:flex items-center gap-2.5 mb-10">
              <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center">
                <Zap className="w-4.5 h-4.5 text-white" strokeWidth={2} />
              </div>
              <span className="text-base font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
                {productName}
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-2xl sm:text-[1.7rem] font-semibold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
              Sign in to {productName}
            </h1>
            <p className="mt-2.5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {subtitle}
            </p>

            {/* Error banner */}
            {hasError && state.error && (
              <div className="mt-6 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/20 p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-red-800 dark:text-red-300">
                      {state.error.message}
                    </p>
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400/80 leading-relaxed">
                      {state.error.description}
                    </p>
                    <button
                      onClick={onRetry}
                      className="mt-3 text-sm font-semibold text-red-700 dark:text-red-300 hover:text-red-800 dark:hover:text-red-200 transition-colors underline underline-offset-2 decoration-red-300 dark:decoration-red-700"
                    >
                      Try again
                    </button>
                  </div>
                  <button
                    onClick={onDismissError}
                    className="p-0.5 text-red-400 dark:text-red-500 hover:text-red-600 dark:hover:text-red-300 transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            )}

            {/* SSO Button */}
            <button
              onClick={onSignIn}
              disabled={isLoading}
              className="mt-8 w-full flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 active:bg-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-150 shadow-sm shadow-indigo-600/20"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2} />
                  <span>Redirecting to SSO…</span>
                </>
              ) : (
                <>
                  <span>Sign in with SSO</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </>
              )}
            </button>

            {/* Divider with help text */}
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed">
                Authentication is managed through your organization's SSO provider via WorkOS.
                Contact a Ravn partner if you need access.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom footer (desktop) */}
        <div className="hidden md:block px-6 pb-6">
          <p className="text-xs text-slate-300 dark:text-slate-700 text-center">
            &copy; {new Date().getFullYear()} Ravn
          </p>
        </div>
      </div>
    </div>
  )
}
