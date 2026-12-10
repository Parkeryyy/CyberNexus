# Diagrama de atividades

__Descrição:__ Representação visual das atividades de um processo e das relações entre elas, incluindo a ordem do fluxo, possíveis decisões e caminhos alternativos. No contexto ágil, ajuda a compreender como o trabalho pode avançar da identificação de uma necessidade até a avaliação do resultado, destacando ciclos de inspeção, adaptação e feedback.

O diagrama a seguir apresenta um fluxo conceitual. Ele não define etapas obrigatórias nem corresponde a um método, equipe ou produto específico: as atividades e sua sequência podem variar conforme o contexto. Em processos ágeis, o fluxo é revisto e adaptado continuamente, e algumas atividades podem ocorrer em paralelo ou de forma recorrente.

```mermaid
flowchart TD
    A([Início]) --> B[Identificar uma necessidade ou oportunidade]
    B --> C[Selecionar e priorizar o trabalho]
    C --> D[Planejar o próximo trabalho]
    D --> E[Executar o trabalho]
    E --> F[Avaliar o resultado e obter feedback]
    F --> G{O resultado atende ao objetivo acordado?}
    G -- Não --> H[Revisar o trabalho com base no feedback]
    H --> E
    G -- Sim --> I[Disponibilizar ou dar continuidade ao resultado, quando aplicável]
    I --> J{Há novas necessidades ou aprendizados?}
    J -- Sim --> C
    J -- Não --> K([Pausar ou encerrar o fluxo])
```

O fluxo ilustra a natureza iterativa e adaptativa do trabalho ágil: resultados são avaliados, o feedback pode levar a ajustes e as prioridades podem ser atualizadas. O diagrama serve como uma visão simplificada do processo; não substitui a definição das práticas adequadas a cada contexto.