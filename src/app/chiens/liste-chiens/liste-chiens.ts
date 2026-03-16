import { Component, inject, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

type TypeAlimentation = 'croquette' | 'pate' | 'viande' | 'mixte' | 'autre';

interface Vaccin {
  type: string;
  date: string;
}

interface Chien {
  nom: string;
  race: string;
  age?: number;
  typeAlimentation?: TypeAlimentation;
  precisionAlimentation?: string;
  marqueAlimentation?: string;
  quantiteNourriture?: number;
  frequenceRepas?: number;
  dernierRdvVeto?: string;
  prochainRdvVeto?: string;
  vaccins?: Vaccin[];
  taille?: number;
  poids?: number;
  sante?: string;
}

@Component({
  selector: 'app-liste-chiens',
  imports: [FormsModule],
  templateUrl: './liste-chiens.html',
  styleUrl: './liste-chiens.css',
})
export class ListeChiens {
  
  chiens: Chien[] = [
    { nom: "Sasori", race: "Border Collie", age: 5 },
    { nom: "Titus", race: "Berger Belge Tervurien", age: 4 },
  ];

  nomNouveauChien: string = "";
  raceNouveauChien: string = "";
  ageNouveauChien?: number;

  private router = inject(Router);

  voirFiche(index: number) {
    this.router.navigate(['/chien', index]);
  }

  ajouterChien(nomNouveauChien: string, raceNouveauChien: string, ageNouveauChien?: number) {
    if (nomNouveauChien === '' || raceNouveauChien === '') {
      return;
    }
    this.chiens.push({
      nom: nomNouveauChien,
      race: raceNouveauChien,
      age: ageNouveauChien
    });
  }

  supprimerChien(index: number) {
    this.chiens.splice(index, 1);
  }

  
}
