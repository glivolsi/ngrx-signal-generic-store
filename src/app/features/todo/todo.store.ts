import { withDevtools } from '@angular-architects/ngrx-toolkit';
import { signalStore, withState } from '@ngrx/signals';
import { BaseState, withCrudOperations } from '../../GenericStore/crud.state';
import { TodoService } from './todo-service';
import { Todo } from './todo.model';

export interface TodoState extends BaseState<Todo> { }

export const initialState: TodoState = {
    items: [],
    loading: false,
};

export const TodoStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withCrudOperations<Todo>(TodoService), // Pass the service type and the entity here
    withDevtools('pippo')
);