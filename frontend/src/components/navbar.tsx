
import { Moon, Menu } from "lucide-react"
import Logo from "./logo"
export default function NavBar() {
  return(
    <nav className="flex justify-between items-center px-5 py-4 border-b border-[#EBECF3]">
      <Logo/>

      <div className="flex gap-4">
        <div className="p-2.5 cursor-pointer shadow w-fit rounded-full"><Moon size={22}/></div>
        <div className="p-2.5 cursor-pointer shadow w-fit rounded-full"><Menu size={22}/></div>
      </div>
    </nav>
  )
}