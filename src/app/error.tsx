'use client'
 
import { useEffect } from 'react'
import PageWrapper from './(components)/Functional/Wrappers/PageWrapper'
import Button from './(components)/UI/atoms/Button/Button'
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])
 
  return (
    <PageWrapper style={{margin: '10vh 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem'}}>
      <h2>Something went wrong!</h2>
      <Button
        onClick={
          () => window.location.reload()
        }
      >
        Reload page
      </Button>
    </PageWrapper>
  )
}