-- Bicho Curioso — Schema PostgreSQL (Atualizado: Ritual 24h + Anti-Spoiler + Quarentena 365d)

CREATE TABLE IF NOT EXISTS habitats (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(80) NOT NULL
);

CREATE TABLE IF NOT EXISTS fauna_groups (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(80) NOT NULL
);

CREATE TABLE IF NOT EXISTS facts (
    id SERIAL PRIMARY KEY,
    animal_name VARCHAR(120) NOT NULL,
    scientific_name VARCHAR(150) NOT NULL,
    fact_text TEXT NOT NULL,
    image_url TEXT,
    source_name VARCHAR(150) NOT NULL,
    source_url TEXT,
    conservation_status VARCHAR(80),
    habitat_id INTEGER NOT NULL REFERENCES habitats(id),
    fauna_group_id INTEGER NOT NULL REFERENCES fauna_groups(id),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    -- NULL = inédito (bloqueado no /explorar); preenchido = liberado no /explorar e base para quarentena de 365 dias
    last_published_at DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Garante exatamente 1 curiosidade oficial por dia na Home (impede duplicidade mesmo com acessos simultâneos)
CREATE TABLE IF NOT EXISTS daily_publications (
    publication_date DATE PRIMARY KEY,
    fact_id INTEGER NOT NULL REFERENCES facts(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS fact_reports (
    id SERIAL PRIMARY KEY,
    fact_id INTEGER NOT NULL REFERENCES facts(id) ON DELETE CASCADE,
    reason VARCHAR(100) NOT NULL,
    details TEXT,
    status VARCHAR(30) NOT NULL DEFAULT 'open',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índices para acelerar o sorteio da quarentena (Home) e os filtros sem spoiler (/explorar)
CREATE INDEX IF NOT EXISTS idx_facts_last_published ON facts (last_published_at);
CREATE INDEX IF NOT EXISTS idx_facts_habitat_fauna ON facts (habitat_id, fauna_group_id) WHERE is_active = TRUE;
