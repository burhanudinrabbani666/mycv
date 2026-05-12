import {
  AfterInsert,
  AfterRemove,
  AfterUpdate,
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  email!: string;

  @Column()
  password!: string;

  @AfterInsert()
  public logInsert() {
    console.log('Inserted User with Id: ', this.id);
  }

  @AfterUpdate()
  public logUpdate() {
    console.log('Inserted User with Id:', this.id);
  }

  @AfterRemove()
  public logRemove() {
    console.log('Delete User with Id:', this.id);
  }
}
