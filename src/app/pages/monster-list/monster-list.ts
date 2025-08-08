import { Component, computed, inject, model, signal } from '@angular/core';
import { MonsterService } from '../../services/monster/monster';
import { Monster } from '../../models/monster.model';
import { PlayingCard } from '../../components/playing-card/playing-card';
import { CommonModule } from '@angular/common';
import { SearchBar } from '../../components/search-bar/search-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-monster-list',
  imports: [PlayingCard, CommonModule, SearchBar],
  templateUrl: './monster-list.html',
  styleUrl: './monster-list.css'
})
export class MonsterList {
  private monsterService= inject(MonsterService);
  private router = inject(Router);

  monsters = signal<Monster[]>([]);
  search = model('');

  filteredMonsters = computed(()=>{
    return this.monsters().filter(monster => monster.name.includes((this.search())));
  })

  constructor(){
    this.monsters.set(this.monsterService.getAll());


  }

  addMonster(){
    this.router.navigate(['monster']);
  }

  openMonster(monster: Monster){
    this.router.navigate(['monster', monster.id]);
  }

    ngOnInit() {
    this.loadMonsters();
  }

loadMonsters() {
  this.monsters.set(this.monsterService.getAll());
}
}
