import { ArrowRight, CheckCircle2, Circle } from 'lucide-react'
import { motion, type Variants } from 'motion/react'
import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Part } from '@/data/parts'
import { useProgressStore } from '@/store/useProgressStore'

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
}

interface PartCardProps {
  part: Part
}

export function PartCard({ part }: PartCardProps) {
  const completed = useProgressStore((state) => state.completedPartIds.includes(part.id))

  return (
    <motion.div variants={cardVariants} className="h-full">
      <Link
        to={`/part/${part.id}`}
        className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Card className="h-full gap-4 py-5 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-md">
          <CardHeader className="gap-3">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground font-mono text-xs font-medium tracking-widest uppercase">
                Part {part.number}
              </span>
              {completed ? (
                <CheckCircle2 className="text-primary size-5" aria-label="Completed" />
              ) : (
                <Circle className="text-muted-foreground/40 size-5" aria-hidden="true" />
              )}
            </div>
            <CardTitle className="text-lg">{part.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between gap-4">
            <p className="text-muted-foreground text-sm leading-relaxed">{part.summary}</p>
            <div className="flex flex-wrap gap-1.5">
              {part.topics.map((topic) => (
                <Badge key={topic} variant="secondary" className="font-normal">
                  {topic}
                </Badge>
              ))}
            </div>
            <span className="text-primary inline-flex items-center gap-1 text-sm font-medium">
              Open part
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}
