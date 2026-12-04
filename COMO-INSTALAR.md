# Finanças da Casa: como colocar no ar

São quatro etapas e levam uns 20 minutos. Tudo é gratuito.

## 1. Criar o projeto no Firebase (banco de dados e login)

1. Acesse https://console.firebase.google.com e entre com sua conta Google.
2. **Criar um projeto** → nome `financas-casa` → pode desativar o Google Analytics → **Criar**.
3. No menu da esquerda: **Build (Criação) → Authentication → Vamos começar**.
   - Na aba **Método de login**, ative **E-mail/senha** e salve.
4. Menu da esquerda: **Build → Firestore Database → Criar banco de dados**.
   - Local: **southamerica-east1 (São Paulo)**.
   - Modo: **produção** → **Criar**.
5. Ainda no Firestore, abra a aba **Regras**, apague o que estiver lá e cole o conteúdo do arquivo `firestore.rules`.
   - Troque `SEU_EMAIL@gmail.com` e `EMAIL_DA_ESPOSA@gmail.com` pelos dois e-mails que vão usar o app, em letras minúsculas.
   - Clique em **Publicar**.
6. Clique na engrenagem ⚙ ao lado de "Visão geral do projeto" → **Configurações do projeto**.
   - Em **Seus apps**, clique no ícone **</>** (Web), dê o nome `financas` e clique em **Registrar app**. Não precisa marcar Hosting.
   - Vai aparecer um bloco `const firebaseConfig = { ... }`. Copie os valores para o arquivo `config.js`, no lugar de cada `COLE_AQUI`. Se preferir, me mande o bloco que eu preencho.

## 2. Publicar no GitHub Pages (onde o app fica hospedado)

1. Crie uma conta em https://github.com se ainda não tiver.
2. Clique em **+ → New repository**. Nome: `financas`. Visibilidade: **Public** (necessário no plano gratuito do Pages) → **Create repository**.
3. Na página do repositório, clique em **uploading an existing file** e arraste **todos os arquivos desta pasta**, inclusive a pasta `icons`.
   - **Não envie o `backup-financas.json`**: ele tem seus dados e o repositório é público.
   - Clique em **Commit changes**.
4. Vá em **Settings → Pages**. Em "Branch", escolha **main** e a pasta **/ (root)** → **Save**.
5. Em 1 a 2 minutos o endereço aparece no topo da página, algo como `https://SEUUSUARIO.github.io/financas/`.

## 3. Autorizar o endereço no Firebase

1. No Firebase: **Authentication → Configurações → Domínios autorizados → Adicionar domínio**.
2. Digite `SEUUSUARIO.github.io` (sem `https://` e sem `/financas`) e salve.

## 4. Instalar no celular e trazer os dados

1. Abra o endereço do app no celular.
   - **iPhone:** use o Safari → botão **Compartilhar** → **Adicionar à Tela de Início**.
   - **Android:** use o Chrome → menu **⋮** → **Instalar app**.
2. Abra o app pelo ícone novo → **Criar conta** com o seu e-mail autorizado → confirme pelo link que chega no e-mail → **Já confirmei**.
3. Vá em **Ajustes → Importar backup** e escolha o arquivo `backup-financas.json`. Todos os lançamentos atuais entram no app.
   - No iPhone, salve antes o arquivo no app **Arquivos** (por exemplo, abrindo pelo e-mail ou WhatsApp e tocando em "Salvar em Arquivos").
4. A esposa faz o mesmo: instala, cria a conta com o e-mail dela e confirma. Os dados já aparecem, não precisa importar de novo.

## Bom saber

- **Segurança:** os valores do `config.js` não são senhas. Quem protege os dados são as regras do passo 1.5, que só liberam os dois e-mails confirmados.
- **Sem internet:** o app abre e aceita lançamentos normalmente. Tudo sincroniza quando a conexão volta.
- **Atualizações:** para mudar o app, substitua os arquivos no GitHub e aumente o número de `VERSAO` no `sw.js` (por exemplo, `financas-v2`). Os celulares baixam a versão nova na próxima abertura.
- **Backup:** em **Ajustes → Exportar backup** você baixa uma cópia de tudo quando quiser.
- **Custos:** o plano gratuito do Firebase (Spark) aguenta com folga o uso de duas pessoas.
