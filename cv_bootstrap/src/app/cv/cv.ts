import { Component } from "@angular/core";
import { Header } from "../header/header";
import { Contact } from "../contact/contact";
import { Experience } from "../experience/experience";
import { Formation } from "../formation/formation";

@Component({
  selector: "app-cv",
  standalone: true,
  imports: [Header, Contact, Experience, Formation],
  templateUrl: "./cv.html",
  styleUrl: "./cv.css"
})
export class Cv {}
