import type { IZResource } from "../resource/resource.mjs";

/**
 * Type names used for Pokémon, damage relations, and evolution requirements.
 */
export enum ZType {
  Bug = "bug",
  Dark = "dark",
  Dragon = "dragon",
  Electric = "electric",
  Fairy = "fairy",
  Fighting = "fighting",
  Fire = "fire",
  Flying = "flying",
  Ghost = "ghost",
  Grass = "grass",
  Ground = "ground",
  Ice = "ice",
  Normal = "normal",
  Poison = "poison",
  Psychic = "psychic",
  Rock = "rock",
  Shadow = "shadow",
  Steel = "steel",
  Unknown = "unknown",
  Water = "water",
  Stellar = "stellar",
}

/**
 * A Pokémon type and its offensive and defensive damage relations.
 */
export interface IZType extends IZResource<ZType> {
  /**
   * Attacking types that deal double damage to this type.
   */
  doubleDamageFrom: ZType[];

  /**
   * Defending types that take double damage from this type.
   */
  doubleDamageTo: ZType[];

  /**
   * Attacking types that deal half damage to this type.
   */
  halfDamageFrom: ZType[];

  /**
   * Defending types that take half damage from this type.
   */
  halfDamageTo: ZType[];

  /**
   * Attacking types that deal zero damage to this type.
   */
  noDamageFrom: ZType[];

  /**
   * Defending types that take zero damage from this type.
   */
  noDamageTo: ZType[];

  /**
   * The URL path for the type icon.
   */
  artwork: string;
}

/**
 * Builds a type record with damage relations and an icon path.
 */
export class ZTypeBuilder {
  private _type: IZType;

  /**
   * Initializes a new instance of this object.
   *
   * Starts with the unknown type and empty damage relation lists.
   */
  public constructor() {
    this._type = {
      id: 0,
      slug: ZType.Unknown,
      doubleDamageFrom: [],
      doubleDamageTo: [],
      halfDamageFrom: [],
      halfDamageTo: [],
      noDamageFrom: [],
      noDamageTo: [],
      artwork: "/images/types/normal.png",
    };
  }

  /**
   * Sets the type ID.
   *
   * @param id -
   *        The numeric type ID.
   * @returns
   *        This builder.
   */
  public id(id: number) {
    this._type.id = id;
    return this;
  }

  /**
   * Sets the type name and updates the icon path.
   *
   * @param type -
   *        The type name used in the icon filename.
   * @returns
   *        This builder.
   */
  public name(type: ZType) {
    this._type.slug = type;
    this._type.artwork = `/images/types/${type}.png`;
    return this;
  }

  /**
   * Replaces the incoming double-damage damage relation list.
   *
   * @param type -
   *        Attacking types that deal double damage to this type.
   * @returns
   *        This builder.
   */
  public doubleDamageFrom(type: ZType[]) {
    this._type.doubleDamageFrom = type;
    return this;
  }

  /**
   * Replaces the outgoing double-damage damage relation list.
   *
   * @param type -
   *        Defending types that take double damage from this type.
   * @returns
   *        This builder.
   */
  public doubleDamageTo(type: ZType[]) {
    this._type.doubleDamageTo = type;
    return this;
  }

  /**
   * Replaces the incoming half-damage damage relation list.
   *
   * @param type -
   *        Attacking types that deal half damage to this type.
   * @returns
   *        This builder.
   */
  public halfDamageFrom(type: ZType[]) {
    this._type.halfDamageFrom = type;
    return this;
  }

  /**
   * Replaces the outgoing half-damage damage relation list.
   *
   * @param type -
   *        Defending types that take half damage from this type.
   * @returns
   *        This builder.
   */
  public halfDamageTo(type: ZType[]) {
    this._type.halfDamageTo = type;
    return this;
  }

  /**
   * Replaces the incoming zero-damage damage relation list.
   *
   * @param type -
   *        Attacking types that deal zero damage to this type.
   * @returns
   *        This builder.
   */
  public noDamageFrom(type: ZType[]) {
    this._type.noDamageFrom = type;
    return this;
  }

  /**
   * Replaces the outgoing zero-damage damage relation list.
   *
   * @param type -
   *        Defending types that take zero damage from this type.
   * @returns
   *        This builder.
   */
  public noDamageTo(type: ZType[]) {
    this._type.noDamageTo = type;
    return this;
  }

  /**
   * Applies the built-in Electric type data.
   *
   * @returns
   *        This builder.
   */
  public electric() {
    return this.id(13)
      .name(ZType.Electric)
      .doubleDamageFrom([ZType.Ground])
      .doubleDamageTo([ZType.Flying, ZType.Water])
      .halfDamageFrom([ZType.Flying, ZType.Steel, ZType.Electric])
      .halfDamageTo([ZType.Grass, ZType.Electric])
      .noDamageTo([ZType.Ground]);
  }

  /**
   * Applies the built-in Rock type data.
   *
   * @returns
   *        This builder.
   */
  public rock() {
    return this.id(6)
      .name(ZType.Rock)
      .doubleDamageFrom([
        ZType.Fighting,
        ZType.Ground,
        ZType.Steel,
        ZType.Water,
        ZType.Grass,
      ])
      .doubleDamageTo([ZType.Flying, ZType.Bug, ZType.Fire, ZType.Ice])
      .halfDamageFrom([ZType.Normal, ZType.Flying, ZType.Poison, ZType.Fire])
      .halfDamageTo([ZType.Fighting, ZType.Ground, ZType.Steel]);
  }

  /**
   * Applies the built-in Water type data.
   *
   * @returns
   *        This builder.
   */
  public water() {
    return this.id(11)
      .name(ZType.Water)
      .doubleDamageFrom([ZType.Grass, ZType.Electric])
      .doubleDamageTo([ZType.Ground, ZType.Rock, ZType.Fire])
      .halfDamageFrom([ZType.Steel, ZType.Fire, ZType.Water, ZType.Ice])
      .halfDamageTo([ZType.Water, ZType.Grass, ZType.Dragon]);
  }

  /**
   * Applies the built-in Ground type data.
   *
   * @returns
   *        This builder.
   */
  public ground() {
    return this.id(5)
      .name(ZType.Ground)
      .doubleDamageFrom([ZType.Water, ZType.Grass, ZType.Ice])
      .doubleDamageTo([
        ZType.Poison,
        ZType.Rock,
        ZType.Steel,
        ZType.Fire,
        ZType.Electric,
      ])
      .halfDamageFrom([ZType.Poison, ZType.Rock])
      .halfDamageTo([ZType.Bug, ZType.Grass])
      .noDamageFrom([ZType.Electric])
      .noDamageTo([ZType.Flying]);
  }

  /**
   * Applies the built-in Fire type data.
   *
   * @returns
   *        This builder.
   */
  public fire() {
    return this.id(10)
      .name(ZType.Fire)
      .doubleDamageFrom([ZType.Ground, ZType.Rock, ZType.Water])
      .doubleDamageTo([ZType.Bug, ZType.Steel, ZType.Grass, ZType.Ice])
      .halfDamageFrom([
        ZType.Bug,
        ZType.Steel,
        ZType.Fire,
        ZType.Grass,
        ZType.Ice,
        ZType.Fairy,
      ])
      .halfDamageTo([ZType.Rock, ZType.Fire, ZType.Water, ZType.Dragon]);
  }

  /**
   * Applies the built-in Flying type data.
   *
   * @returns
   *        This builder.
   */
  public flying() {
    return this.id(3)
      .name(ZType.Flying)
      .doubleDamageFrom([ZType.Rock, ZType.Electric, ZType.Ice])
      .doubleDamageTo([ZType.Fighting, ZType.Bug, ZType.Grass])
      .halfDamageFrom([ZType.Fighting, ZType.Bug, ZType.Grass])
      .halfDamageTo([ZType.Rock, ZType.Steel, ZType.Electric])
      .noDamageFrom([ZType.Ground]);
  }

  /**
   * Builds a type record.
   *
   * @returns
   *        A deep copy of the current type record.
   */
  public build(): IZType {
    return structuredClone(this._type);
  }
}
