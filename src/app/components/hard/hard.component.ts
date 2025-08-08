import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hard',
  imports: [CommonModule],
  templateUrl: './hard.component.html',
  styleUrl: './hard.component.css'
})
export class HardComponent {
  hard: string[][] = Array(8).fill(null).map(() => Array(8).fill("../../../../"));
  hardBool: boolean[][] = Array(8).fill(null).map(() => Array(8).fill(false));
  images : Set<number> = new Set<number>();
  grid : number[] = [];
  tries : number = 0;
  guessed : number = 0;

  constructor(private router : Router) {}
  
  ngOnInit(): void {
    const storedHard = localStorage.getItem("hard");
    const storedHardBool = localStorage.getItem("hardBool");
    if(storedHardBool){
      this.hardBool = JSON.parse(storedHardBool) as boolean[][];
    }
    if(storedHard){
      this.hard = JSON.parse(storedHard) as string[][];
    }
    else  this.generate();
  }

  revertBack(i1 : number, j1 : number, i2 : number, j2 : number){
    this.hardBool[i1][j1] = false;
    this.hardBool[i2][j2] = false;
  }

  onClick(i : number, j : number){
    if(!this.hardBool[i][j]){
      this.hardBool[i][j] = true;
      if(localStorage.getItem("row") != null){
        const row = parseInt(localStorage.getItem("row")!);
        const col = parseInt(localStorage.getItem("col")!);
        this.tries++;
        if(this.hard[i][j] === this.hard[row][col]){
          this.guessed++;
        }
        else{
          setTimeout(() => this.revertBack(i,j,row,col), 1000);
        }
        localStorage.removeItem("row");
        localStorage.removeItem("col");
        if(this.guessed == 32){
          alert("Congrats! You have finished in " + this.tries + " tries");
          localStorage.clear();
          this.router.navigateByUrl("/");
        }
      }
      else{
        localStorage.setItem("row", i.toString());
        localStorage.setItem("col", j.toString())
      }
      localStorage.setItem("hardBool", JSON.stringify(this.hardBool));
    }
  }

  generate(){
    while(this.images.size != 32){
      this.images.add(Math.ceil(Math.random() * 32));
    }
    this.images.forEach(t => this.grid.push(t))
    this.images.forEach(t => this.grid.push(t))

    for (let i = 0; i < this.hard.length; i++) {
      for (let j = 0; j < this.hard[0].length; j++) {
        let k = Math.floor(Math.random() * this.grid.length);
        this.hard[i][j] += this.grid[k];
        this.hard[i][j] += '.png'
        this.grid.splice(k,1);
      }
    }
    localStorage.setItem("hard", JSON.stringify(this.hard));
  }
}
