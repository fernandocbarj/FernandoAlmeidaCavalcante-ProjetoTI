import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { albumService, artistaService } from '../services/api'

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
  const navigate = useNavigate()

  useEffect(() => {
    carregarDados()
  }, [])

  const carregarDados = async () => {
    try {
      setLoading(true)
      const [albumsRes, artistasRes] = await Promise.all([
        albumService.listarTodos(),
        artistaService.listarTodos(),
      ])
      setAlbuns(albumsRes.data)
      setArtistas(artistasRes.data)
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCriar = async () => {
    if (!titulo.trim() || !artistaId) return
    try {
      await albumService.criar({
        titulo,
        artistaId: parseInt(artistaId),
        descricao: '',
        capaUrl: '',
        anoLancamento: new Date().getFullYear(),
      })
      setTitulo('')
      setArtistaId('')
      carregarDados()
    } catch (error) {
      console.error('Erro ao criar álbum:', error)
    }
  }

  const handleDeletar = async (id: number) => {
    try {
      await albumService.deletar(id)
      carregarDados()
    } catch (error) {
      console.error('Erro ao deletar álbum:', error)
    }
  }

  const getNomeArtista = (id: number) => {
    return artistas.find((a) => a.id === id)?.nome || 'Desconhecido'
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
          <h1 className="text-2xl font-bold text-gray-800">Álbuns</h1>
          <div></div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Título do álbum"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={artistaId}
              onChange={(e) => setArtistaId(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Selecionar artista</option>
              {artistas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.nome}
                </option>
              ))}
            </select>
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
            {albuns.map((album) => (
              <div key={album.id} className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{album.titulo}</h3>
                <p className="text-gray-600 mb-2">Artista: {getNomeArtista(album.artistaId)}</p>
                <p className="text-gray-600 mb-4">Ano: {album.anoLancamento}</p>
                <button
                  onClick={() => handleDeletar(album.id)}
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