import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Step {
  title: string;
  description: string;
  articles: string;
  image: string;
}

@Component({
  selector: 'app-steps-section',
  imports: [CommonModule],
  templateUrl: './steps-section.component.html',
  styleUrl: './steps-section.component.scss'
})
export class StepsSectionComponent {

    steps: Step[] = [
    {
      title: 'Choose Your Top 5 Colleges',
      description: 'Narrow your focus to five schools where you could see yourself thriving — on stage, in class, and in community.',
      articles: 'articles',
      image: 'https://cdn.prod.website-files.com/6817b051f69dc64dbdb788c6/6833f6200f97dbe072e559b2_50%2C000.png'
    },
    {
      title: 'Get to Know the Faculty',
      description: 'Look up ensemble conductors and studio teachers. Watch their performances, read their bios, and picture learning under their direction.',
      articles: 'articles',
      image: 'https://cdn.prod.website-files.com/6817b051f69dc64dbdb788c6/6833ed638982df02cbc41c81_31aebb19-1a8f-45d2-8b7f-3fdd73296888.jpg'
    },
    {
      title: 'Explore the Campus in Person',
      description: 'Take a tour. Meet students. Soak up the vibe. Being there will help you know if it feels like home.',
      articles: 'articles',
      image: 'https://cdn.prod.website-files.com/6817b051f69dc64dbdb788c6/6833ea38e5b4f43962a9961d_iStock-1254996096.jpg'
    },
    {
      title: 'Understand the Audition Requirements',
      description: 'Every program is different. Learn exactly what you need to prepare — from scales to monologues — and practice with purpose.',
      articles: 'articles',
      image: 'https://cdn.prod.website-files.com/6817b051f69dc64dbdb788c6/6833e09ce7d58833dccd0bed_Untitled%20design%20(19).png'
    },
    {
      title: 'Apply with Confidence',
      description: "Submit your application to the college *and* the school of music. You're ready — and they need to see what you bring.",
      articles: 'articles',
      image: 'https://cdn.prod.website-files.com/6817b051f69dc64dbdb788c6/6872c36736e4676afd67eb4f_New%20York%20New%20York%20-%20Anna%20Uzele%20Center%20and%20cast%20-%20Photo%20by%20Emilio%20Madrid.jpg'
    }
  ]

    currentStep: number = 0;

    nextStep() {
      this.currentStep+=1;
      if(this.currentStep === this.steps.length) {
        this.currentStep = 0;
      }
    }
    previousStep() {
      this.currentStep-=1;
      if(this.currentStep < 0) {
        this.currentStep = this.steps.length -1;
      }
    }
}
