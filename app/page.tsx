"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ProjectForm } from "@/components/project-form"
import { ProjectCard } from "@/components/project-card"
import { ProjectSpec } from "@/types"

export default function Home() {
  const router = useRouter()

  const handleGenerate = (data: ProjectSpec) => {
    // Standardize storage for the result page
    localStorage.setItem("pf_project_data", JSON.stringify(data))
    router.push("/project")
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] relative overflow-hidden flex flex-col items-center justify-center p-4">
       {/* Ambient Background */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
       
      <div className="w-full max-w-4xl space-y-12 z-10">
        <div className="text-center space-y-6">
          <div className="inline-block animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
             <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-muted-foreground font-mono mb-4 inline-block">
                Beta v0.1.0 • AI-Powered Career Growth
             </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            PortfolioForge
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            Stop building To-Do apps. Generate complex, tailored engineering challenges that prove your worth to top tech companies.
          </p>
        </div>
        
        <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
             <ProjectForm onGenerate={handleGenerate} />
        </div>
      </div>
    </main>
  )
}
