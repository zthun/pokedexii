# Evolution

Model a species’ evolution as a tree of possible stages. Each stage describes
how it can be reached and which branches come next.

## Exports

| Export                                                | Kind      | Description                                                     |
| ----------------------------------------------------- | --------- | --------------------------------------------------------------- |
| [`IZEvolution`](./evolution.mts)                      | Interface | An evolution chain and its first stage.                         |
| [`ZEvolutionBuilder`](./evolution.mts)                | Class     | Builds chains and provides sample evolution lines.              |
| [`IZEvolutionNode`](./evolution-node.mts)             | Interface | A species at one stage, with incoming triggers and next stages. |
| [`ZEvolutionNodeBuilder`](./evolution-node.mts)       | Class     | Builds stages and connects them into branches.                  |
| [`IZEvolutionTrigger`](./evolution-trigger.mts)       | Interface | An evolution action and its requirements.                       |
| [`ZEvolutionTrigger`](./evolution-trigger.mts)        | Enum      | Actions such as leveling up, trading, or using an item.         |
| [`ZEvolutionTriggerBuilder`](./evolution-trigger.mts) | Class     | Builds triggers with additional requirements.                   |
| [`ZStatRelationship`](./evolution-trigger.mts)        | Enum      | Compares Attack with Defense.                                   |
