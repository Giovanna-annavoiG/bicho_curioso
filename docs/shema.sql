CREATE TABLE habitats (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(30) UNIQUE NOT NULL,        
    name VARCHAR(50) NOT NULL                
);

CREATE TABLE fauna_groups (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(30) UNIQUE NOT NULL,        
    name VARCHAR(50) NOT NULL                
);

CREATE TABLE facts (
    id SERIAL PRIMARY KEY,
    animal_name VARCHAR(120) NOT NULL,      
    scientific_name VARCHAR(150) NOT NULL,   
    fact_text TEXT NOT NULL,                
    image_url TEXT NOT NULL,                
    source_name VARCHAR(120) NOT NULL,       
    source_url TEXT,                        
    conservation_status VARCHAR(40),         
    habitat_id INT NOT NULL REFERENCES habitats(id),
    fauna_group_id INT NOT NULL REFERENCES fauna_groups(id),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE reports (
    id SERIAL PRIMARY KEY,
    report_type VARCHAR(20) NOT NULL CHECK (report_type IN ('suggestion', 'error')),
    fact_id INT REFERENCES facts(id) ON DELETE SET NULL,
    message TEXT NOT NULL,
    source_url TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para deixar os filtros e a busca de /explorar rápidos
CREATE INDEX idx_facts_habitat ON facts(habitat_id);
CREATE INDEX idx_facts_group ON facts(fauna_group_id);
CREATE INDEX idx_facts_animal_name ON facts(animal_name);
