import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Bell,
  ChevronDown,
  LogIn,
  LogOut,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Header() {
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const isLoggedIn = !!identity;
  const shortPrincipal = identity
    ? `${identity.getPrincipal().toString().slice(0, 8)}...`
    : "";

  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border shadow-xs">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2" data-ocid="header.link">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-extrabold text-lg tracking-widest text-foreground uppercase">
            Mopai <span className="text-primary">Rewards</span>
          </span>
        </a>

        {/* Nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {[
            { label: "Home", href: "#home" },
            { label: "Rewards Catalogue", href: "#rewards" },
            { label: "How It Works", href: "#how" },
            { label: "My Rewards", href: "#history" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              data-ocid="header.link"
              className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground rounded-full transition-colors first:bg-primary/10 first:text-primary first:hover:bg-primary/20"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Search"
            className="p-2 rounded-full hover:bg-muted transition-colors hidden sm:flex"
            data-ocid="header.button"
          >
            <Search className="w-4 h-4 text-muted-foreground" />
          </button>
          <button
            type="button"
            aria-label="Notifications"
            className="p-2 rounded-full hover:bg-muted transition-colors hidden sm:flex"
            data-ocid="header.button"
          >
            <Bell className="w-4 h-4 text-muted-foreground" />
          </button>

          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-muted transition-colors"
                  data-ocid="header.dropdown_menu"
                >
                  <Avatar className="w-7 h-7">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      <User className="w-3 h-3" />
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium hidden sm:block">
                    {shortPrincipal}
                  </span>
                  <ChevronDown className="w-3 h-3 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={clear}
                  className="cursor-pointer text-destructive focus:text-destructive"
                  data-ocid="header.button"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={login}
              disabled={isLoggingIn}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              data-ocid="header.button"
            >
              <LogIn className="w-4 h-4 mr-1" />
              {isLoggingIn ? "Connecting..." : "Login"}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
