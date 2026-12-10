# Parquímetro Online

Simulador de parquímetro feito com HTML, CSS e JavaScript. O usuário digita um valor e a aplicação informa por quanto tempo ele pode estacionar e qual será o troco.

Este projeto foi **refatorado** (módulo 8) para ficar mais organizado e legível, sem alterar o comportamento original.

## Tarifas

| Valor    | Tempo   |
|----------|---------|
| R$ 1,00  | 30 min  |
| R$ 1,75  | 60 min  |
| R$ 3,00  | 120 min |

O parquímetro escolhe a maior faixa que cabe no valor inserido e devolve o troco.

## O que foi refatorado

- **Módulos ES** (`import` / `export`): o código foi dividido em arquivos com responsabilidades separadas.
- **Métodos funcionais**: `find` para achar a faixa de tarifa, `reduce` para obter o valor mínimo e `map` para montar os cards de tarifas.
- **Funções puras** em `utils.js` (formatação, validação e montagem de mensagens).
- **`addEventListener`** no JavaScript, sem eventos inline no HTML.
- **Interface dinâmica**: o resultado é atualizado na hora, sem recarregar a página.
- Correção do `charset` do HTML para `UTF-8`.

## Estrutura do projeto

```
parquimetro/
├── index.html
├── styles.css
├── README.md
└── js/
    ├── classes.js   # classe Parquimetro (regras de negócio)
    ├── utils.js     # funções auxiliares puras
    └── app.js       # código principal (DOM e eventos)
```

## Tecnologias

- HTML5
- CSS3
- JavaScript (ES Modules, POO)# Projeto parquimetro online
