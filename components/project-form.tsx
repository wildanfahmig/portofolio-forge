"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectSpec } from "@/types"

interface ProjectFormProps {
  onGenerate: (data: ProjectSpec) => void
}

export function ProjectForm({ onGenerate }: ProjectFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    const data = {
      interest: formData.get("interest") as string,
      role: formData.get("role") as string,
      company: formData.get("company") as string,
    }

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate idea");
      }

      const result = await response.json()
      onGenerate(result)
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto bg-black/40 border-white/10 backdrop-blur-md shadow-2xl ring-1 ring-white/5">
      <CardHeader className="text-white">
        <CardTitle className="text-xl">Initialize Configuration</CardTitle>
        <CardDescription className="text-gray-400">Tell us your target coordinates.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="interest" className="text-xs uppercase tracking-wider text-muted-foreground">Interest / Domain</Label>
            <Input id="interest" name="interest" placeholder="e.g. Coffee, Hiking, fintech" required className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-blue-500/50 transition-colors" />
          </div>
          <div className="space-y-2">
             <Label htmlFor="role" className="text-xs uppercase tracking-wider text-muted-foreground">Target Role</Label>
            <Input id="role" name="role" placeholder="e.g. Backend Dev, DevOps" required className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-blue-500/50 transition-colors" />
          </div>
          <div className="space-y-2">
             <Label htmlFor="company" className="text-xs uppercase tracking-wider text-muted-foreground">Target Company</Label>
            <Input id="company" name="company" placeholder="e.g. Netflix, Stripe" required className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-blue-500/50 transition-colors" />
          </div>
          {error && <p className="text-sm text-red-400 bg-red-400/10 p-2 rounded border border-red-400/20">{error}</p>}
          <Button type="submit" className="w-full bg-white text-black hover:bg-white/90 font-bold tracking-wide" disabled={loading}>
            {loading ? "Synthesizing..." : "Generate Project Spec"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
