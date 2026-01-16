import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom, Observable } from 'rxjs';
import { CrudService } from '../../GenericStore/models';
import { Todo } from './todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodoService implements CrudService<Todo> {

  private readonly http = inject(HttpClient);
  private readonly baseurl = 'https://jsonplaceholder.typicode.com/todos';

  getItems(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.baseurl);
  }
  getItemsAsPromise(): Promise<Todo[]> {
    return lastValueFrom(this.http.get<Todo[]>(this.baseurl));
  }
  getItem(id: string): Observable<Todo> {
    throw new Error('Method not implemented.');
  }
  addItem(value: string): Observable<Todo> {
    throw new Error('Method not implemented.');
  }
  updateItem(value: Todo): Observable<Todo> {
    throw new Error('Method not implemented.');
  }
  deleteItem(value: Todo): Observable<any> {
    throw new Error('Method not implemented.');
  }

}
