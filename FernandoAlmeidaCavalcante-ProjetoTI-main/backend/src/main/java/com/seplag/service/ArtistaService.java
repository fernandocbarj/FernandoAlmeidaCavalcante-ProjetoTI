package com.seplag.service;

import com.seplag.dto.ArtistaDTO;
import com.seplag.model.Artista;
import com.seplag.repository.ArtistaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ArtistaService {
    
    @Autowired
    private ArtistaRepository artistaRepository;
    
    public List<ArtistaDTO> listarTodos() {
        return artistaRepository.findAll().stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
    }
    
    public Optional<ArtistaDTO> obterPorId(Long id) {
        return artistaRepository.findById(id).map(this::toDTO);
    }
    
    public List<ArtistaDTO> buscarPorNome(String nome) {
        return artistaRepository.findByNomeContainingIgnoreCase(nome).stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
    }
    
    public ArtistaDTO criar(ArtistaDTO dto) {
        Artista artista = new Artista();
        artista.setNome(dto.getNome());
        artista.setDescricao(dto.getDescricao());
        artista.setFotoUrl(dto.getFotoUrl());
        artista.setCriadoEm(LocalDateTime.now());
        artista.setAtualizadoEm(LocalDateTime.now());
        
        Artista salvo = artistaRepository.save(artista);
        return toDTO(salvo);
    }
    
    public Optional<ArtistaDTO> atualizar(Long id, ArtistaDTO dto) {
        return artistaRepository.findById(id).map(artista -> {
            artista.setNome(dto.getNome());
            artista.setDescricao(dto.getDescricao());
            artista.setFotoUrl(dto.getFotoUrl());
            artista.setAtualizadoEm(LocalDateTime.now());
            
            Artista atualizado = artistaRepository.save(artista);
            return toDTO(atualizado);
        });
    }
    
    public void deletar(Long id) {
        artistaRepository.deleteById(id);
    }
    
    private ArtistaDTO toDTO(Artista artista) {
        return new ArtistaDTO(
            artista.getId(),
            artista.getNome(),
            artista.getDescricao(),
            artista.getFotoUrl()
        );
    }
}