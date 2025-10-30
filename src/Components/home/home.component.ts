import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ResourcesComponent } from '../resources/resources.component';
import { StepsSectionComponent } from '../steps-section/steps-section.component';
import { DirectoryComponent } from '../directory/directory.component';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, ResourcesComponent, StepsSectionComponent, DirectoryComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
