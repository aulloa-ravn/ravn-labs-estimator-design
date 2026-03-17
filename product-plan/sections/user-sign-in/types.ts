/** Current status of the sign-in page */
export type SignInStatus = 'idle' | 'loading' | 'error'

/** Error codes returned from SSO authentication */
export type SignInErrorCode = 'sso_failed' | 'unauthorized' | 'session_expired' | 'network_error'

// --- Data Interfaces ---

export interface SignInError {
  code: SignInErrorCode
  message: string
  description: string
}

export interface SignInState {
  status: SignInStatus
  error: SignInError | null
}

export interface Branding {
  productName: string
  byLine: string
  tagline: string
  subtitle: string
}

// --- Component Props ---

export interface UserSignInProps {
  /** Current sign-in page state (idle, loading, or error) */
  state: SignInState
  /** Branding content for the page */
  branding?: Branding

  // --- Callbacks ---

  /** Called when the user clicks "Sign in with SSO" */
  onSignIn?: () => void
  /** Called when the user dismisses an error message */
  onDismissError?: () => void
  /** Called when the user clicks "Try Again" after an error */
  onRetry?: () => void
}
