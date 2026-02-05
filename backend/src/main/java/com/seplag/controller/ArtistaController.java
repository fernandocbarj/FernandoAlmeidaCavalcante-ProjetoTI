package com.seplag.controller;

import com.seplag.dto.ArtistaDTO;
import com.seplag.service.ArtistaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/artistas" )
@CrossOrigin(origins = "*")
public class ArtistaController {
    
    @Autowired
    private ArtistaService artistaService;
    
    @GetMapping
    public ResponseEntity<List<ArtistaDTO>> listarTodos(
            @RequestParam(required = false) String nome) {
        List<ArtistaDTO> artistas = nome != null 
            ? artistaService.buscarPorNome(nome)
            : artistaService.listarTodos();
        return ResponseEntity.ok(artistas);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ArtistaDTO> obterPorId(@PathVariable Long id) {
        return artistaService.obterPorId(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<ArtistaDTO> criar(@RequestBody ArtistaDTO dto) {
        ArtistaDTO criado = artistaService.criar(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(criado);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ArtistaDTO> atualizar(
            @PathVariable Long id,
            @RequestBody ArtistaDTO dto) {
        return artistaService.atualizar(id, dto)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        artistaService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}