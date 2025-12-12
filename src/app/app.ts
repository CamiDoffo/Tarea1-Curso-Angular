import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  nombre = 'Camila';
  text = 'La sabiduría nunca sobra.';
  estacion = "invierno";
  source = '/invierno.jpg';
  cambiarEstacion(){
    if(this.estacion === "invierno"){
      this.estacion = "verano"
      this.source = '/verano.jpg'
    } else{
      this.estacion = "invierno"
      this.source = 'invierno.jpg'
    }
  }
}
