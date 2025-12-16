"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import ReactMarkdown from "react-markdown"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectSpec } from "@/types"
import Link from "next/link"
import { ArrowLeft, Rocket, Shield, Terminal } from "lucide-react"

export default function ProjectPage() {
  const [project, setProject] = useState<ProjectSpec | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Retrieve data from storage
    const stored = localStorage.getItem("pf_project_data")
    if (stored) {
      try {
        setProject(JSON.parse(stored))
      } catch (e) {
        console.error("Failed to parse project data")
      }
    }
    setLoading(false)
  }, [])

  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground">Loading Brief...</div>
  
  if (!project) {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
            <h1 className="text-2xl font-bold">No Project Found</h1>
            <Link href="/">
                <Button>Generate New Idea</Button>
            </Link>
        </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-6 md:p-12 font-mono">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <header className="space-y-4 border-b border-border/40 pb-6">
            <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Generator
            </Link>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                {project.title}
            </h1>
            <div className="flex gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                <span className="px-2 py-1 border border-border rounded">CONFIDENTIAL</span>
                <span className="px-2 py-1 border border-border rounded">PROJECT SPEC 001</span>
            </div>
        </header>

        {/* Content Utility */}
        <div className="grid md:grid-cols-[1fr_300px] gap-8">
            <div className="space-y-8">
                <section className="prose prose-invert max-w-none">
                    <div className="flex items-center gap-3 mb-4 text-emerald-400">
                        <Rocket className="w-6 h-6" />
                        <h2 className="text-2xl font-bold m-0">The Mission</h2>
                    </div>
                    <Card className="bg-card/50 border-emerald-500/20">
                        <CardContent className="pt-6">
                             <ReactMarkdown>{project.whyItMatters}</ReactMarkdown>
                        </CardContent>
                    </Card>
                </section>

                <section className="prose prose-invert max-w-none">
                    <div className="flex items-center gap-3 mb-4 text-blue-400">
                        <Shield className="w-6 h-6" />
                        <h2 className="text-2xl font-bold m-0">Tech Stack Defense</h2>
                    </div>
                    <Card className="bg-card/50 border-blue-500/20">
                        <CardContent className="pt-6">
                            <ReactMarkdown>{project.techStackDefense}</ReactMarkdown>
                        </CardContent>
                    </Card>
                </section>
                <section className="prose prose-invert max-w-none">
                    <div className="flex items-center gap-3 mb-4 text-purple-400">
                        <Terminal className="w-6 h-6" />
                        <h2 className="text-2xl font-bold m-0">Execution Protocol</h2>
                    </div>
                    <Card className="bg-card/50 border-purple-500/20">
                        <CardContent className="pt-6 relative">
                            {/* Timeline Line */}
                            <div className="absolute left-6 top-8 bottom-8 w-px bg-purple-500/20" />
                            
                            <ul className="space-y-6 list-none m-0 p-0">
                                {project.implementationSteps?.map((step, i) => (
                                    <li key={i} className="relative pl-10">
                                        <span className="absolute left-4 top-1 -ml-[5px] h-3 w-3 rounded-full bg-purple-500 ring-4 ring-background" />
                                        <ReactMarkdown>{step}</ReactMarkdown>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </section>

                <div className="p-8 rounded-xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 text-center space-y-4">
                    <h3 className="text-2xl font-bold text-white">Ready to Deploy?</h3>
                    <p className="text-muted-foreground italic text-lg">"{project.callToAction}"</p>
                    <div className="pt-4">
                        <Link href="/">
                             <Button size="lg" className="font-bold bg-white text-black hover:bg-white/90">
                                <Rocket className="mr-2 h-4 w-4" /> Initialize New Mission
                             </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Sidebar metadata could go here */}
            <aside className="space-y-6">
                <Card className="bg-secondary/20 border-border/50 sticky top-6">
                    <CardHeader>
                        <CardTitle className="text-sm uppercase tracking-widest flex items-center gap-2">
                            <Terminal className="w-4 h-4" /> System Status
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm text-muted-foreground">
                        <p>This project specification was generated by AI based on real-world engineering constraints.</p>
                        <hr className="border-border/50" />
                        <div className="flex justify-between">
                             <span>Difficulty</span>
                             <span className="text-foreground">Hard</span>
                        </div>
                         <div className="flex justify-between">
                             <span>Est. Time</span>
                             <span className="text-foreground">4 Weeks</span>
                        </div>
                    </CardContent>
                </Card>
            </aside>
        </div>
      </div>
    </div>
  )
}
