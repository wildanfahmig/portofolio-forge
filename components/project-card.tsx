import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectSpec } from "@/types"

interface ProjectCardProps {
  project: ProjectSpec
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="w-full max-w-2xl mx-auto mt-8 border-primary/50">
      <CardHeader>
        <CardTitle className="text-3xl text-primary">{project.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-2 text-foreground/80">Why this matters</h3>
          <p className="text-muted-foreground leading-relaxed">{project.whyItMatters}</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2 text-foreground/80">Tech Stack Defense</h3>
          <p className="text-muted-foreground leading-relaxed">{project.techStackDefense}</p>
        </div>
      </CardContent>
    </Card>
  )
}
