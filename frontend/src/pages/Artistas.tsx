import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { artistaService } from '../services/api'
import { ArrowLeft, Plus, Trash2, Music, AlertCircle, CheckCircle } from 'lucide-react'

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
  const [descricao, setDescricao] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    carregarArtistas()
  }, [])

  const carregarArtistas = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await artistaService.listarTodos()
      setArtistas(response.data || [])
    } catch (error: any) {
      console.error('Erro ao carregar artistas:', error)
      setError('Erro ao carregar artistas. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleCriar = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!nome.trim()) {
      setError('Por favor, preencha o nome do artista')
      return
    }

    try {
      setError('')
      setSuccess('')
      
      await artistaService.criar({
        nome: nome.trim(),
        descricao: descricao.trim() || 'Sem descrição',
        fotoUrl: 'https://via.placeholder.com/300x300?text=' + encodeURIComponent(nome),
      })
      
      setNome('')
      setDescricao('')
      setSuccess('Artista criado com sucesso!')
      
      setTimeout(() => {
        setSuccess('')
        carregarArtistas()
      }, 1500)
    } catch (error: any) {
      console.error('Erro ao criar artista:', error)
      setError(error.response?.data?.message || 'Erro ao criar artista. Tente novamente.')
    }
  }

  const handleDeletar = async (id: number) => {
    if (!window.confirm('Tem certeza que deseja deletar este artista?')) {
      return
    }

    try {
      setDeletingId(id)
      setError('')
      await artistaService.deletar(id)
      setSuccess('Artista deletado com sucesso!')
      setTimeout(() => {
        setSuccess('')
        carregarArtistas()
      }, 1500)
    } catch (error: any) {
      console.error('Erro ao deletar artista:', error)
      setError(error.response?.data?.message || 'Erro ao deletar artista. Tente novamente.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-lg border-b-4 border-purple-600">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-purple-600 hover:text-purple-800 font-bold transition transform hover:scale-110"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Gerenciar Artistas</h1>
          <div></div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Mensagens de Sucesso e Erro */}
        {success && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-lg flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-green-700 font-medium">{success}</p>
          </div>
        )}

        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        )}

        {/* Formulário de Criação */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-t-4 border-purple-600">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Plus className="w-6 h-6 text-purple-600" />
            Novo Artista
          </h2>
          
          <form onSubmit={handleCriar} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nome do Artista *
                </label>
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex: The Beatles, Legião Urbana..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Descrição (Opcional)
                </label>
                <input
                  type="text"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Ex: Banda de rock britânico..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg transition transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Adicionar Artista
            </button>
          </form>
        </div>

        {/* Lista de Artistas */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
              <p className="text-gray-600 mt-4 font-medium">Carregando artistas...</p>
            </div>
          </div>
        ) : artistas.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
            <Music className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg font-medium">Nenhum artista cadastrado ainda</p>
            <p className="text-gray-500">Crie um novo artista usando o formulário acima</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artistas.map((artista) => (
              <div
                key={artista.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:scale-105 border-t-4 border-purple-600"
              >
                {/* Imagem do Artista */}
                <div className="w-full h-48 bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center overflow-hidden">
                  {artista.fotoUrl && artista.fotoUrl !== '' ? (
                    <img
                      src={artista.fotoUrl}
                      alt={artista.nome}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none'
                      }}
                    />
                  ) : (
                    <Music className="w-24 h-24 text-white opacity-50" />
                  )}
                </div>

                {/* Conteúdo */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">
                    {artista.nome}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {artista.descricao || 'Sem descrição'}
                  </p>

                  {/* Botões */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDeletar(artista.id)}
                      disabled={deletingId === artista.id}
                      className="flex-1 bg-red-500 hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      {deletingId === artista.id ? 'Deletando...' : 'Deletar'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
