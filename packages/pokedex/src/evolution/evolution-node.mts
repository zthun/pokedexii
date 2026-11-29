import { ZType } from "../type/type.mjs";
import type { IZEvolutionTrigger } from "./evolution-trigger.mjs";
import {
  ZEvolutionTrigger,
  ZEvolutionTriggerBuilder,
  ZStatRelationship,
} from "./evolution-trigger.mjs";

/**
 * Represents a node in an evolution chain.
 */
export interface IZEvolutionNode {
  /**
   * The resource name of the Pokémon species at this stage.
   */
  species: string;

  /**
   * The possible next stages. The list is empty at the end of a branch.
   */
  next: IZEvolutionNode[];

  /**
   * The alternative ways to reach this stage from the previous one.
   * Each trigger groups the requirements for one way to evolve. The first
   * stage of the chain has no incoming evolution.
   */
  triggers: IZEvolutionTrigger[];
}

/**
 * Builds an evolution stage with incoming triggers and branches to later stages.
 */
export class ZEvolutionNodeBuilder {
  private _node: IZEvolutionNode;

  /**
   * Initializes a new instance of this object.
   *
   * Starts with a placeholder species and no triggers or branches.
   */
  public constructor() {
    this._node = {
      next: [],
      triggers: [],
      species: "missingno",
    };
  }

  /**
   * Sets the pokemon involved with the evolution.
   *
   * @param name -
   *        The name of the involved pokemon.
   *
   * @returns
   *        This object.
   */
  public species(name: string) {
    this._node.species = name;
    return this;
  }

  /**
   * Sets the possible next evolution options in the evolution phase.
   *
   * @param phases -
   *        The list of possible evolutions from this phase.
   *
   * @returns
   *        This object.
   */
  public next(phases: IZEvolutionNode[]) {
    this._node.next = phases;
    return this;
  }

  /**
   * Adds another possible evolution option.
   *
   * @param next -
   *        The option to add.
   *
   * @returns
   *        This object.
   */
  public option(next: IZEvolutionNode) {
    return this.next(this._node.next.concat([next]));
  }

  /**
   * Replaces the alternative triggers that lead to this stage.
   *
   * @param triggers -
   *        The list of triggers.
   *
   * @returns
   *        This object.
   */
  public triggers(triggers: IZEvolutionTrigger[]) {
    this._node.triggers = triggers;
    return this;
  }

  /**
   * Constructs the evolution node for Ralts.
   *
   * @returns
   *        This object.
   */
  public ralts() {
    return this.species("ralts").option(
      new ZEvolutionNodeBuilder().kirlia().build(),
    );
  }

  /**
   * Constructs the evolution chain for Kirlia
   *
   * @returns
   *        This object.
   */
  public kirlia() {
    return this.species("kirlia")
      .option(new ZEvolutionNodeBuilder().gardevoir().build())
      .option(new ZEvolutionNodeBuilder().gallade().build())
      .trigger(new ZEvolutionTriggerBuilder().level(20).build());
  }

  /**
   * Constructs the evolution chain for Gardevoir.
   *
   * @returns
   *        This object.
   */
  public gardevoir() {
    return this.species("gardevoir").trigger(
      new ZEvolutionTriggerBuilder().level(30).build(),
    );
  }

  /**
   * Constructs the evolution chain for Gallade.
   *
   * @returns
   *        This object.
   */
  public gallade() {
    return this.species("gallade").trigger(
      new ZEvolutionTriggerBuilder().male().item("dawn-stone").build(),
    );
  }

  /**
   * Constructs the evolution chain for Feebas.
   *
   * @returns
   *        This object.
   */
  public feebas() {
    return this.species("feebas").option(
      new ZEvolutionNodeBuilder().milotic().build(),
    );
  }

  /**
   * Constructs the evolution chain for Milotic.
   *
   * @returns
   *        This object.
   */
  public milotic() {
    return this.species("milotic")
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.LevelUp)
          .beauty(171)
          .build(),
      )
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.Trade)
          .held("prism-scale")
          .build(),
      )
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.LevelUp)
          .beauty(170)
          .build(),
      );
  }

  /**
   * Constructs the evolution chain for Eevee.
   *
   * @returns
   *        This object.
   */
  public eevee() {
    return this.species("eevee")
      .option(new ZEvolutionNodeBuilder().vaporeon().build())
      .option(new ZEvolutionNodeBuilder().jolteon().build())
      .option(new ZEvolutionNodeBuilder().flareon().build())
      .option(new ZEvolutionNodeBuilder().espeon().build())
      .option(new ZEvolutionNodeBuilder().umbreon().build())
      .option(new ZEvolutionNodeBuilder().leafeon().build())
      .option(new ZEvolutionNodeBuilder().glaceon().build())
      .option(new ZEvolutionNodeBuilder().sylveon().build());
  }

  /**
   * Constructs the evolution chain for Vaporeon.
   *
   * @returns
   *        This object.
   */
  public vaporeon() {
    return this.species("vaporeon").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.UseItem)
        .item("water-stone")
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Jolteon.
   *
   * @returns
   *        This object.
   */
  public jolteon() {
    return this.species("jolteon").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.UseItem)
        .item("thunder-stone")
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Flareon.
   *
   * @returns
   *        This object.
   */
  public flareon() {
    return this.species("flareon").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.UseItem)
        .item("fire-stone")
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Espeon.
   *
   * @returns
   *        This object.
   */
  public espeon() {
    return this.species("espeon").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.LevelUp)
        .happiness(160)
        .time("day")
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Umbreon.
   *
   * @returns
   *        This object.
   */
  public umbreon() {
    return this.species("umbreon").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.LevelUp)
        .happiness(160)
        .time("night")
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Leafeon.
   *
   * @returns
   *        This object.
   */
  public leafeon() {
    return this.species("leafeon")
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.LevelUp)
          .location("eterna-forest")
          .build(),
      )
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.LevelUp)
          .location("pinwheel-forest")
          .build(),
      )
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.LevelUp)
          .location("kalos-route-20")
          .build(),
      )
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.UseItem)
          .item("leaf-stone")
          .build(),
      );
  }

  /**
   * Constructs the evolution chain for Glaceon.
   *
   * @returns
   *        This object.
   */
  public glaceon() {
    return this.species("glaceon")
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.LevelUp)
          .location("sinnoh-route-217")
          .build(),
      )
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.LevelUp)
          .location("twist-mountain")
          .build(),
      )
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.LevelUp)
          .location("frost-cavern")
          .build(),
      )
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.UseItem)
          .item("ice-stone")
          .build(),
      );
  }

  /**
   * Adds the sample evolution requirements for Sylveon.
   *
   * @returns
   *        This object.
   */
  public sylveon() {
    return this.species("sylveon")
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.LevelUp)
          .affection(2)
          .moveType(ZType.Fairy)
          .build(),
      )
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.LevelUp)
          .happiness(160)
          .moveType(ZType.Fairy)
          .build(),
      );
  }

  /**
   * Constructs the evolution chain for Tangela.
   *
   * @returns
   *        This object.
   */
  public tangela() {
    return this.species("tangela").option(
      new ZEvolutionNodeBuilder().tangrowth().build(),
    );
  }

  /**
   * Constructs the evolution chain for Tangrowth.
   *
   * @returns
   *        This object.
   */
  public tangrowth() {
    return this.species("tangrowth").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.LevelUp)
        .move("ancient-power")
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Mantyke.
   *
   * @returns
   *        This object.
   */
  public mantyke() {
    return this.species("mantyke").option(
      new ZEvolutionNodeBuilder().mantine().build(),
    );
  }

  /**
   * Constructs the evolution chain for Mantine.
   *
   * @returns
   *        This object.
   */
  public mantine() {
    return this.species("mantine").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.LevelUp)
        .partySpecies("remoraid")
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Pancham.
   *
   * @returns
   *        This object.
   */
  public pancham() {
    return this.species("pancham").option(
      new ZEvolutionNodeBuilder().pangoro().build(),
    );
  }

  /**
   * Constructs the evolution chain for Pangoro.
   *
   * @returns
   *        This object.
   */
  public pangoro() {
    return this.species("pangoro").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.LevelUp)
        .partyType(ZType.Dark)
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Shelmet.
   *
   * @returns
   *        This object.
   */
  public shelmet() {
    return this.species("shelmet").option(
      new ZEvolutionNodeBuilder().accelgor().build(),
    );
  }

  /**
   * Constructs the evolution chain for Accelgor.
   *
   * @returns
   *        This object.
   */
  public accelgor() {
    return this.species("accelgor").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.Trade)
        .trade("karrablast")
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Tyrogue.
   *
   * @returns
   *        This object.
   */
  public tyrogue() {
    return this.species("tyrogue")
      .option(new ZEvolutionNodeBuilder().hitmonlee().build())
      .option(new ZEvolutionNodeBuilder().hitmonchan().build())
      .option(new ZEvolutionNodeBuilder().hitmontop().build());
  }

  /**
   * Constructs the evolution chain for Hitmonlee.
   *
   * @returns
   *        This object.
   */
  public hitmonlee() {
    return this.species("hitmonlee").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.LevelUp)
        .level(20)
        .stats(ZStatRelationship.AttackGreaterThanDefense)
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Hitmonchan.
   *
   * @returns
   *        This object.
   */
  public hitmonchan() {
    return this.species("hitmonchan").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.LevelUp)
        .level(20)
        .stats(ZStatRelationship.AttackLessThanDefense)
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Hitmontop.
   *
   * @returns
   *        This object.
   */
  public hitmontop() {
    return this.species("hitmontop").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.LevelUp)
        .level(20)
        .stats(ZStatRelationship.AttackEqualToDefense)
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Inkay.
   *
   * @returns
   *        This object.
   */
  public inkay() {
    return this.species("inkay").option(
      new ZEvolutionNodeBuilder().malamar().build(),
    );
  }

  /**
   * Constructs the evolution chain for Malamar.
   *
   * @returns
   *        This object.
   */
  public malamar() {
    return this.species("malamar").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.LevelUp)
        .level(30)
        .turnUpsideDown()
        .build(),
    );
  }

  /**
   * Constructs the evolution chain for Goomy.
   *
   * @returns
   *        This object.
   */
  public goomy() {
    return this.species("goomy").option(
      new ZEvolutionNodeBuilder().sliggoo().build(),
    );
  }

  /**
   * Constructs the evolution chain for Sliggoo.
   *
   * @returns
   *        This object.
   */
  public sliggoo() {
    return this.species("sliggoo")
      .option(new ZEvolutionNodeBuilder().goodra().build())
      .trigger(
        new ZEvolutionTriggerBuilder()
          .name(ZEvolutionTrigger.LevelUp)
          .level(40)
          .build(),
      );
  }

  /**
   * Constructs the evolution chain for Goodra.
   *
   * @returns
   *        This object.
   */
  public goodra() {
    return this.species("goodra").trigger(
      new ZEvolutionTriggerBuilder()
        .name(ZEvolutionTrigger.LevelUp)
        .level(50)
        .rain()
        .build(),
    );
  }

  /**
   * Adds a trigger mechanism for evolution.
   *
   * @param trigger -
   *        The trigger mechanism to add.
   *
   * @returns
   *        This object.
   */
  public trigger(trigger: IZEvolutionTrigger) {
    return this.triggers(this._node.triggers.concat([trigger]));
  }

  /**
   * Builds the evolution object.
   *
   * @returns
   *        A deep copy of the current evolution node.
   */
  public build(): IZEvolutionNode {
    return structuredClone(this._node);
  }
}
