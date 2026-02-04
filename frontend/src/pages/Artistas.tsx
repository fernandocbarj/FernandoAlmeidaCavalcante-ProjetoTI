import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { artistaService } from '../services/api'

interface Artista {
  id: number
  nome: string
  descricao: string
  fotoUrl: string
}

export default function Artistas() {
  const [artistas, setArtistas] = useState<Artista[]>([])
  const [loading, setLoading] = useState(true)
  const [nome, setNome] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    carregarArtistas()
  }, [])

  const carregarArtistas = async () => {
    try {
      setLoading(true)
      const response = await artistaService.listarTodos()
      setArtistas(response.data)
    } catch (error) {
      console.error('Erro ao carregar artistas:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCriar = async () => {
    if (!nome.trim()) return
    try {
      await artistaService.criar({ nome, descricao: '', fotoUrl: '' })
      setNome('')
      carregarArtistas()
    } catch (error) {
      console.error('Erro ao criar artista:', error)
    }
  }

  const handleDeletar = async (id: number) => {
    try {
      await artistaService.deletar(id)
      carregarArtistas()
    } catch (error) {
      console.error('Erro ao deletar artista:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-blue-500 hover:text-blue-700 font-bold"
          >
            ← Voltar
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Artistas</h1>
          <div></div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Nome do artista"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleCriar}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg"
            >
              Adicionar
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">Carregando...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artistas.map((artista) => (
              <div key={artista.id} className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{artista.nome}</h3>
                <p className="text-gray-600 mb-4">{artista.descricao}</p>
                <button
                  onClick={() => handleDeletar(artista.id)}
                  className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded w-full"
                >
                  Deletar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}