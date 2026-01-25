import { Linkedin, Github } from "lucide-react"
import DarkModeButton from "@/components/darkModeButton"

export default function Header() {
  return <header className="flex items-center justify-between">
    <h1><a href="/">DEA</a></h1>
    <div>
      <nav className="ml-auto text-sm font-medium space-x-6 flex w-full justify-center items-center">
        <a href="https://www.example.com" target="_blank" rel="noopener noreferrer">About</a>
        <a href="https://github.com/hyunjunyong2" target="_blank" rel="noopener noreferrer"><Github className="h-5 w-5" /></a>
        <a href="https://www.linkedin.com/in/%EC%A4%80%EC%9A%A9-%ED%98%84-b0764b235/" target="_blank" rel="noopener noreferrer"><Linkedin className="h-5 w-5" /></a>
        <DarkModeButton />
      </nav>
    </div>
  </header>
}