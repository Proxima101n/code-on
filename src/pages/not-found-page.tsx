import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-24 text-center">
      <p className="text-muted-foreground font-mono text-sm">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
        This page is off the roadmap
      </h1>
      <p className="text-muted-foreground mt-4 max-w-md text-pretty">
        The part you are looking for does not exist (yet). Pick a stop from the roadmap and keep
        going.
      </p>
      <Button asChild className="mt-8">
        <Link to="/">Back to the roadmap</Link>
      </Button>
    </div>
  )
}
