import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MenuService } from './menu.service';
import { MenuItem } from './menu_item.entity';

@Controller('menu')
export class MenuController {
    constructor(private readonly menuService: MenuService){}

    @Get()
    findAll(): Promise<MenuItem[]>{
        return this.menuService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: number): Promise<MenuItem>{
        return this.menuService.findOne(id);
    }
    
    @Post()
    create(@Body() body: Partial<MenuItem>): Promise<MenuItem>{
        return this.menuService.create(body)
    }
}
