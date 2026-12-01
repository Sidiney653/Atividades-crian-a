# Kids Activities

Cópia estática da página de vendas em inglês. O `index.html` e a pasta `assets` contêm a página, a galeria e o seletor de pacotes.

## Como publicar no GitHub Pages

1. Extraia o ZIP e envie o conteúdo para a raiz do repositório. Inclua o arquivo `.nojekyll`.
2. No repositório, acesse **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, selecione **main** e **/ (root)**, depois salve.

Para testar no computador antes de publicar, execute `python -m http.server 8000` dentro da pasta extraída e abra <http://localhost:8000/>.

## Checkout Hotmart

No `index.html`, preencha `data-checkout-url=""` em cada uma das duas opções com o link oficial do checkout da Hotmart para aquele pacote. Se os dois pacotes usarem a mesma oferta, use o mesmo URL nas duas opções. Preserve os parâmetros de oferta do link. Em HTML, escreva `&amp;` quando o endereço contiver `&`.

Sem um link configurado, a opção mostra **Checkout coming soon**. Com um link, **Buy Now** abre o checkout da oferta selecionada.

Confirme na Hotmart os valores e o prazo de garantia apresentados na página antes de publicar.
