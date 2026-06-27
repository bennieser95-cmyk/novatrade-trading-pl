import { useState } from 'react'
import { PageRoute } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { Eye, EyeSlash, CheckCircle } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface RegisterPageProps {
  onNavigate: (page: PageRoute) => void
}

export default function RegisterPage({ onNavigate }: RegisterPageProps) {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [acceptPrivacy, setAcceptPrivacy] = useState(false)

  const passwordStrength = password.length > 8 ? (password.length > 12 ? 100 : 66) : password.length > 0 ? 33 : 0

  const handleNextStep = () => {
    if (step < 3) setStep(step + 1)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Registrierung erfolgreich!')
    onNavigate('home')
  }

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex items-center justify-center py-16 px-4 bg-muted/30">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Konto erstellen</h1>
          <p className="text-muted-foreground">Starten Sie Ihre Finanzreise mit NOVATRADE</p>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Schritt {step} von 3</span>
            <span className="text-sm text-muted-foreground">
              {step === 1 ? 'Konto' : step === 2 ? 'Profil' : 'Sicherheit'}
            </span>
          </div>
          <Progress value={(step / 3) * 100} />
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="space-y-4">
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
                    placeholder="Mindestens 8 Zeichen"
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
                {password && (
                  <div className="mt-2">
                    <Progress value={passwordStrength} className="h-1" />
                    <p className="text-xs text-muted-foreground mt-1">
                      Passwortstärke: {passwordStrength < 50 ? 'Schwach' : passwordStrength < 100 ? 'Mittel' : 'Stark'}
                    </p>
                  </div>
                )}
              </div>
              <Button type="button" onClick={handleNextStep} className="w-full" disabled={!email || !password || password.length < 8}>
                Weiter
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Vorname</label>
                <Input
                  placeholder="Max"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Nachname</label>
                <Input
                  placeholder="Mustermann"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={() => setStep(1)} className="w-full">
                  Zurück
                </Button>
                <Button type="button" onClick={handleNextStep} className="w-full" disabled={!firstName || !lastName}>
                  Weiter
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={acceptTerms}
                    onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                  />
                  <label htmlFor="terms" className="text-sm cursor-pointer leading-relaxed">
                    Ich akzeptiere die{' '}
                    <button type="button" onClick={() => onNavigate('legal-imprint')} className="text-primary hover:underline">
                      Allgemeinen Geschäftsbedingungen
                    </button>
                  </label>
                </div>
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="privacy"
                    checked={acceptPrivacy}
                    onCheckedChange={(checked) => setAcceptPrivacy(checked as boolean)}
                  />
                  <label htmlFor="privacy" className="text-sm cursor-pointer leading-relaxed">
                    Ich akzeptiere die{' '}
                    <button type="button" onClick={() => onNavigate('legal-privacy')} className="text-primary hover:underline">
                      Datenschutzerklärung
                    </button>
                  </label>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-muted/50 text-sm text-muted-foreground">
                <CheckCircle className="w-5 h-5 text-primary inline mr-2" weight="fill" />
                Nach der Registrierung erhalten Sie eine Verifizierungs-E-Mail
              </div>

              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={() => setStep(2)} className="w-full">
                  Zurück
                </Button>
                <Button type="submit" className="w-full" disabled={!acceptTerms || !acceptPrivacy}>
                  Konto erstellen
                </Button>
              </div>
            </div>
          )}
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Bereits ein Konto?{' '}
            <button
              onClick={() => onNavigate('login')}
              className="text-primary font-medium hover:underline"
            >
              Jetzt anmelden
            </button>
          </p>
        </div>
      </Card>
    </div>
  )
}
