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

## Ligar a confirmação de presença (Planilha do Google — grátis, sem Supabase)

As respostas caem direto numa planilha do Google, uma linha por convidado:
**Data/hora · Nome · Vai? · Pessoas · WhatsApp · Recado**.

1. Crie uma planilha nova no Google Planilhas (ex.: "Confirmações Selena 15 anos").
2. No menu, vá em **Extensões → Apps Script**.
3. Apague o que estiver lá e cole todo o conteúdo do arquivo `planilha-google.gs` deste repositório. Clique em **Salvar** (💾).
4. Clique em **Implantar → Nova implantação** → no ícone de engrenagem escolha **App da Web**:
   - **Executar como:** Eu
   - **Quem pode acessar:** Qualquer pessoa
5. Clique em **Implantar**, autorize com sua conta Google (se aparecer "app não verificado", clique em *Avançado → Acessar*).
6. Copie o **URL do app da Web** (termina em `/exec`) e cole em `assets/config.js`, no campo `planilhaUrl`.

Pronto: cada confirmação vira uma linha na planilha.

### Total de convidados
Em qualquer célula vazia da planilha:
- Total de pessoas confirmadas: `=SOMASE(C:C;"Sim";D:D)`
- Quantas respostas "Sim": `=CONT.SE(C:C;"Sim")`

### Gerar a lista em PDF
Na planilha: **Arquivo → Fazer download → PDF**. Ou baixe em `.xlsx`/`.csv` e peça ao Claude para montar a lista bonita em PDF.
