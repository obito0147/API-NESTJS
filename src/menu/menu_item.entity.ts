import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('menu_items')
export class MenuItem{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({nullable: true})
    description: string;

    @Column('decimal', {precision: 10, scale: 2})
    price: number;

    @Column({nullable: true})
    image_url: string;

    @Column({default: true})
    is_available: boolean;

    @Column({nullable: true})
    category: string;
}