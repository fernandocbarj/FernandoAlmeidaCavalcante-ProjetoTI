package com.seplag.controller;

import com.seplag.dto.AlbumDTO;
import com.seplag.service.AlbumService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/albuns" )
@CrossOrigin(origins = "*")
public class AlbumController {
    
    @Autowired
    private AlbumService albumService;
    
    @GetMapping
    public ResponseEntity<List<AlbumDTO>> listarTodos(
            @RequestParam(required = false) Long artistaId,
            @RequestParam(required = false) String titulo) {
        List<AlbumDTO> albuns;
        if (artistaId != null) {
            albuns = albumService.buscarPorArtista(artistaId);
        } else if (titulo != null) {
            albuns = albumService.buscarPorTitulo(titulo);
        } else {
            albuns = albumService.listarTodos();
        }
        return ResponseEntity.ok(albuns);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<AlbumDTO> obterPorId(@PathVariable Long id) {
        return albumService.obterPorId(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<AlbumDTO> criar(@RequestBody AlbumDTO dto) {
        AlbumDTO criado = albumService.criar(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(criado);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<AlbumDTO> atualizar(
            @PathVariable Long id,
            @RequestBody AlbumDTO dto) {
        return albumService.atualizar(id, dto)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        albumService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}