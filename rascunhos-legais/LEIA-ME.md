# Rascunhos legais (não publicados)

Duas páginas exigidas pelas lojas (Apple e Google): **Política de Privacidade** e **Suporte**.
Estão aqui, fora de `public/`, de propósito: contêm campos em aberto (marcados em amarelo)
e a política precisa de revisão jurídica antes de ir ao ar.

## Para publicar
1. Preencher todos os campos amarelos (`<mark class="pend">`) e remover a marcação.
2. Passar a política por revisão jurídica (o app trata dados de saúde, sensíveis na LGPD).
3. Copiar as pastas `privacidade/` e `suporte/` para `public/`. Ficam em
   `/privacidade/` e `/suporte/`.
4. Criar no Cloudflare Email Routing os endereços `suporte@` e `privacidade@`.
5. Informar as duas URLs no App Store Connect e no Play Console.

## Campos em aberto
- Razão social, CNPJ e endereço da empresa; data de vigência.
- WhatsApp da MOVES, dias e horários de atendimento, prazo de resposta.
- Prazos: exclusão de dados (30 dias?), renovação de backups, resposta a pedidos (15 dias?).
- Idade mínima do app (18+?).
- Se o app e o site terão análise de uso, relatório de falhas e cookies.
- Região do Supabase de produção e provedor de IA, para confirmar o que está escrito.

Os termos de uso do app (aceite no cadastro) são um documento à parte e ainda não existem.
