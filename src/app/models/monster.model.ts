import { MonsterType } from "../utils/monster.utils";

export class Monster {

  id: number = -1
  name: string = "My Monster";
  image: string = "assets\img\pika.png";
  type: MonsterType = MonsterType.ELECTRIC
  hp: number = 40;
  figureCaption: string = "N°001 Monster";
  attackName: string = "Géo Impact";
  attackStrength: number = 60;
  attackDescription: string = "This is a long description";

  copy(): Monster{
    return Object.assign(new Monster(), this)
  }
}
