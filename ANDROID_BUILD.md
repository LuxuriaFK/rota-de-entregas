# DRIVE ENTREGAS BR — Android

O aplicativo web e a interface principal do jogo. O projeto Android usa Capacitor para abrir o dominio oficial `https://rotadeentregas-neon.vercel.app` em uma WebView segura.

## Geracao do APK

O workflow `.github/workflows/android-apk.yml` executa `npx cap add android`, sincroniza o wrapper e compila `assembleDebug`. O arquivo `app-debug.apk` e publicado como artefato `drive-entregas-br-apk` na execucao do GitHub Actions.

O APK debug e destinado a testes e instalacao manual. Uma versao de distribuicao exige assinatura de release e protecao da chave de assinatura em secrets do repositorio.

O aplicativo precisa de internet para autenticar e sincronizar dados com Supabase. O service worker da versao web mantem apenas o shell e a pagina offline em cache; nao simula operacoes financeiras nem entregas sem conexao.
