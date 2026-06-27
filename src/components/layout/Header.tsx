import { useState } from 'react'
import { PageRoute } from '@/types'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { List, User, ChartLine, Gear, SignOut } from '@phosphor-icons/react'
import { useKV } from '@github/spark/hooks'

interface HeaderProps {
  currentPage: PageRoute
  onNavigate: (page: PageRoute) => void
  isLoggedIn?: boolean
}

export default function Header({ currentPage, onNavigate, isLoggedIn = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [, setIsLoggedIn] = useKV<boolean>('is-logged-in', false)

  const navLinks = [
    { label: 'Märkte', page: 'markets' as PageRoute },
    { label: 'Preise', page: 'pricing' as PageRoute },
    { label: 'Sicherheit', page: 'security' as PageRoute },
    { label: 'Über uns', page: 'about' as PageRoute },
    { label: 'Hilfe', page: 'help' as PageRoute },
  ]

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page)
    setMobileMenuOpen(false)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    handleNavClick('home')
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">N</span>
          </div>
          <span className="font-bold text-xl tracking-tight">NOVATRADE</span>
        </button>

        <nav className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => handleNavClick(link.page)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === link.page
                  ? 'bg-muted text-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-3">
          {isLoggedIn ? (
            <>
              <Button
                variant="ghost"
                onClick={() => handleNavClick('dashboard')}
                className={currentPage === 'dashboard' ? 'bg-muted' : ''}
              >
                <ChartLine weight="bold" className="mr-2" />
                Dashboard
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="h-9 w-9 rounded-full ring-2 ring-border hover:ring-primary transition-all">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        MM
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => handleNavClick('dashboard')}>
                    <ChartLine className="mr-2" weight="bold" />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <User className="mr-2" weight="bold" />
                    Profil
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Gear className="mr-2" weight="bold" />
                    Einstellungen
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                    <SignOut className="mr-2" weight="bold" />
                    Abmelden
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                onClick={() => handleNavClick('login')}
              >
                Login
              </Button>
              <Button
                onClick={() => handleNavClick('register')}
                className="bg-primary hover:bg-primary/90"
              >
                Jetzt starten
              </Button>
            </>
          )}
        </div>

        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <List className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:w-80">
            <div className="flex flex-col space-y-4 mt-8">
              <button
                onClick={() => handleNavClick('home')}
                className="flex items-center space-x-2 pb-4 border-b"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">N</span>
                </div>
                <span className="font-bold text-xl tracking-tight">NOVATRADE</span>
              </button>

              <nav className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <button
                    key={link.page}
                    onClick={() => handleNavClick(link.page)}
                    className={`px-4 py-3 rounded-lg text-left font-medium transition-colors ${
                      currentPage === link.page
                        ? 'bg-muted text-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              <div className="flex flex-col space-y-2 pt-4 border-t">
                {isLoggedIn ? (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => handleNavClick('dashboard')}
                      className="w-full"
                    >
                      <ChartLine weight="bold" className="mr-2" />
                      Dashboard
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleLogout}
                      className="w-full text-destructive hover:text-destructive"
                    >
                      <SignOut weight="bold" className="mr-2" />
                      Abmelden
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => handleNavClick('login')}
                      className="w-full"
                    >
                      Login
                    </Button>
                    <Button
                      onClick={() => handleNavClick('register')}
                      className="w-full bg-primary hover:bg-primary/90"
                    >
                      Jetzt starten
                    </Button>
                  </>
                )}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
