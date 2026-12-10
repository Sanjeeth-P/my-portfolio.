import Portfolio from "@/components/portfolio-client"
import { cms } from "@/lib/cms"
export default async function Page() {
  const entries = await cms.getEntries("projects")
  const projects = entries
    .map((entry) => entry.data)
    .sort((a, b) => a.order - b.order)
    .map((project, index) => ({ ...project, id: index + 1 }))

  return <Portfolio projects={projects} />
}
