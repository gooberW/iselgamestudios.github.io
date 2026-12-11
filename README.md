# IGS Website

O site foi recontruído em React e, por isso, é mais fácil adicionar conteúdo, sendo apenas preciso escrever nos ficheiros `JSON` inseridos na pasta `data`.

## Pré Requesitos
- Instalar npm
- Instalar o vite [`npm install vite`]
- Instalar o Router [`npm install react-router-dom`]

Para começar a desenvolver, correr `npm run dev` no terminal.

## Deploy

Para enviar as mudanças para o github e atualziar o site, correr `npm run deploy` no terminal.

## Eventos

Para adicionar um evento, basta adicionar uma entrada no ficheiro `data/events.json`, que segue a seguinte estrutura:

```
{
  "cover": "src/assets/vroom_vroom_banner.png",
  "title": "Vroom Vroom Jam Gathering",
  "date": "20/03/2026",
  "type": "Gathering",
  "guest": "ISEL CarSim",
  "location": "ISEL",
  "isWide": true
}
```

Os eventos adicionados são automaticamente marcados como "Expirados" a partir do momento que a data indicada é ultrapassada.

## Projetos

De uma forma semelhante, os projetos são inseridos no ficheiro `data/projects.json`, que segue a seguinte estrutura:

```
{
  "href":"https://masterkun.itch.io/nature-strikes-back/devlog/1423286/nature-strikes-back-demo",
  "cover":"src/assets/nsb/nsb_banner.jpg",
  "title":"Nature Strikes Back",
  "descPT": "Originalmente desenvolvido durante uma game jam...",
  "descEN": "Originally developed during a game jam...", 
  "status":"Ongoing"
}
```

## Showcase

Este espaço serve para dar visibilidade a jogos feitos por membros do núcleo. Os jogos
são compostos apenas por um `link` e por uma imagem de capa.

## Equipa

Membros da equipa podem ser adicionados no ficheiro `data/team`, que segue a seguinte estrutura:

```
{
  "name": "Gabriel Teixeira",
  "rolePT": "Cofundador, Diretor Criativo",
  "roleEN": "Cofounder, Creative Director",
  "photo": "src/assets/team/gabrielrt.jpg",
  "href": "https://gooberw.github.io/portfolio"
}
```
