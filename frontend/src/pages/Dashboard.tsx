import { useNavigate } from 'react-router-dom'
import { Music, Disc3, LogOut } from 'lucide-react'

export default function Dashboard() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-lg border-b-4 border-purple-600">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-2 rounded-lg">
              <Music className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              SEPLAG
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition transform hover:scale-105 active:scale-95"
          >
            <LogOut className="w-5 h-5" />
            Sair
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            Bem-vindo ao Gerenciador de Música
          </h2>
          <p className="text-gray-600 text-lg">
            Gerencie seus artistas e álbuns de forma fácil e intuitiva
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card Artistas */}
          <div
            onClick={() => navigate('/artistas')}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 cursor-pointer transition transform hover:scale-105 hover:-translate-y-2 border-t-4 border-purple-600"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="bg-purple-100 p-4 rounded-lg group-hover:bg-purple-200 transition">
                <Music className="w-8 h-8 text-purple-600" />
              </div>
              <span className="text-4xl">🎤</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Artistas</h2>
            <p className="text-gray-600 text-lg mb-4">
              Crie, edite e gerencie seus artistas musicais favoritos
            </p>
            <div className="flex items-center text-purple-600 font-semibold group-hover:gap-2 transition">
              Acessar
              <span className="ml-2 group-hover:translate-x-1 transition">→</span>
            </div>
          </div>

          {/* Card Álbuns */}
          <div
            onClick={() => navigate('/albuns')}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 cursor-pointer transition transform hover:scale-105 hover:-translate-y-2 border-t-4 border-blue-600"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="bg-blue-100 p-4 rounded-lg group-hover:bg-blue-200 transition">
                <Disc3 className="w-8 h-8 text-blue-600" />
              </div>
              <span className="text-4xl">💿</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Álbuns</h2>
            <p className="text-gray-600 text-lg mb-4">
              Organize seus álbuns com capas, datas e descrições
            </p>
            <div className="flex items-center text-blue-600 font-semibold group-hover:gap-2 transition">
              Acessar
              <span className="ml-2 group-hover:translate-x-1 transition">→</span>
            </div>
          </div>
        </div>

        {/* Informações Adicionais */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 border-l-4 border-purple-600">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">📋 Sobre o Sistema</h3>
          <p className="text-gray-600 text-lg leading-relaxed">
            Este é um sistema completo de gerenciamento de artistas e álbuns desenvolvido com as melhores práticas de engenharia de software. 
            Utilize as seções acima para gerenciar seus dados de forma segura e eficiente.
          </p>
        </div>
      </div>
    </div>
  )
}
