create table if not exists cartas (
  id uuid primary key default gen_random_uuid(),
  palavra text not null check (length(trim(palavra)) between 1 and 40),
  proibidas text[] not null
    check (cardinality(proibidas) = 5 and array_position(proibidas, null) is null),
  categoria text not null check (length(trim(categoria)) between 1 and 40),
  criada_em timestamptz not null default now()
);

-- "Praia" e "praia" são a mesma carta.
create unique index if not exists cartas_palavra_unica on cartas (lower(palavra));
