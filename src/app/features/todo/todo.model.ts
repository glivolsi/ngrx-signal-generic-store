import { BaseEntity } from '../../GenericStore/models';

export interface Todo extends BaseEntity {
    title: string;
    done: boolean;
}