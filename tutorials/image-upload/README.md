# Image Upload

Aplicação web para enviar, visualizar e excluir imagens, desenvolvida como projeto de estudo a partir do tutorial de Diego Fernandes na Rocketseat. A interface permite selecionar ou arrastar imagens e acompanhar o progresso de cada envio. A API aceita JPEG, PNG e GIF de até 2 MiB por arquivo.

## Tecnologias

- [Frontend](./frontend) com React, Styled Components, React Dropzone e Axios.
- [Backend](./backend) com Node.js, Express e Multer. O MongoDB, acessado via Mongoose, guarda os metadados das imagens.

## Como rodar localmente

Você precisa de Node.js, Yarn Classic (1.x) e uma instância do MongoDB em execução. Rode os comandos a seguir a partir da raiz do projeto, em dois terminais.

1. No arquivo `backend/.env`, ajuste estas variáveis para usar o armazenamento em disco:

   ```dotenv
   APP_URL=http://localhost:3333
   MONGO_URL=mongodb://127.0.0.1:27017/image-upload
   STORAGE_TYPE=local
   ```

2. Inicie a API:

   ```sh
   cd backend
   yarn install --frozen-lockfile
   mkdir -p tmp/uploads
   yarn dev
   ```

3. Em outro terminal, inicie a interface:

   ```sh
   cd frontend
   yarn install --frozen-lockfile
   NODE_OPTIONS=--openssl-legacy-provider yarn start
   ```

   O comando acima usa a sintaxe de shells Unix. A opção de OpenSSL mantém a compatibilidade do Webpack 4, usado pelo Create React App deste projeto, com o Node.js 20.

Abra [http://localhost:3000](http://localhost:3000). O frontend usa a API em `http://localhost:3333`. No modo local, os arquivos ficam em `backend/tmp/uploads` e são servidos em `/files`.

O código também inclui uma integração com Amazon S3. Para usar esse modo, configure as credenciais e a região da AWS, defina `STORAGE_TYPE=s3` e ajuste o nome do bucket para o mesmo valor na [configuração de upload](./backend/src/config/multer.js) e no [modelo Post](./backend/src/models/Post.js).

## Rotas da API

| Método | Rota | Operação |
| --- | --- | --- |
| GET | `/posts` | Lista as imagens enviadas. |
| POST | `/posts` | Envia uma imagem no campo `file` de um formulário `multipart/form-data`. |
| DELETE | `/posts/:id` | Exclui a imagem e seu registro. |

## Tutorial original

- [Upload de arquivos: back-end com NodeJS](https://www.youtube.com/watch?v=MkkbUfcZUZM)
- [Upload de arquivos: front-end com ReactJS](https://www.youtube.com/watch?v=G5UZmvkLWSQ)
