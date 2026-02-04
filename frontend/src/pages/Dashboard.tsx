import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Projeto SEPLAG</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
          >
            Sair
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            onClick={() => navigate('/artistas')}
            className="bg-white rounded-lg shadow-lg p-6 cursor-pointer hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Artistas</h2>
            <p className="text-gray-600">Gerenciar artistas musicais</p>
          </div>

          <div
            onClick={() => navigate('/albuns')}
            className="bg-white rounded-lg shadow-lg p-6 cursor-pointer hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Álbuns</h2>
            <p className="text-gray-600">Gerenciar álbuns musicais</p>
          </div>
        </div>
      </div>
    </div>
  )
}