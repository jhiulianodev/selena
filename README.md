# Convite · 15 anos da Selena ✨

Convite digital de princesa em rosa bebê e dourado.

**Fluxo:** a pessoa abre o link → vê o envelope com o selo "S" → toca no selo → o vídeo do convite toca com música → aparece o convite completo (contagem regressiva, data, local, "Como chegar", "Salvar na agenda") e o **formulário de confirmação de presença** (nome e quantidade de pessoas obrigatórios).

- Link do site (depois de ativar o GitHub Pages): `https://jhiulianodev.github.io/selena/`
- Link que pula o envelope e vai direto ao convite: `https://jhiulianodev.github.io/selena/#convite`

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Página do convite |
| `assets/estilo.css` | Visual (cores, dourado, animações) |
| `assets/convite.js` | Envelope, vídeo, contagem, formulário |
| `assets/config.js` | **Configuração do Supabase** (preencher depois) |
| `assets/img/` | Imagens das cenas, prévia do WhatsApp (`og.jpg`) e ícone |
| `assets/video/` | Coloque aqui o `convite.mp4` (opcional, ver abaixo) |

## Vídeo

Hoje o vídeo carrega do servidor do Higgsfield. Se quiser deixar ele dentro do próprio repositório, envie o arquivo do vídeo para `assets/video/convite.mp4` — a página usa ele automaticamente quando existir.

## Ligar a confirmação de presença no Supabase

1. No Supabase, abra **SQL Editor** e rode:

```sql
create table if not exists public.confirmacoes (
  id         bigint generated always as identity primary key,
  criado_em  timestamptz not null default now(),
  nome       text    not null check (char_length(nome) between 3 and 80),
  vai        boolean not null default true,
  pessoas    int     not null default 1 check (pessoas between 0 and 10),
  telefone   text,
  recado     text    check (char_length(recado) <= 300)
);

alter table public.confirmacoes enable row level security;

-- convidados só podem ENVIAR (não conseguem ler a lista)
create policy "convidado pode confirmar"
  on public.confirmacoes for insert
  to anon
  with check (true);
```

2. Em **Project Settings → API**, copie a *Project URL* e a chave *anon/publishable*.
3. Cole as duas em `assets/config.js` (`supabaseUrl` e `supabaseKey`).

Para ver o total de convidados confirmados:

```sql
select count(*) as respostas, sum(pessoas) as total_pessoas
from public.confirmacoes where vai;
```
