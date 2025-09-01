import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MenuItem } from './menu_item.entity';
import { Repository } from 'typeorm';

@Injectable()
export class MenuService {
    constructor(
        @InjectRepository(MenuItem)
        private menuRepo : Repository<MenuItem>,
    ){}

    findAll(): Promise<MenuItem[]>{
        return this.menuRepo.find();
    }

    findOne(id: number): Promise<MenuItem>{
        return this.menuRepo.findOneBy({id});
    }

    async create(data: Partial<MenuItem>): Promise<MenuItem>{
        const item = this.menuRepo.create(data);
        return await this.menuRepo.save(item);
    }
}
