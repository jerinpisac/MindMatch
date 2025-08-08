import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-medium',
  imports: [CommonModule],
  templateUrl: './medium.component.html',
  styleUrl: './medium.component.css'
})
export class MediumComponent implements OnInit{
  medium: string[][] = Array(6).fill(null).map(() => Array(6).fill("../../../../"));
  mediumBool: boolean[][] = Array(6).fill(null).map(() => Array(6).fill(false));
  images : Set<number> = new Set<number>();
  grid : number[] = [];
  tries : number = 0;
  guessed : number = 0;

  constructor(private router : Router) {}
  
  ngOnInit(): void {
    const storedMedium = localStorage.getItem("medium");
    const storedMediumBool = localStorage.getItem("mediumBool");
    if(storedMediumBool){
      this.mediumBool = JSON.parse(storedMediumBool) as boolean[][];
    }
    if(storedMedium){
      this.medium = JSON.parse(storedMedium) as string[][];
    }
    else  this.generate();
  }

  revertBack(i1 : number, j1 : number, i2 : number, j2 : number){
    this.mediumBool[i1][j1] = false;
    this.mediumBool[i2][j2] = false;
  }

  onClick(i : number, j : number){
    if(!this.mediumBool[i][j]){
      this.mediumBool[i][j] = true;
      if(localStorage.getItem("row") != null){
        const row = parseInt(localStorage.getItem("row")!);
        const col = parseInt(localStorage.getItem("col")!);
        this.tries++;
        if(this.medium[i][j] === this.medium[row][col]){
          this.guessed++;
        }
        else{
          setTimeout(() => this.revertBack(i,j,row,col), 1000);
        }
        localStorage.removeItem("row");
        localStorage.removeItem("col");
        if(this.guessed == 18){
          alert("Congrats! You have finished in " + this.tries + " tries");
          localStorage.clear();
          this.router.navigateByUrl("/");
        }
      }
      else{
        localStorage.setItem("row", i.toString());
        localStorage.setItem("col", j.toString())
      }
      localStorage.setItem("mediumBool", JSON.stringify(this.mediumBool));
    }
  }

  generate(){
    while(this.images.size != 18){
      this.images.add(Math.ceil(Math.random() * 32));
    }
    this.images.forEach(t => this.grid.push(t))
    this.images.forEach(t => this.grid.push(t))

    for (let i = 0; i < this.medium.length; i++) {
      for (let j = 0; j < this.medium[0].length; j++) {
        let k = Math.floor(Math.random() * this.grid.length);
        this.medium[i][j] += this.grid[k];
        this.medium[i][j] += '.png'
        this.grid.splice(k,1);
      }
    }
    localStorage.setItem("medium", JSON.stringify(this.medium));
  }
}
