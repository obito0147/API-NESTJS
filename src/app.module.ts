import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuModule } from './menu/menu.module';
import { MenuItem } from './menu/menu_item.entity';
import { TableModule } from './table/table.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5433,
      username: 'postgres',
      password: 'tuan',
      database: 'qr_order_db',
      autoLoadEntities: true,
      synchronize: true,
    }), 
    MenuModule, TableModule
  ],
})
export class AppModule {}
