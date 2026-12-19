import { ZGender } from "../gender/gender.mjs";
import type { IZResource } from "../resource/resource.mjs";
import type { ZType } from "../type/type.mjs";

/**
 * Actions or events that can initiate an evolution.
 */
export enum ZEvolutionTrigger {
  AgileStyleMove = "agile-style-move",
  LevelUp = "level-up",
  Other = "other",
  RecoilDamage = "recoil-damage",
  Shed = "shed",
  Spin = "spin",
  StrongStyleMove = "strong-style-move",
  TakeDamage = "take-damage",
  ThreeCriticalHits = "three-critical-hits",
  TowerOfDarkness = "tower-of-darkness",
  TowerOfWaters = "tower-of-waters",
  Trade = "trade",
  UseItem = "use-item",
}

/**
 * Compares Attack with Defense for a stat-based evolution.
 */
export enum ZStatRelationship {
  AttackEqualToDefense = 0,
  AttackGreaterThanDefense = 1,
  AttackLessThanDefense = -1,
}

/**
 * One evolution action and its additional requirements.
 */
export interface IZEvolutionTrigger extends IZResource<ZEvolutionTrigger> {
  /**
   * The minimum affection required.
   */
  affection?: number;
  /**
   * The minimum beauty required.
   */
  beauty?: number;
  /**
   * The required gender.
   */
  gender?: ZGender;
  /**
   * The minimum happiness required.
   */
  happiness?: number;
  /**
   * The name of the item that must be held.
   */
  held?: string;
  /**
   * The name of the item that must be used.
   */
  item?: string;
  /**
   * The minimum level required.
   */
  level?: number;
  /**
   * The resource name of the required location.
   */
  location?: string;
  /**
   * The name of the move that must be known.
   */
  move?: string;
  /**
   * The type of a move that must be known.
   */
  moveType?: ZType;
  /**
   * The species that must be present in the party.
   */
  partySpecies?: string;
  /**
   * The type that must be present in the party.
   */
  partyType?: ZType;
  /**
   * Whether rain is required.
   */
  rain: boolean;
  /**
   * The required comparison between Attack and Defense.
   */
  stats?: ZStatRelationship;
  /**
   * The required time of day, such as `day` or `night`.
   */
  time?: string;
  /**
   * The species that must be received in a trade.
   */
  trade?: string;
  /**
   * Whether the device must be turned upside down.
   */
  turnUpsideDown: boolean;
}

/**
 * Builds an evolution trigger with optional requirements.
 */
export class ZEvolutionTriggerBuilder {
  private _trigger: IZEvolutionTrigger;

  /**
   * Initializes a new instance of this object.
   *
   * Starts with the Other trigger and no additional requirements.
   */
  public constructor() {
    this._trigger = {
      id: 0,
      slug: ZEvolutionTrigger.Other,
      rain: false,
      turnUpsideDown: false,
    };
  }

  /**
   * Sets the id of the trigger.
   *
   * @param id -
   *        The id of the trigger.
   *
   * @returns
   *        This object.
   */
  public id(id: number) {
    this._trigger.id = id;
    return this;
  }

  /**
   * Sets the overall trigger strategy for this evolution trigger.
   *
   * @param trigger -
   *        The trigger description.
   *
   * @returns
   *        This object.
   */
  public name(trigger: ZEvolutionTrigger) {
    this._trigger.slug = trigger;
    return this;
  }

  /**
   * Sets a minimum affection requirement.
   *
   * @param affection -
   *        The value to set.
   *
   * @returns
   *        This object.
   */
  public affection(affection: number) {
    this._trigger.affection = affection;
    return this;
  }

  /**
   * Sets a minimum beauty requirement.
   *
   * @param beauty -
   *        The value to set.
   *
   * @returns
   *        This object.
   */
  public beauty(beauty: number) {
    this._trigger.beauty = beauty;
    return this;
  }

  /**
   * Sets a gender requirement.
   *
   * @param gender -
   *        The gender requirement.
   *
   * @returns
   *        This object.
   */
  public gender(gender: ZGender) {
    this._trigger.gender = gender;
    return this;
  }

  /**
   * Sets a male gender requirement.
   *
   * @returns
   *        This object.
   */
  public male = this.gender.bind(this, ZGender.Male);

  /**
   * Sets a female gender requirement.
   *
   * @returns
   *        This object.
   */
  public female = this.gender.bind(this, ZGender.Female);

  /**
   * Sets a genderless requirement.
   *
   * @returns
   *        This object.
   */
  public genderless = this.gender.bind(this, ZGender.Genderless);

  /**
   * Sets a minimum happiness requirement.
   *
   * @param happiness -
   *        The value to set.
   *
   * @returns
   *        This object.
   */
  public happiness(happiness: number) {
    this._trigger.happiness = happiness;
    return this;
  }

  /**
   * Sets a held item requirement.
   *
   * @param held -
   *        The item to hold.
   *
   * @returns
   *        This object.
   */
  public held(held: string) {
    this._trigger.held = held;
    return this;
  }

  /**
   * Sets an item-use requirement.
   *
   * @param item -
   *        The item to use.
   *
   * @returns
   *        This object.
   */
  public item(item: string) {
    this._trigger.item = item;
    return this;
  }

  /**
   * Sets a move requirement.
   *
   * @param move -
   *        The move to know.
   *
   * @returns
   *        This object.
   */
  public move(move: string) {
    this._trigger.move = move;
    return this;
  }

  /**
   * Sets a move type requirement.
   *
   * @param type -
   *        The move type to know.
   *
   * @returns
   *        This object.
   */
  public moveType(type: ZType) {
    this._trigger.moveType = type;
    return this;
  }

  /**
   * Sets a level requirement.
   *
   * @param level -
   *        The level to reach.
   *
   * @returns
   *        This object.
   */
  public level(level: number) {
    this._trigger.level = level;
    return this;
  }

  /**
   * Sets a location requirement.
   *
   * @param location -
   *        The location to enter.
   *
   * @returns
   *        This object.
   */
  public location(location: string) {
    this._trigger.location = location;
    return this;
  }

  /**
   * Sets a party species requirement.
   *
   * @param species -
   *        The species requirement.
   *
   * @returns
   *        This object.
   */
  public partySpecies(species: string) {
    this._trigger.partySpecies = species;
    return this;
  }

  /**
   * Sets a party type requirement.
   *
   * @param type -
   *        The type requirement.
   *
   * @returns
   *        This object.
   */
  public partyType(type: ZType) {
    this._trigger.partyType = type;
    return this;
  }

  /**
   * Sets the weather requirement.
   *
   * @param rain -
   *        Whether rain is required. Defaults to true.
   *
   * @returns
   *        This object.
   */
  public rain(rain = true) {
    this._trigger.rain = rain;
    return this;
  }

  /**
   * Sets the physical stats relationship.
   *
   * This is the relationship between attack and
   * defense.
   *
   * @param stats -
   *        The required stats.
   *
   * @returns
   *        This object.
   */
  public stats(stats: ZStatRelationship) {
    this._trigger.stats = stats;
    return this;
  }

  /**
   * Sets the time of day requirement.
   *
   * @param time -
   *        The time of day requirement.
   *
   * @returns
   *        This object.
   */
  public time(time: string) {
    this._trigger.time = time;
    return this;
  }

  /**
   * Sets a trade requirement.
   *
   * @param species -
   *        The species that must be received in the trade.
   *
   * @returns
   *        This object.
   */
  public trade(species: string) {
    this._trigger.trade = species;
    return this;
  }

  /**
   * Sets whether the device must be turned upside down.
   *
   * @param turn -
   *        Whether the device must be inverted. Defaults to true.
   *
   * @returns
   *        This object.
   */
  public turnUpsideDown(turn = true) {
    this._trigger.turnUpsideDown = turn;
    return this;
  }

  /**
   * Builds the evolution trigger object.
   *
   * @returns
   *        A deep copy of the trigger object.
   */
  public build(): IZEvolutionTrigger {
    return structuredClone(this._trigger);
  }
}
