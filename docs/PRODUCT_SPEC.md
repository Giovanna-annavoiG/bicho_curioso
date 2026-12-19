# Bicho Curioso — Especificação de Produto e Regras de Negócio

## 1. Problemática
Plataformas de curiosidades costumam despejar listas infinitas sem ritmo, gerando fadiga de rolagem, repetição frequente de fatos e nenhum motivo para o usuário retornar no dia seguinte.

## 2. Solução
O **Bicho Curioso** divide a experiência em dois ritmos complementares com identidade visual dinâmica por habitat:
- **Home (`/`):** um ritual diário (ciclo de 24h) onde o usuário clica para revelar a curiosidade oficial do dia, acompanhada da troca de atmosfera visual do habitat.
- **Explorar (`/explorar`):** um acervo vivo e filtrável para sorteios livres, alimentado exclusivamente pelas curiosidades que já passaram pela Home — eliminando spoilers dos próximos dias.

## 3. Regras de Negócio
- **RN01 — Ritual de 24h (Home):** A curiosidade do dia é definida no back-end (fuso `America/Sao_Paulo`) e vale por 24 horas. Recarregar a página ou trocar de dispositivo mantém a mesma curiosidade e exibe o aviso/contagem para a próxima virada.
- **RN02 — Trava Anti-Spoiler (`/explorar`):** A rota de exploração só consulta curiosidades com `last_published_at IS NOT NULL AND last_published_at <= CURRENT_DATE`. Curiosidades inéditas nunca vazam pela API.
- **RN03 — Quarentena Global de 365 dias + Aleatoriedade Pura (Home):** Ao ser sorteada na Home, a curiosidade entra em quarentena mínima de 365 dias. Após esse período, retorna à urna de sorteio aleatório (sem fila fixa ou ordem previsível). *Fallback de segurança:* se a urna elegível esvaziar no MVP, o sorteio escolhe aleatoriamente entre os registros mais antigos já publicados.
- **RN04 — Anti-Repetição por Filtro (`/explorar`):** O usuário pode sortear livremente quantas vezes quiser. O front-end/API evita repetir curiosidades já vistas dentro do filtro ativo; ao zerar os registros disponíveis daquele filtro, exibe um aviso e permite reembaralhar o baralho.
- **RN05 — Acervo Inicial (Seed):** A carga inicial do banco inclui um lote de curiosidades com datas passadas (para o `/explorar` nascer populado e testável) e um lote inédito (`last_published_at = NULL`) reservado para a urna da Home.

## 4. User Flows

### Fluxo A — Home (`/`)
1. Usuário acessa `/` → vê tela limpa com botão **"Revelar curiosidade do dia"**.
2. Usuário clica no botão → front-end consulta `GET /api/v1/facts/daily`.
3. Tela transita para a paleta do habitat e exibe a curiosidade + aviso da próxima curiosidade em 24h (contagem regressiva).
4. Se recarregar ou abrir em outro dispositivo no mesmo dia, o sistema mantém travado na curiosidade vigente até a virada.

### Fluxo B — Explorar (`/explorar`)
1. Usuário acessa `/explorar` → seleciona filtros opcionais (Habitat e/ou Grupo de Fauna).
2. Usuário clica em **"Sortear do acervo"** → front-end consulta `GET /api/v1/facts/explore/random` enviando os filtros e os IDs já vistos na sessão (`exclude_ids`).
3. Sistema retorna uma curiosidade aleatória já liberada na Home.
4. Ao esgotar todos os itens daquele filtro, exibe aviso de acervo concluído para o filtro e oferece botão para reembaralhar.

## 5. Contratos da API (`/api/v1`)
- `GET /api/v1/facts/daily` — Retorna a curiosidade oficial do dia atual (sorteia e grava em `daily_publications` caso ainda não exista para a data) + `next_release_at`.
- `GET /api/v1/facts/explore/random?habitat=&fauna_group=&exclude_ids=` — Sorteia uma curiosidade já publicada (`last_published_at <= hoje`) respeitando filtros e exclusões da sessão.
- `GET /api/v1/metadata` — Lista habitats, grupos de fauna e total de curiosidades já liberadas no acervo.
- `POST /api/v1/reports` — Permite reportar erro factual ou link quebrado em uma curiosidade.
