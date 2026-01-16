import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TodoStore } from './todo.store';

@Component({
  selector: 'app-todo',
  imports: [CommonModule],
  template: `
    <div class="container">
      <button class="btn-load" (click)="doit()">Carica Todo</button>

      <table class="todo-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Descrizione</th>
            <th>Completato</th>
          </tr>
        </thead>
        <tbody>
          @for (todo of store.items(); track todo.id) {
            <tr [class.completed]="todo.done">
              <td>{{ todo.id }}</td>
              <td>{{ todo.title }}</td>
              <td>
                <input
                  type="checkbox"
                  [checked]="todo.done"
                  disabled
                  aria-label="Status for {{ todo.title }}"
                />
              </td>
            </tr>
          } @empty {
            <tr>
              <td colspan="3" class="empty">Nessun todo disponibile</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styleUrl: './todo.css',
})
export class TodoComponent {

  readonly store = inject(TodoStore)

  doit() {
    this.store.loadAllItemsByPromise();
  }
}
