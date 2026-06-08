import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Checkbox } from "./ui/checkbox"
import { Alert, AlertDescription } from "./ui/alert"
import { GraduationCap, Eye, EyeOff, Lock, Mail, AlertCircle, Key } from 'lucide-react'
import { toast } from 'sonner'
import { authService, ADMIN_USER } from '../services/auth'

interface LoginPageProps {
  onLogin: (userData: { email: string; nome: string; perfil: string }) => void
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [formData, setFormData] = useState({
    email: '',
    senha: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.email || !formData.senha) {
      setError('Por favor, preencha todos os campos')
      return
    }

    setIsLoading(true)

    try {
      const usuario = await authService.login(formData.email, formData.senha, rememberMe)
      toast.success(`Bem-vindo, ${usuario.nome}!`)
      onLogin(usuario)
    } catch (err: any) {
      setError(err.message || 'Erro ao fazer login')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDemoLogin = () => {
    setFormData({
      email: ADMIN_USER.email,
      senha: ADMIN_USER.senha
    })
    toast.info('Credenciais de teste preenchidas!', {
      description: 'Clique em "Entrar no Sistema" para acessar.',
      duration: 3000
    })
  }

  return (
    <div 
      className="min-h-screen lg:h-screen lg:max-h-screen w-screen overflow-y-auto lg:overflow-hidden flex lg:grid lg:grid-cols-12 font-sans text-white"
      style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #172554 100%)' }}
    >
      
      {/* ── COLUNA ESQUERDA: FORMULÁRIO ── */}
      <div className="w-full min-h-screen lg:min-h-0 lg:h-full lg:col-span-5 flex flex-col justify-between p-6 sm:p-12 md:p-16 z-10 bg-[#172554]/45 backdrop-blur-md">

        {/* Top Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg bg-amber-500 shadow-amber-500/20">
            <GraduationCap className="w-5.5 h-5.5 text-slate-950" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wider text-white">SAGA</h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-500">
              Gestão Acadêmica
            </p>
          </div>
        </div>

        {/* Center Card Container */}
        <div className="my-auto py-8 max-w-sm w-full mx-auto space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Acesse sua conta
            </h2>
            <p className="text-slate-400 text-sm">
              Entre com suas credenciais para gerenciar a instituição.
            </p>
          </div>

          {error && (
            <Alert variant="destructive" className="bg-red-950/50 border-red-900 text-red-200">
              <AlertCircle className="h-4 w-4 text-red-400" />
              <AlertDescription className="text-xs">{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">
                E-mail
              </Label>
              <div className="relative group">
                <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-500 group-focus-within:text-amber-500 transition-colors" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@universidade.edu"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-10 h-11 bg-slate-900/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="senha" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">
                  Senha
                </Label>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3 top-3.5 h-4 w-4 text-slate-500 group-focus-within:text-amber-500 transition-colors" />
                <Input
                  id="senha"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.senha}
                  onChange={(e) => setFormData({ ...formData, senha: e.target.value })}
                  className="pl-10 pr-10 h-11 bg-slate-900/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-slate-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Pass */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  className="border-slate-700 data-[state=checked]:bg-amber-500 data-[state=checked]:text-slate-950"
                />
                <Label htmlFor="remember" className="text-xs text-slate-400 cursor-pointer select-none">
                  Lembrar de mim
                </Label>
              </div>
              <button type="button" className="text-xs text-slate-400 hover:text-amber-500 transition-colors">
                Esqueceu a senha?
              </button>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-11 font-semibold text-sm bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98] rounded-xl transition-all duration-200"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-slate-950" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Entrando...</span>
                </div>
              ) : (
                'Entrar no Sistema'
              )}
            </Button>
          </form>

          {/* Demo Login Selector (Discreto) */}
          <div className="pt-4 border-t border-slate-900 space-y-2">
            <p className="text-[11px] text-slate-500 text-center">
              Quer testar a plataforma rapidamente?
            </p>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2.5 px-4 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-900/30 hover:bg-slate-900/60 text-slate-300 hover:text-white text-xs font-medium flex items-center justify-center gap-2.5 transition-all duration-200 group"
            >
              <Key className="w-3.5 h-3.5 text-amber-500 group-hover:scale-110 transition-transform" />
              <span>Acessar com Perfil de Teste (Admin)</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center lg:text-left">
          <p className="text-[10px] text-slate-600">
            © 2026 SAGA - Sistema de Alocação e Gestão Acadêmica.<br className="hidden sm:inline" />
            Todos os direitos reservados.
          </p>
        </div>
      </div>

      {/* ── COLUNA DIREITA: BRANDING (OCULTO NO MOBILE) ── */}
      <div className="hidden lg:col-span-7 lg:flex items-center justify-center relative w-full h-full overflow-hidden select-none bg-transparent p-12">
        <img
          src="/src/assets/Logo_SAGA.png"
          alt="SAGA Logo"
          className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl/40"
        />
      </div>

    </div>
  )
}