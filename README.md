# Rota de Entregas

Crie um aplicativo mobile-first chamado DRIVE ENTREGAS BR, um simulador profissional de entregador brasileiro, inspirado na dinâmica de aplicativos como iFood Entregador e 99, mas com identidade visual, marcas e funcionalidades próprias.



1. Cadastro e identidade



- Tela inicial com cadastro de nome, sobrenome, idade e criação de personagem.

- Gerar um boneco 3D personalizado para representar o jogador.

- Criar uma CNH Digital fictícia dentro do jogo, contendo foto, nome, idade, categoria e número de registro.

- Sistema de autenticação e salvamento automático do progresso.



2. Central de entregas



- Solicitações de entregas simuladas em tempo real.

- Mostrar nome da loja, cliente, endereço, distância em KM, valor da entrega e códigos de coleta e entrega.

- Botões: Aceitar entrega, Cheguei para coleta, Pedido coletado, Cheguei para entrega e Finalizar entrega.

- Sistema de avaliação dos clientes.

- Histórico completo de entregas e ganhos.



3. Geolocalização e mapa



- Solicitar permissão de localização GPS.

- Mostrar mapa da cidade real do jogador.

- Exibir estabelecimentos próximos, restaurantes, mercados e lojas.

- Criar mapa de calor indicando regiões com maior demanda de entregas.

- Mostrar distância, rotas e regiões com bônus.

- Atualizar a localização durante a utilização do jogo.



4. Sistema financeiro



- Carteira digital com saldo disponível.

- Ganhos por entrega, gorjetas, bônus e promoções aleatórias.

- Metas diárias e semanais.

- Extrato financeiro e estatísticas de faturamento.

- Sistema de pagamentos e saques fictícios dentro do jogo.



5. Concessionária de motos



- Criar uma loja com motos de marcas comercializadas no Brasil, incluindo Honda, Yamaha, Suzuki, BMW, Kawasaki, Bajaj, Royal Enfield, Shineray e outras.

- Utilizar modelos reais, imagens e preços de referência atualizados, com possibilidade de atualização do catálogo.

- Cada moto deve possuir preço, marca, modelo, velocidade, consumo, capacidade e características.

- Permitir comprar, vender e trocar motos utilizando o dinheiro conquistado nas entregas.

- Sistema de garagem com motos adquiridas.



6. Documentação



- Cada moto deverá possuir um Documento Digital fictício contendo modelo, marca, placa exclusiva, cor, ano e proprietário.

- Criar sistema de emplacamento automático.

- CNH Digital e documentos acessíveis pelo perfil.



7. Meu Perfil



- Nome e foto do personagem.

- CNH Digital.

- Moto atual.

- Documento da moto.

- Saldo disponível.

- Quantidade de entregas realizadas.

- Pontuação como entregador.

- Nível e reputação.

- Histórico de desempenho.



8. Progressão e recompensas



- Sistema de níveis: Iniciante, Bronze, Prata, Ouro, Diamante e Elite.

- Pontos por entregas concluídas.

- Bônus aleatórios por distância, horário e sequência de entregas.

- Eventos especiais e desafios diários.

- Conquistas e recompensas desbloqueáveis.



9. Recursos adicionais



- Sistema de combustível e abastecimento.

- Manutenção e desgaste das motos.

- Ranking de melhores entregadores da cidade.

- Sistema de notificações de novos pedidos.

- Diferentes categorias de entregas.

- Condições climáticas que influenciam a demanda e os bônus.

- Painel administrativo para gerenciar lojas, pedidos, valores, bônus, motos e eventos.



10. Tecnologia e design



- Desenvolver como aplicativo PWA instalável no Android, preparado para futura compilação em APK.

- Utilizar Supabase para autenticação, banco de dados e salvamento de progresso.

- Criar interface moderna, profissional, intuitiva e com estética de aplicativo de entregas brasileiro.

- Navegação inferior com: Início, Entregas, Mapa, Garagem e Perfil.

- Todas as funcionalidades devem ser conectadas e funcionais, sem botões decorativos ou dados que não sejam salvos.

- Criar dados de demonstração para testar o jogo.



IMPORTANTE: O jogador não pilota a moto diretamente. Toda a jogabilidade acontece através de menus, mapa, solicitações de entrega e gerenciamento da carreira. O jogo deve utilizar empresas e personagens fictícios, sem se passar pelos aplicativos oficiais.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8b028fae-c675-4e5f-9fe0-08380f9789c7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```


## DRIVE ENTREGAS BR

Aplicativo de simulacao de carreira de entregador, com interface responsiva para web e Android.

### Recursos atuais
- Cadastro, login e recuperacao de senha com Supabase Auth.
- Perfil de jogador e CNH ficticia do jogo.
- Carteira virtual e extrato de ganhos.
- Ofertas de entregas simuladas em Itabuna, com aceite, coleta e finalizacao.
- Motocicleta inicial, indicadores de combustivel e conservacao.
- GPS do dispositivo e abertura da rota no Google Maps.
- PWA instalavel e tela de contingencia offline.

### Regras do simulador
Enderecos, entregas, documentos e saldo sao ficticios e nao representam transacoes reais. A navegacao externa usa o Google Maps. O jogo precisa de internet para autenticar e sincronizar os dados com Supabase.

### Android
O wrapper Capacitor esta configurado em `capacitor.config.json`. O workflow `.github/workflows/android-apk.yml` gera o APK de depuracao e o publica como artefato do GitHub Actions quando executado na branch principal.
