import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Cv } from "./cv/cv";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, Cv],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.css"
})
export class AppComponent {
  title = "cv_bootstrap";
}
