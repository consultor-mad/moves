# Rascunhos legais (não publicados)

Três páginas exigidas pelas lojas (Apple e Google) e pelo cadastro do app: **Termos de Uso**,
**Política de Privacidade** e **Suporte**. Estão aqui, fora de `public/`, de propósito: contêm
campos em aberto (marcados em amarelo) e precisam de revisão jurídica antes de ir ao ar.

## Para publicar
1. Preencher todos os campos amarelos (`<mark class="pend">`) e remover a marcação.
2. Passar os Termos e a Política por revisão jurídica (o app trata dados de saúde, sensíveis na LGPD).
3. Copiar as pastas `termos/`, `privacidade/` e `suporte/` para `public/` e fazer o deploy no Dokploy.
4. Criar no Cloudflare Email Routing os endereços `suporte@` e `privacidade@`.
5. Informar as URLs no App Store Connect e no Play Console.
6. No app, trocar `TERMS_VERSION` (`src/lib/links.ts`) pela versão final.

**Atenção aos endereços:** neste servidor, `/termos/` cai na landing page. Use sempre o endereço
com `index.html` no final (ex.: `https://consultoriamoves.com.br/termos/index.html`), como o app
e os links entre as páginas já fazem.

## Campos em aberto
- Data de vigência (a razão social, o CNPJ e o endereço já estão preenchidos).
- Registro da empresa no CREF4/SP (número, ou remover a frase dos Termos se não for exigido).
- WhatsApp da MOVES, dias e horários de atendimento, prazos de resposta.
- **Cancelamento depois dos 7 dias:** há reembolso proporcional? Com multa? (Termos, seção 7.)
- Prazos: exclusão de dados (30 dias?), renovação de backups, resposta a pedidos (15 dias?),
  antecedência do aviso de mudança de preço (30 dias?), remarcação de call e falta.
- Idade mínima (18+?).
- Se o app e o site terão análise de uso, relatório de falhas e cookies.
- Região do Supabase de produção; se a IA e o vídeo de avaliação entram no lançamento.
