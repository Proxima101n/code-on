import { ArrowRight, BookOpen, Sparkles, Trophy } from 'lucide-react'
import { motion, type Variants } from 'motion/react'
import { Link } from 'react-router-dom'

import { PartCard } from '@/components/part-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { parts } from '@/data/parts'
import { useProgressStore } from '@/store/useProgressStore'

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}

export function HomePage() {
  const completedCount = useProgressStore(
    (state) => state.completedPartIds.filter((id) => parts.some((part) => part.id === id)).length,
  )
  const progress = Math.round((completedCount / parts.length) * 100)

  const scrollToRoadmap = () => {
    document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 -z-10 size-72 rounded-full bg-primary/10 blur-3xl sm:size-96"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative max-w-3xl"
        >
          <Badge variant="outline" className="gap-1.5 bg-background/60 py-1">
            <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
            Nine parts, one project
          </Badge>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance sm:text-6xl">
            Learn to code.
            <br />
            <span className="text-primary">Keep going.</span>
          </h1>
          <p className="text-muted-foreground mt-5 max-w-2xl text-lg text-pretty sm:text-xl">
            Code On! is a hands-on roadmap that takes you from your first line of code to something
            you can ship. Small parts, real practice, no cliff edges.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/part/part-1">
                Start Part 1
                <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="outline" onClick={scrollToRoadmap}>
              Meet the roadmap
            </Button>
          </div>
        </motion.div>
      </section>

      <section aria-label="Progress" className="pb-6">
        <div className="bg-muted/40 flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-full">
              <Trophy className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-medium">Your progress</p>
              <p className="text-muted-foreground text-sm">
                {completedCount} of {parts.length} parts complete
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:w-1/2">
            <div
              className="bg-border h-2 flex-1 overflow-hidden rounded-full"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label="Roadmap progress"
            >
              <motion.div
                className="bg-primary h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            </div>
            <span className="w-10 text-right text-sm font-medium tabular-nums">{progress}%</span>
          </div>
        </div>
      </section>

      <section id="roadmap" className="scroll-mt-20 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
              <BookOpen className="size-4" aria-hidden="true" />
              Curriculum
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">The roadmap</h2>
            <p className="text-muted-foreground mt-1">Nine parts. Small steps. Real projects.</p>
          </div>
          <Badge variant="outline">{parts.length} parts</Badge>
        </div>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          animate="show"
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {parts.map((part) => (
            <PartCard key={part.id} part={part} />
          ))}
        </motion.div>
      </section>
    </div>
  )
}
