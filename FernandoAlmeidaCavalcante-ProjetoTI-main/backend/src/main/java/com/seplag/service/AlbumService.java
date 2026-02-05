package com.seplag.service;

import com.seplag.dto.AlbumDTO;
import com.seplag.model.Album;
import com.seplag.model.Artista;
import com.seplag.repository.AlbumRepository;
import com.seplag.repository.ArtistaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class AlbumService {
    
    @Autowired
    private AlbumRepository albumRepository;
    
    @Autowired
    private ArtistaRepository artistaRepository;
    
    public List<AlbumDTO> listarTodos() {
        return albumRepository.findAll().stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
    }
    
    public Optional<AlbumDTO> obterPorId(Long id) {
        return albumRepository.findById(id).map(this::toDTO);
    }
    
    public List<AlbumDTO> buscarPorArtista(Long artistaId) {
        return albumRepository.findByArtistaId(artistaId).stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
    }
    
    public List<AlbumDTO> buscarPorTitulo(String titulo) {
        return albumRepository.findByTituloContainingIgnoreCase(titulo).stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
    }
    
    public AlbumDTO criar(AlbumDTO dto) {
        Artista artista = artistaRepository.findById(dto.getArtistaId())
            .orElseThrow(() -> new RuntimeException("Artista não encontrado"));
        
        Album album = new Album();
        album.setTitulo(dto.getTitulo());
        album.setArtista(artista);
        album.setDescricao(dto.getDescricao());
        album.setCapaUrl(dto.getCapaUrl());
        album.setAnoLancamento(dto.getAnoLancamento());
        album.setCriadoEm(LocalDateTime.now());
        album.setAtualizadoEm(LocalDateTime.now());
        
        Album salvo = albumRepository.save(album);
        return toDTO(salvo);
    }
    
    public Optional<AlbumDTO> atualizar(Long id, AlbumDTO dto) {
        return albumRepository.findById(id).map(album -> {
            album.setTitulo(dto.getTitulo());
            album.setDescricao(dto.getDescricao());
            album.setCapaUrl(dto.getCapaUrl());
            album.setAnoLancamento(dto.getAnoLancamento());
            album.setAtualizadoEm(LocalDateTime.now());
            
            Album atualizado = albumRepository.save(album);
            return toDTO(atualizado);
        });
    }
    
    public void deletar(Long id) {
        albumRepository.deleteById(id);
    }
    
    private AlbumDTO toDTO(Album album) {
        return new AlbumDTO(
            album.getId(),
            album.getTitulo(),
            album.getArtista().getId(),
            album.getDescricao(),
            album.getCapaUrl(),
            album.getAnoLancamento()
        );
    }
}