export interface UserData {
  email: string
  nome: string
  perfil: string
}

const STORAGE_KEY = 'saga_user_session'
const REMEMBER_KEY = 'saga_remember_me'

// Único usuário de teste permitido
export const ADMIN_USER = {
  email: 'admin@universidade.edu',
  senha: 'admin123',
  nome: 'Administrador do Sistema',
  perfil: 'Administrador'
}

export const authService = {
  /**
   * Simula a requisição de login.
   */
  async login(email: string, senha: string, remember: boolean): Promise<UserData> {
    // Simula tempo de resposta de rede (500ms)
    await new Promise((resolve) => setTimeout(resolve, 500))

    if (email === ADMIN_USER.email && senha === ADMIN_USER.senha) {
      const userData: UserData = {
        email: ADMIN_USER.email,
        nome: ADMIN_USER.nome,
        perfil: ADMIN_USER.perfil
      }

      if (remember) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
        localStorage.setItem(REMEMBER_KEY, 'true')
      } else {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
      }

      return userData
    }

    throw new Error('Email ou senha incorretos')
  },

  /**
   * Remove a sessão do usuário.
   */
  logout(): void {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(REMEMBER_KEY)
    sessionStorage.removeItem(STORAGE_KEY)
  },

  /**
   * Recupera o usuário logado atualmente (localStorage ou sessionStorage).
   */
  getCurrentUser(): UserData | null {
    const localSession = localStorage.getItem(STORAGE_KEY)
    if (localSession) {
      try {
        return JSON.parse(localSession) as UserData
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }

    const sessionSession = sessionStorage.getItem(STORAGE_KEY)
    if (sessionSession) {
      try {
        return JSON.parse(sessionSession) as UserData
      } catch {
        sessionStorage.removeItem(STORAGE_KEY)
      }
    }

    return null
  },

  /**
   * Verifica se o usuário tem a flag "Lembrar-me" ativa.
   */
  isRemembered(): boolean {
    return localStorage.getItem(REMEMBER_KEY) === 'true'
  }
}
