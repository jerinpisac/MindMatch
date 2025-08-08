import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-easy',
  imports: [CommonModule],
  templateUrl: './easy.component.html',
  styleUrl: './easy.component.css'
})
export class EasyComponent implements OnInit{
  easy: string[][] = Array(4).fill(null).map(() => Array(4).fill("../../../../"));
  easyBool: boolean[][] = Array(4).fill(null).map(() => Array(4).fill(false));
  images : Set<number> = new Set<number>();
  grid : number[] = [];
  tries : number = 0;
  guessed : number = 0;

  constructor(private router : Router) {}
  
  ngOnInit(): void {
    const storedEasy = localStorage.getItem("easy");
    const storedEasyBool = localStorage.getItem("easyBool");
    if(storedEasyBool){
      this.easyBool = JSON.parse(storedEasyBool) as boolean[][];
    }
    if(storedEasy){
      this.easy = JSON.parse(storedEasy) as string[][];
    }
    else  this.generate();
  }

  revertBack(i1 : number, j1 : number, i2 : number, j2 : number){
    this.easyBool[i1][j1] = false;
    this.easyBool[i2][j2] = false;
  }

  onClick(i : number, j : number){
    if(!this.easyBool[i][j]){
      this.easyBool[i][j] = true;
      if(localStorage.getItem("row") != null){
        const row = parseInt(localStorage.getItem("row")!);
        const col = parseInt(localStorage.getItem("col")!);
        this.tries++;
        if(this.easy[i][j] === this.easy[row][col]){
          this.guessed++;
        }
        else{
          setTimeout(() => this.revertBack(i,j,row,col), 1000);
        }
        localStorage.removeItem("row");
        localStorage.removeItem("col");
        if(this.guessed == 8){
          alert("Congrats! You have finished in " + this.tries + " tries");
          localStorage.clear();
          this.router.navigateByUrl("/");
        }
      }
      else{
        localStorage.setItem("row", i.toString());
        localStorage.setItem("col", j.toString())
      }
      localStorage.setItem("easyBool", JSON.stringify(this.easyBool));
    }
  }

  generate(){
    while(this.images.size != 8){
      this.images.add(Math.ceil(Math.random() * 32));
    }
    this.images.forEach(t => this.grid.push(t))
    this.images.forEach(t => this.grid.push(t))

    for (let i = 0; i < this.easy.length; i++) {
      for (let j = 0; j < this.easy[0].length; j++) {
        let k = Math.floor(Math.random() * this.grid.length);
        this.easy[i][j] += this.grid[k];
        this.easy[i][j] += '.png'
        this.grid.splice(k,1);
      }
    }
    localStorage.setItem("easy", JSON.stringify(this.easy));
  }

}
