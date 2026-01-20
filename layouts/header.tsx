import { Button } from "@/components/ui/button"

export default function Header() {
  return <header className="flex items-center justify-between fixed">
    <Button>Dea</Button>
    <div>
      <Button>About</Button>
      <Button>git icon</Button>
      <Button>linkin icon</Button>
    </div>
  </header>
}