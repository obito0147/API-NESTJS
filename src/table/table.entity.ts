import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('tables')
export class Table{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    table_number: number;

    @Column({ type: 'text', nullable: true })
    qr_code: string;

    @Column({default: 'active'})
    status: string;
}