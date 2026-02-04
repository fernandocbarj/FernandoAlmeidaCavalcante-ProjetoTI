-- Criar tabela de usuários
CREATE TABLE IF NOT EXISTS usuarios (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100 ) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    ativo BOOLEAN DEFAULT TRUE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Criar tabela de artistas
CREATE TABLE IF NOT EXISTS artistas (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    descricao TEXT,
    foto_url VARCHAR(500),
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Criar tabela de álbuns
CREATE TABLE IF NOT EXISTS albuns (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    artista_id BIGINT NOT NULL,
    descricao TEXT,
    capa_url VARCHAR(500),
    ano_lancamento INT,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (artista_id) REFERENCES artistas(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Criar índices
CREATE INDEX idx_artistas_nome ON artistas(nome);
CREATE INDEX idx_albuns_artista_id ON albuns(artista_id);
CREATE INDEX idx_albuns_titulo ON albuns(titulo);

-- Inserir usuário padrão
INSERT INTO usuarios (username, email, password) VALUES 
('admin', 'admin@seplag.com', '$2a$10$slYQmyNdGzin7olVN3p5Be7DjH.PKZbv5H8KnzzVgXXbVxzy990qm');
-- Senha: admin123

-- Inserir artistas de exemplo
INSERT INTO artistas (nome, descricao) VALUES
('The Beatles', 'Banda britânica de rock revolucionária'),
('Pink Floyd', 'Banda de rock progressivo inglesa'),
('Queen', 'Banda de rock britânica liderada por Freddie Mercury');

-- Inserir álbuns de exemplo
INSERT INTO albuns (titulo, artista_id, ano_lancamento, descricao) VALUES
('Abbey Road', 1, 1969, 'Nono e último álbum de estúdio dos Beatles'),
('The Dark Side of the Moon', 2, 1973, 'Álbum conceitual do Pink Floyd'),
('A Night at the Opera', 3, 1975, 'Álbum de estúdio do Queen');