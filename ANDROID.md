# DRIVE ENTREGAS BR — Android

O APK é empacotado com Capacitor e carrega o shell SPA e os arquivos do jogo dentro do próprio aplicativo Android.

- O appId nativo é `br.com.driveentregasbr.app`.
- O `capacitor.config.ts` não define `server.url`: o APK não abre Chrome nem redireciona a tela inicial para o site hospedado.
- O Vite/TanStack gera o shell local em `.output/public/index.html`.
- O login, dados e progresso continuam sincronizados com Supabase pela internet.
- Alterações no código web precisam de novo APK quando forem recursos embarcados. Não confundir com atualização automática de conteúdo no servidor.

## Gerar APK

O workflow **Android APK** gera um APK debug instalável no GitHub Actions. Abra Actions → Android APK → último run → Artifacts e baixe `drive-entregas-br-android-debug`.

O build valida a presença do shell local antes de empacotar. Se não houver `index.html`, ele falha em vez de criar um APK vazio ou que abre uma página externa.

## Observação sobre login Google

No Android, o Capacitor usa a origem local do WebView. O endereço de retorno local precisa estar permitido em Supabase Authentication → URL Configuration / Redirect URLs. O domínio web de produção também deve continuar permitido para o login no navegador.
