export enum MonsterType {
  PLANT = "plant",
  ELECTRIC = "electric",
  FIRE = "fire",
  WATER = "water",
}

export interface IMonsterProperties {
  imageUrl: string;
  color: string;
}

export const MonsterTypeProperties: {[key: string]: IMonsterProperties} = {
  [MonsterType.PLANT]:{
    imageUrl: 'assets/img/plant-ball.jpg',
    color: 'rgba(135,255,124)'
  },
    [MonsterType.ELECTRIC]:{
    imageUrl: 'assets/img/energy-ball.jpg',
    color: 'rgba(255,255,104)'
  },
    [MonsterType.FIRE]:{
    imageUrl: 'assets/img/fire-ball.png',
    color: 'rgba(255,104,104)'
  },
    [MonsterType.WATER]:{
    imageUrl: 'assets/img/water-ball.jpg',
    color: 'rgba(118, 234, 255)'
  },

}
