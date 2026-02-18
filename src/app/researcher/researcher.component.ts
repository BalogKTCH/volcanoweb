import { Component, inject, OnInit } from '@angular/core';
import { ResearcherService } from '../shared/researcher.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-researcher',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './researcher.component.html',
  styleUrl: './researcher.component.css',
})
export class ResearcherComponent implements OnInit {
  
    protected readonly api = inject(ResearcherService)
  protected readonly builder = inject(FormBuilder)

  protected researchers: any;
  protected showModal = false;

  protected ResearcherForm = this.builder.group({
    full_name: [''],
    specialization: [''],
    affiliation: [''],
    experience_years: [''],
    created_at: [''],
    updated_at: ['']
  })

  ngOnInit() {
    this.getResearchers()
  }
  getResearchers() {
    this.api.getResearchers().subscribe({
      next: (response: any) => {
          this.researchers = response.data;
          console.log(response);
      
      },
      error: (err: any) => {
        console.error(err);
      }
    })
  }

  startShowModal() {
    this.showModal = true
  }

  CloseModal() {
    this.showModal = false
  }

  

  

  startSave()  {
    console.log('Mentés ...')
    console.log(this.ResearcherForm.value)
    this.api.addResearcher(this.ResearcherForm.value).subscribe({
      next: (result: any) => {
        console.log(result)
        this.showModal = false
        this.getResearchers()
      },
      error: (err: any) => {}
    })

   
    }
  }
  
