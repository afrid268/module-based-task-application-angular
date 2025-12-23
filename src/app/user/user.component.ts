import { Component, EventEmitter, Input , Output } from '@angular/core';
import { User } from '../models/users';

@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  @Input({required : true}) user! : User;
  @Input({required : true}) selected! : boolean;
  @Output() selectUser = new EventEmitter<string>();


  get imagePath (){
    return this.user.avatar;
  }

  onSelectUser() {
    this.selectUser.emit(this.user.id);
  }
}