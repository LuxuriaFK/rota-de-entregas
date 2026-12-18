# DRIVE ENTREGAS BR

## Visão do produto

Criar do zero um simulador profissional de carreira de entregador, mobile-first e instalável como PWA no Android. O jogador não pilota: ele aceita pedidos, acompanha rotas, gerencia moto, combustível, manutenção, documentos, dinheiro fictício e reputação.

A identidade será própria, sem copiar iFood ou 99: grafite e azul-marinho, verde-lima para ações e amarelo-âmbar para recompensas, tipografia forte, cartões compactos e navegação inferior com Início, Entregas, Mapa, Garagem e Perfil. Lojas, clientes, eventos e documentos do jogo serão fictícios. Somente o catálogo de motos usará marcas e modelos reais.

## Experiência do jogador

### 1. Conta, cadastro e personagem

- Autenticação com e-mail e senha, Google e Lovable, incluindo recuperação de senha e página pública para redefinição.
- Cadastro obrigatório de nome, sobrenome e idade; os demais dados do perfil são criados automaticamente.
- Personagem 3D estilizado profissional, com tom de pele, rosto, cabelo, uniforme e capacete personalizáveis, visualização giratória e retrato usado no perfil e na CNH.
- Salvamento automático após cada alteração e recuperação da carreira em outros aparelhos.
- CNH Digital própria do jogo com retrato, nome, idade, categoria e registro único, sempre marcada como “Documento fictício — sem validade legal”.

### 2. Central de entregas

- Status online/offline e geração de ofertas enquanto o jogo estiver aberto, considerando região, categoria, clima, eventos e moto ativa.
- Oferta com loja e cliente fictícios, endereço, distância, valor, categoria, códigos únicos de coleta e entrega e prazo estimado.
- Fluxo obrigatório: Aceitar entrega → Cheguei para coleta → Pedido coletado → Cheguei para entrega → Finalizar entrega. Cada botão só funciona na etapa correta e todas as mudanças são validadas e salvas no servidor.
- Categorias de comida, mercado, farmácia, documentos e encomendas, com valores e requisitos diferentes.
- Avaliação do cliente após a conclusão, influenciada por prazo e desempenho; gorjetas e bônus aparecem de forma transparente no extrato.
- Histórico pesquisável com status, valores, distância, avaliação, data e ganhos totais.

### 3. Mapa, GPS, rotas e clima

- Permissão de GPS para identificar a cidade e atualizar a posição durante o uso; alternativa por seleção manual de cidade/endereço quando a permissão for negada.
- Mapa real da cidade com Google Maps, estabelecimentos próximos, rotas, distâncias e áreas de bônus.
- Estabelecimentos reais aparecem apenas como referências geográficas. Pedidos usam lojas fictícias e nunca atribuem atividades ou avaliações inventadas a empresas reais.
- Mapa de calor calculado a partir da demanda simulada do próprio jogo, sem alegar representar dados reais de aplicativos de entrega.
- Condições climáticas consultadas pelo Google Maps Platform; chuva e outras condições alteram ofertas e bônus. Uma configuração de demonstração poderá simular clima para testes, com identificação clara.
- Apenas a última localização necessária ao jogo será mantida, sem histórico do trajeto. Coordenadas de origem e destino ficam vinculadas a cada pedido para evitar novas consultas a cada abertura da tela.

### 4. Carteira e economia fictícia

- Saldo disponível, ganhos por entrega, gorjetas, bônus, promoções e débitos de combustível, manutenção, compras e trocas.
- Metas diárias e semanais, extrato filtrável e gráficos de faturamento por período e categoria.
- Saques exclusivamente fictícios, com registro, status e comprovante dentro do jogo; nenhuma movimentação de dinheiro real ou integração de pagamento.
- Toda alteração de saldo gera lançamento financeiro e ocorre de forma atômica, impedindo compras sem saldo ou créditos duplicados.

### 5. Concessionária e garagem

- Catálogo inicial com marcas comercializadas no Brasil, incluindo Honda, Yamaha, Suzuki, BMW, Kawasaki, Bajaj, Royal Enfield e Shineray.
- Modelos reais com preço médio de referência, data e fonte da pesquisa, imagem licenciada quando disponível, velocidade, consumo, capacidade, ano, cores e características.
- Catálogo editável pelo administrador para correções e atualizações futuras; preços serão apresentados como referências do jogo, não como cotações de revendedores.
- Compra, venda e troca usando o saldo fictício. A revenda terá desvalorização definida e influência do desgaste, mostrada antes da confirmação.
- Garagem com motos adquiridas, moto ativa, estado de conservação, quilometragem e combustível.
- Novo jogador recebe uma moto inicial usada e saldo fictício básico para não ficar bloqueado.

### 6. Documentos e perfil

- Documento Digital da Moto com marca, modelo, placa exclusiva, cor, ano, proprietário e situação, com marcação explícita de documento fictício.
- Emplacamento automático na compra, transferência de proprietário nas operações e restrição de unicidade para as placas.
- Perfil com personagem, CNH, moto atual, documento, saldo, entregas concluídas, pontuação, nível, reputação e histórico de desempenho.

### 7. Progressão e recursos de carreira

- Níveis Iniciante, Bronze, Prata, Ouro, Diamante e Elite, com pontos por entregas e limites configuráveis.
- Bônus por distância, horário, sequência, clima e eventos; desafios diários, conquistas e recompensas desbloqueáveis.
- Combustível consumido conforme distância e moto, abastecimento pago e avisos antes de uma entrega incompatível com o combustível disponível.
- Desgaste e manutenção com impacto no desempenho e no valor de revenda.
- Ranking fictício por cidade, combinando jogadores e competidores controlados pelo jogo, sem apresentar bots como pessoas reais.
- Notificações dentro do aplicativo para novas ofertas, metas, eventos e recompensas; notificações push em segundo plano não fazem parte desta etapa.

### 8. Painel administrativo

- Área separada para o administrador gerenciar lojas fictícias, pedidos, valores, bônus, catálogo de motos, eventos, desafios, regiões de demanda e configurações da simulação.
- Indicadores de entregas, economia do jogo e atividade recente, além de histórico de alterações administrativas.
- O primeiro acesso será concedido somente à conta verificada `jhon.holister336@gmail.com`; funções administrativas ficam em uma tabela de permissões separada e são verificadas no servidor.

## Dados de demonstração

- Catálogo inicial pesquisado, lojas e clientes fictícios, zonas de demanda, eventos, conquistas e desafios prontos para uso.
- Opção autenticada “Carregar dados de demonstração” para preencher a própria conta com histórico, transações e garagem de teste, claramente identificados e sem afetar outros jogadores.
- Conta nova sempre começa com os recursos mínimos para concluir uma entrega e experimentar compra, abastecimento e manutenção.

## Arquitetura técnica

- Aplicativo web TanStack Start, mobile-first, com instalação na tela inicial por manifesto e ícones próprios. Sem modo offline nesta etapa; uma futura versão APK exigirá empacotamento ou projeto nativo específico.
- Lovable Cloud/Supabase para autenticação, banco de dados, armazenamento dos retratos e imagens autorizadas e salvamento do progresso.
- Google Maps Platform gerenciado pelo Lovable para mapa, locais próximos, rotas e clima. Consultas pagas ficam no servidor, atrás de autenticação, com limites de quantidade e reutilização de resultados.
- Personagem 3D em Three.js/React Three Fiber, separado das regras do jogo e carregado somente no navegador.
- Regras de pedidos, valores, níveis, combustível, desgaste e economia em módulos TypeScript independentes da interface.

### Dados principais

- `profiles`: identidade, configuração do avatar, CNH fictícia, experiência, nível, reputação, cidade e última posição necessária.
- `user_roles`: permissões separadas de jogador e administrador.
- `motorcycle_models` e `player_motorcycles`: catálogo, propriedade, placa, combustível, quilometragem e desgaste.
- `deliveries`: ofertas e pedidos, etapas, códigos, coordenadas, valores, prazos e avaliações.
- `wallets`, `wallet_transactions` e `withdrawals`: saldo e histórico financeiro fictício.
- `events`, `challenges`, `achievements` e respectivos registros por jogador.
- `demand_zones`, `notifications`, `game_settings` e `admin_audit_log`.

### Segurança

- Políticas de acesso por usuário: cada jogador lê e altera somente o que é permitido na própria carreira.
- Saldo, recompensas, etapas de entrega, placas e permissões não podem ser alterados diretamente pelo navegador; operações passam por funções de servidor autenticadas.
- Administradores são verificados no servidor em cada operação, sem credenciais fixas ou permissão baseada em armazenamento local.
- Documentos e avisos deixam claro que valores, saques, registros, rankings simulados e documentos não têm validade oficial ou financeira.

## Ordem de implementação

1. Criar o aplicativo, ativar o Cloud, definir a identidade visual, autenticação, cadastro, avatar e CNH.
2. Criar o modelo de dados, as regras da simulação, a central de entregas e o salvamento automático.
3. Conectar o Google Maps, GPS, locais, rotas, demanda e clima.
4. Implementar carteira, concessionária, garagem, documentos, combustível e manutenção.
5. Adicionar progressão, eventos, ranking, notificações, painel administrativo e dados de demonstração.
6. Configurar instalação como PWA e executar a verificação completa dos fluxos.

## Verificação

- Testes das regras de transição de entrega, cálculo de ganhos e bônus, níveis, combustível, desgaste, revenda, saques e prevenção de saldo duplicado.
- Testes de segurança confirmando que um jogador não acessa nem altera dados de outro e que somente o administrador gerencia o catálogo e a simulação.
- Teste no navegador em formato de celular do cadastro à primeira entrega, incluindo pagamento fictício, garagem, documentos, perfil e recuperação do progresso.
- Teste da recusa de GPS e da alternativa manual, além da instalação na tela inicial em aparelho Android.
- O comportamento real do Google Maps não pode ser validado no sandbox; essa verificação será feita no preview do usuário com a conexão configurada.
