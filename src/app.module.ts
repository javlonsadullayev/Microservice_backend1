import { Module } from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm'
import { ProductsModule } from './products/products.module';
import { Product } from './products/entities/product.entity';

@Module({
  imports: [TypeOrmModule.forRoot({
    type: 'postgres',          
    host: 'localhost',
    port: 5432,               
    username: 'postgres',       
    password: 'qwerty1906',           
    database: 'backend1',           
    entities: [Product],
    synchronize: true,          
  }),
     ProductsModule,
],
  controllers: [],
  providers: [],
})
export class AppModule {}
