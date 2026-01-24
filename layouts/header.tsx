import { Linkedin } from "lucide-react"
import { Github } from "lucide-react"

export default function Header() {
  return <header className="flex items-center justify-between fixed">
    <h1><a href="/">DEA</a></h1>
    <div>
      <nav className="ml-auto text-sm font-medium space-x-6 flex">
        <a href="https://www.example.com" target="_blank" rel="noopener noreferrer">About</a>
        <a href="https://github.com/hyunjunyong2" target="_blank" rel="noopener noreferrer"><Github className="h-5 w-5" /></a>
        <a href="https://www.linkedin.com/in/%EC%A4%80%EC%9A%A9-%ED%98%84-b0764b235/" target="_blank" rel="noopener noreferrer"><Linkedin className="h-5 w-5" /></a>
      </nav>
    </div>
  </header>
}