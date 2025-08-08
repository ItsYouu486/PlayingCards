import { MonsterType, MonsterTypeProperties } from './../../utils/monster.utils';
import { Component, computed, input, Input, type InputSignal } from '@angular/core';
import { Monster } from '../../models/monster.model';

@Component({
  selector: 'app-playing-card',
  imports: [],
  templateUrl: './playing-card.html',
  styleUrl: './playing-card.css'
})
export class PlayingCard {

  monster = input(new Monster());
  monsterTypeIcon = computed(()=>{
    return MonsterTypeProperties[this.monster().type].imageUrl;
  })
  backgroungColor = computed(()=>{
    return MonsterTypeProperties[this.monster().type].color
  })


}
