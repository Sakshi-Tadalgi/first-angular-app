import {
  Component,
  computed,
  signal,
  input,
  Input,
  output,
  Output,
  EventEmitter,
} from '@angular/core';
import { userD } from './user.model';
import { DUMMY_USERS } from './dummy-users';
import { required } from '@angular/forms/signals';
import { Card } from '../shared/card/card';
// type userD = {
//   id: string;
//   name: string;
//   avatar: string;
// };

@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  // @Input({ required: true }) id!: string;
  // @Input({ required: true }) avatar!: string;
  // @Input({ required: true }) name!: string;
  @Input({ required: true }) user!: userD;
  @Input({ required: true }) selected!: boolean;
  @Output() select = new EventEmitter();
  // avatar = input.required<string>();
  // name = input.required<string>();

  get imagePath() {
    return () => 'assets/users/' + this.user.avatar;
    // }
    // imagePath = computed(() => 'assets/users/' + this.avatar());
  }
  onSelectUser(id: string = this.user.id) {
    this.select.emit(id);
  }
}
