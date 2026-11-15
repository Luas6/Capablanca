import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { ClubComponent } from './club.component';
import { NoticiasService } from '../actualidad/noticias.service';

describe('ClubComponent', () => {
  let component: ClubComponent;
  let fixture: ComponentFixture<ClubComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ClubComponent],
      imports: [RouterTestingModule],
      providers: [NoticiasService]
    });
    fixture = TestBed.createComponent(ClubComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('muestra tres noticias recientes que tengan imagen', () => {
    expect(component.noticiasRecientes.length).toBe(3);
    expect(component.noticiasRecientes.every(noticia => noticia.imagenes?.length)).toBeTrue();
  });
});
