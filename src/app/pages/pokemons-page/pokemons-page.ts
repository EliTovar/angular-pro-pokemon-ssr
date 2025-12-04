import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'pokemons-page',
  standalone: true,
  imports: [],
  templateUrl: './pokemons-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PokemonsPage implements OnInit{ 

  private title = inject(Title)
  private meta = inject(Meta)

  ngOnInit(): void {
    this.title.setTitle('Pokemons Page');
    this.meta.updateTag({ 
      name: 'description', 
      content: 'Este es mi Pokemons Page' 
    });
    this.meta.updateTag({ name: 'og:title', conect: 'Este es mi Pokemons Page' });
    this.meta.updateTag({ name: 'keywords', 
      conect: 'Hola, Mundo, Fernando, Herrera, Curso,  Angular, PRO' 
    });
  }
}