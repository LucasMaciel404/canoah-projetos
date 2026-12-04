# Canoah: 7 propostas

Abra `index.html` no navegador: ele lista e liga os 7 projetos. Não precisa de build nem servidor. As bibliotecas vêm de CDN (jsDelivr) e as fontes, do Google Fonts, então é preciso estar conectado.

| Pasta | Tipo | Ideia |
|---|---|---|
| `landing-01-gambiarra` | landing | Noite na calçada: nome em tipografia, fios de luz que reagem ao mouse, galeria horizontal |
| `landing-02-editorial` | landing | Revista em papel palha, pensada para o celular: capa com foto, atmosferas que trocam a foto ao rolar, capítulos em carrossel, atalhos no pé da tela |
| `landing-03-folhagem` | landing | Plantas em cinco camadas que se abrem como cortina e revelam a mesa; cipó que cresce pela página (antiga `landing-03-neon`) |
| `landing-04-mare` | landing | Hero de ondas em canvas; o céu anoitece com a página; cardápio completo em abas, fotos à deriva, vinhos por porto |
| `cardapio-01-livro` | cardápio | Livro com páginas que viram (StPageFlip). Aceita `#vinhos`, `#drinks` etc. na URL |
| `cardapio-01-livro-v2` | cardápio | Livro paginado para cada tela: uma página por vez no celular (vira com o dedo), livro aberto no desktop. Aceita `#vinhos`, `#drinks` etc. |
| `cardapio-03-comanda` | cardápio | A impressora imprime o cardápio conforme a rolagem. Bloquinho salvo no navegador; no celular, barra de seções e bloquinho em gaveta |

## Estrutura compartilhada

- `assets/canoah-data.js`: todo o conteúdo (cardápio, vinhos, contatos, avisos, fotos, créditos). Mude aqui e todos os projetos acompanham.
- `assets/photos/`: cópia das fotos de `d:\projects\canoah\src\assets\photos`. As externas ficam em `externas/`.

Para publicar um projeto sozinho, leve a pasta dele junto com `assets/`, mantendo a mesma estrutura (`../assets/...`).

## Regras do briefing que foram seguidas

- Sem preços, endereço, horários, história ou chef. Para valores, os projetos indicam o WhatsApp.
- Logo não recriado: o nome aparece só em tipografia.
- Foto 10 (calçada com clientes) não foi usada.
- Aviso +18 onde há drinks e vinhos; taxa de serviço de 10% e orientação sobre alergias.
- Nenhuma foto externa de comida associada a prato; os créditos do Unsplash estão no rodapé.
- A foto externa `tacas-luz-ambar.jpg` saiu dos dados porque mostra uma gravação legível no vidro.
- Fotos oficiais não são ligadas ao nome de um prato: as legendas só descrevem o que aparece.

## Pendências para revisar com o restaurante

- "Opção vegana" e "Tem sem álcool" vêm do texto do cardápio. Os ícones de alergênicos do PDF não foram usados porque parecem ter erros.
- Santa Collina aparece sem país (no livro e na comanda, sem rótulo de país; na landing 04, em "E também").
- O bloquinho da comanda é só uma lista pessoal, não um pedido. Delivery e reservas não foram confirmados.
