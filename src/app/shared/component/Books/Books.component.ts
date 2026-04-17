import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { Ibooks } from "../../models/books";
import { flush } from "@angular/core/testing";



@Component({
    selector : '<app-Books>',
    templateUrl : `./Books.component.html`,
    styleUrls : [`./Books.component.scss`]
})


export class BooksComponent implements OnInit{
    isInEditMode: boolean = false
    editObj !:  Ibooks;
  booksArr : Array<Ibooks> = [
  { id: "B101", bookName: "The Alchemist" },
  { id: "B102", bookName: "Atomic Habits" },
  { id: "B103", bookName: "Rich Dad Poor Dad" },
  { id: "B104", bookName: "Think and Grow Rich" },
  
];
 
constructor(){}

ngOnInit(): void {
    
}

  @ViewChild('BooksControl ') BooksControl ! : ElementRef

    onAddBook(){
        let val :string = this.BooksControl.nativeElement.value
        if(val.length > 0){
            let newBook : Ibooks = {
                  bookName :val,
                  id : Date.now().toString()
            }
            this.booksArr.push(newBook)
            this.BooksControl.nativeElement.value = ''
        }
    }

    trackByFun(index : number , item : Ibooks){
        return item.id
    }

    onRemove(id : string){
         console.log(id);
         let getIndex = this.booksArr.findIndex(b => b.id === id)
         this.booksArr.splice(getIndex,1)

    }

    onEdit(book : Ibooks){
       console.log(book)
       this.isInEditMode = true
       this.editObj = book
       this.BooksControl.nativeElement.value = this.editObj.bookName

    }

    onUpdateBook(){
        let UPDATE_ID = this.editObj.id
        let UPDATE_OBJ : Ibooks = {
            bookName : this.BooksControl.nativeElement.value,
            id : UPDATE_ID
        }
        console.log(UPDATE_OBJ)
       let getIndex = this.booksArr.findIndex(b => b.id === UPDATE_ID)
       this.booksArr[getIndex] = UPDATE_OBJ
       this.BooksControl.nativeElement.value = ''
       this.isInEditMode = false

    }
  
}