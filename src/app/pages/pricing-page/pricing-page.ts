import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'page-pricing',
  standalone: true,
  imports: [],
  templateUrl: './pricing-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PricingPage implements OnInit{ 

  private title = inject(Title)
  private meta = inject(Meta)

  ngOnInit(): void {
    // document.title = 'Pricing Page';
    this.title.setTitle('Pricing Page');
    this.meta.updateTag({ 
      name: 'description', 
      content: 'Este es mi Pricing Page' 
    });
    this.meta.updateTag({ name: 'og:title', conect: 'Este es mi Pricing Page' });
    this.meta.updateTag({ name: 'keywords', 
      conect: 'Hola, Mundo, Fernando, Herrera, Curso,  Angular, PRO' 
    });
  }
}