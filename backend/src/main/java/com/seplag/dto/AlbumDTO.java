package com.seplag.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AlbumDTO {
    private Long id;
    private String titulo;
    private Long artistaId;
    private String descricao;
    private String capaUrl;
    private Integer anoLancamento;
}