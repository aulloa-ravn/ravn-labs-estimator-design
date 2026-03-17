import { useState } from 'react'
import data from '@/../product/sections/user-sign-in/data.json'
import type { SignInState } from '@/../product/sections/user-sign-in/types'
import { UserSignIn } from './components/UserSignIn'

export default function UserSignInPreview() {
  const [state, setState] = useState<SignInState>(data.defaultState as SignInState)

  const handleSignIn = () => {
    setState(data.loadingState as SignInState)
    // Simulate SSO redirect delay, then show error for demo purposes
    setTimeout(() => {
      setState(data.errorStates[0] as SignInState)
    }, 2000)
  }

  const handleDismissError = () => {
    setState(data.defaultState as SignInState)
  }

  const handleRetry = () => {
    setState(data.defaultState as SignInState)
  }

  return (
    <UserSignIn
      state={state}
      branding={data.branding}
      onSignIn={handleSignIn}
      onDismissError={handleDismissError}
      onRetry={handleRetry}
    />
  )
}
