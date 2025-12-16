import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-center p-4">
      <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-4">
        404 - Coordinates Lost
      </h2>
      <p className="text-muted-foreground mb-8">
        We couldn't find the project spec you were looking for.
      </p>
      <Link href="/">
        <Button variant="secondary">Return to Homeworld</Button>
      </Link>
    </div>
  )
}
