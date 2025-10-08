import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Tarea4';
  
  numero1!: number;
  numero2!: number;
  operacion: string = '+';
  resultado!: number;

  resolver() {
    switch (this.operacion) {
      case '+':
        this.resultado = this.numero1 + this.numero2;
        break;
      case '-':
        this.resultado = this.numero1 - this.numero2;
        break;
      case '*':
        this.resultado = this.numero1 * this.numero2;
        break;
      case '/':
        if (this.numero2 !== 0) {
          this.resultado = this.numero1 / this.numero2;
        } else {
          alert("No se puede dividir entre 0");
          this.resultado = 0;
        }
        break;
      default:
        this.resultado = 0;
    }
  }
}
