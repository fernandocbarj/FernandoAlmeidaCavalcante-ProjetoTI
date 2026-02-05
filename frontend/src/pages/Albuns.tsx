import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { albumService, artistaService } from '../services/api'
import { ArrowLeft, Plus, Trash2, Disc3, AlertCircle, CheckCircle, Upload } from 'lucide-react'

interface Album {
  id: number
  titulo: string
  artistaId: number
  descricao: string
  capaUrl: string
  anoLancamento: number
}

interface Artista {
  id: number
  nome: string
}

export default function Albuns() {
  const [albuns, setAlbuns] = useState<Album[]>([])
  const [artistas, setArtistas] = useState<Artista[]>([])
  const [loading, setLoading] = useState(true)
  const [titulo, setTitulo] = useState('')
  const [artistaId, setArtistaId] = useState('')
  const [anoLancamento, setAnoLancamento] = useState(new Date().getFullYear().toString())
  const [descricao, setDescricao] = useState('')
  const [capaFile, setCapaFile] = useState<File | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    carregarDados()
  }, [])

  const carregarDados = async () => {
    try {
      setLoading(true)
      setError('')
      const [albumsRes, artistasRes] = await Promise.all([
        albumService.listarTodos(),
        artistaService.listarTodos(),
      ])
      setAlbuns(albumsRes.data || [])
      setArtistas(artistasRes.data || [])
    } catch (error: any) {
      console.error('Erro ao carregar dados:', error)
      setError('Erro ao carregar dados. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleCriar = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!titulo.trim()) {
      setError('Por favor, preencha o título do álbum')
      return
    }

    if (!artistaId) {
      setError('Por favor, selecione um artista')
      return
    }

    try {
      setError('')
      setSuccess('')

      let capaUrl = 'https://via.placeholder.com/300x300?text=' + encodeURIComponent(titulo)

      if (capaFile) {
        const formData = new FormData()
        formData.append('file', capaFile)

        try {
          const uploadRes = await albumService.criar({
            titulo: titulo.trim(),
            artistaId: parseInt(artistaId),
            descricao: descricao.trim() || 'Sem descrição',
            capaUrl: capaFile,
            anoLancamento: parseInt(anoLancamento),
          })
          capaUrl = uploadRes.data.capaUrl || capaUrl
        } catch (uploadError) {
          console.warn('Erro ao fazer upload da capa, usando placeholder', uploadError)
        }
      }

      await albumService.criar({
        titulo: titulo.trim(),
        artistaId: parseInt(artistaId),
        descricao: descricao.trim() || 'Sem descrição',
        capaUrl,
        anoLancamento: parseInt(anoLancamento),
      })

      setTitulo('')
      setArtistaId('')
      setDescricao('')
      setCapaFile(null)
      setAnoLancamento(new Date().getFullYear().toString())
      setSuccess('Álbum criado com sucesso!')

      setTimeout(() => {
        setSuccess('')
        carregarDados()
      }, 1500)
    } catch (error: any) {
      console.error('Erro ao criar álbum:', error)
      setError(error.response?.data?.message || 'Erro ao criar álbum. Tente novamente.')
    }
  }

  const handleDeletar = async (id: number) => {
    if (!window.confirm('Tem certeza que deseja deletar este álbum?')) {
      return
    }

    try {
      setDeletingId(id)
      setError('')
      await albumService.deletar(id)
      setSuccess('Álbum deletado com sucesso!')
      setTimeout(() => {
        setSuccess('')
        carregarDados()
      }, 1500)
    } catch (error: any) {
      console.error('Erro ao deletar álbum:', error)
      setError(error.response?.data?.message || 'Erro ao deletar álbum. Tente novamente.')
    } finally {
      setDeletingId(null)
    }
  }

  const getNomeArtista = (id: number) => {
    return artistas.find((a) => a.id === id)?.nome || 'Desconhecido'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-lg border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-bold transition transform hover:scale-110"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Gerenciar Álbuns</h1>
          <div></div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Mensagens */}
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
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-t-4 border-blue-600">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Plus className="w-6 h-6 text-blue-600" />
            Novo Álbum
          </h2>

          <form onSubmit={handleCriar} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Título */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Título do Álbum *
                </label>
                <input
                  type="text"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Ex: Abbey Road, Dois..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
                />
              </div>

              {/* Artista */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Artista *
                </label>
                <select
                  value={artistaId}
                  onChange={(e) => setArtistaId(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
                >
                  <option value="">Selecionar artista</option>
                  {artistas.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.nome}
                    </option>
                  ))}
                </select>
              </div>

              {/* Ano de Lançamento */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Ano de Lançamento
                </label>
                <input
                  type="number"
                  value={anoLancamento}
                  onChange={(e) => setAnoLancamento(e.target.value)}
                  min="1900"
                  max={new Date().getFullYear()}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
                />
              </div>

              {/* Descrição */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Descrição (Opcional)
                </label>
                <input
                  type="text"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Ex: Álbum clássico de rock..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
                />
              </div>
            </div>

            {/* Upload de Capa */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Capa do Álbum (Opcional)
              </label>
              <div className="flex items-center gap-4">
                <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
                  <Upload className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-600 font-medium">
                    {capaFile ? capaFile.name : 'Selecionar imagem'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setCapaFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
                {capaFile && (
                  <button
                    type="button"
                    onClick={() => setCapaFile(null)}
                    className="px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition"
                  >
                    Limpar
                  </button>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Adicionar Álbum
            </button>
          </form>
        </div>

        {/* Lista de Álbuns */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="text-gray-600 mt-4 font-medium">Carregando álbuns...</p>
            </div>
          </div>
        ) : albuns.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
            <Disc3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg font-medium">Nenhum álbum cadastrado ainda</p>
            <p className="text-gray-500">Crie um novo álbum usando o formulário acima</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {albuns.map((album) => (
              <div
                key={album.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:scale-105 border-t-4 border-blue-600"
              >
                {/* Capa do Álbum */}
                <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center overflow-hidden">
                  {album.capaUrl && album.capaUrl !== '' ? (
                    <img
                      src={album.capaUrl}
                      alt={album.titulo}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none'
                      }}
                    />
                  ) : (
                    <Disc3 className="w-24 h-24 text-white opacity-50" />
                  )}
                </div>

                {/* Conteúdo */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1 truncate">
                    {album.titulo}
                  </h3>
                  <p className="text-sm text-blue-600 font-semibold mb-3">
                    {getNomeArtista(album.artistaId)}
                  </p>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {album.descricao || 'Sem descrição'}
                  </p>
                  <p className="text-gray-500 text-xs mb-4">
                    📅 Lançamento: {album.anoLancamento}
                  </p>

                  {/* Botão de Deletar */}
                  <button
                    onClick={() => handleDeletar(album.id)}
                    disabled={deletingId === album.id}
                    className="w-full bg-red-500 hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    {deletingId === album.id ? 'Deletando...' : 'Deletar'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
