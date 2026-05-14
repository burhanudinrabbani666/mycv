import { Report } from 'src/reports/reports.entity';
import {
  AfterInsert,
  AfterRemove,
  AfterUpdate,
  Column,
  Entity,
  OneToMany,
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

  @Column({ default: true })
  admin?: boolean;

  @OneToMany(() => Report, (report) => report.user, { eager: true })
  reports?: Report[];

  @AfterInsert()
  public logInsert() {
    console.log('Inserted User with Id: ', this.id);
  }

  @AfterUpdate()
  public logUpdate() {
    console.log('Updated User with Id:', this.id);
  }

  @AfterRemove()
  public logRemove() {
    console.log('Remove User with Id:', this.id);
  }
}
