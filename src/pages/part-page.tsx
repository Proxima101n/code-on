import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react'
import { motion } from 'motion/react'
import { Link, useParams } from 'react-router-dom'

import { NotFoundPage } from '@/pages/not-found-page'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { parts } from '@/data/parts'
import { useProgressStore } from '@/store/useProgressStore'

export function PartPage() {
  const { partId } = useParams()
  const completedPartIds = useProgressStore((state) => state.completedPartIds)
  const togglePart = useProgressStore((state) => state.togglePart)

  const part = parts.find((candidate) => candidate.id === partId)

  if (!part) {
    return <NotFoundPage />
  }

  const index = parts.findIndex((candidate) => candidate.id === part.id)
  const previous = parts[index - 1]
  const next = parts[index + 1]
  const completed = completedPartIds.includes(part.id)

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6">
      <Button asChild variant="ghost" size="sm" className="-ml-2 mb-6">
        <Link to="/">
          <ArrowLeft />
          All parts
        </Link>
      </Button>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="font-mono">
            Part {part.number}
          </Badge>
          {completed ? (
            <Badge>
              <CheckCircle2 />
              Completed
            </Badge>
          ) : (
            <Badge variant="secondary">
              <Circle />
              Not started
            </Badge>
          )}
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">{part.title}</h1>
        <p className="text-muted-foreground mt-4 max-w-2xl text-lg">{part.summary}</p>
      </motion.div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>What you will cover</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-3 sm:grid-cols-2">
            {part.topics.map((topic) => (
              <li key={topic} className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="text-primary size-4" aria-hidden="true" />
                {topic}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="bg-muted/30 mt-4 border-dashed">
        <CardContent className="flex flex-col items-start gap-3 py-8">
          <Clock className="text-muted-foreground size-5" aria-hidden="true" />
          <div>
            <p className="font-medium">Lesson content is on the way</p>
            <p className="text-muted-foreground mt-1 text-sm">
              This part is queued in the roadmap. Reference material for lessons lives in{' '}
              <code className="bg-muted rounded px-1 py-0.5 font-mono text-xs">reference/</code>.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button onClick={() => togglePart(part.id)} variant={completed ? 'secondary' : 'default'}>
          {completed ? (
            <>
              <Circle />
              Mark as not complete
            </>
          ) : (
            <>
              <CheckCircle2 />
              Mark as complete
            </>
          )}
        </Button>

        <div className="flex flex-wrap gap-2">
          {previous ? (
            <Button asChild variant="outline" size="sm">
              <Link to={`/part/${previous.id}`}>
                <ArrowLeft />
                {previous.title}
              </Link>
            </Button>
          ) : null}
          {next ? (
            <Button asChild variant="outline" size="sm">
              <Link to={`/part/${next.id}`}>
                {next.title}
                <ArrowRight />
              </Link>
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
