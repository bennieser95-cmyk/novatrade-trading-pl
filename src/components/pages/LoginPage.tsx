import { useState } from 'react'
import { PageRoute } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Eye, EyeSlash, ShieldCheck } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { useKV } from '@github/spark/hooks'

interface LoginPageProps {
  onNavigate: (page: PageRoute) => void
}

export default function LoginPage({ onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [, setIsLoggedIn] = useKV<boolean>('is-logged-in', false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoggedIn(true)
    toast.success('Login erfolgreich!')
    onNavigate('dashboard')
  }

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex items-center justify-center py-16 px-4 bg-muted/30">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent mb-4">
            <span className="text-primary-foreground font-bold text-2xl">N</span>
          </div>
          <h1 className="text-3xl font-bold mb-2">Willkommen zurück</h1>
          <p className="text-muted-foreground">Melden Sie sich bei Ihrem Konto an</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">E-Mail</label>
            <Input
              type="email"
              placeholder="ihre@email.de"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Passwort</label>
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Ihr Passwort"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeSlash /> : <Eye />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked as boolean)}
              />
              <label htmlFor="remember" className="text-sm cursor-pointer">
                Angemeldet bleiben
              </label>
            </div>
            <button type="button" className="text-sm text-primary hover:underline">
              Passwort vergessen?
            </button>
          </div>

          <Button type="submit" className="w-full">
            Anmelden
          </Button>
        </form>

        <div className="mt-6 p-4 rounded-lg bg-muted/50 text-center text-sm">
          <ShieldCheck className="w-5 h-5 text-primary mx-auto mb-2" weight="duotone" />
          <p className="text-muted-foreground">
            Ihre Verbindung ist durch SSL/TLS-Verschlüsselung geschützt
          </p>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Noch kein Konto?{' '}
            <button
              onClick={() => onNavigate('register')}
              className="text-primary font-medium hover:underline"
            >
              Jetzt registrieren
            </button>
          </p>
        </div>
      </Card>
    </div>
  )
}
