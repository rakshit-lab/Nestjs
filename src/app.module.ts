import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './user/user.entity';
import { UserModule } from './user/user.module';

@Module({
  imports: [
      TypeOrmModule.forRoot({ 
      type: 'postgres',
      host: 'localhost', // your postgres host
      port: 5432,        // default postgres port
      username: 'postgres', // your db username
      password: 'admin', // your db password
      database: 'testdb',   // your database name
      entities: [Users],
      synchronize: true,    // auto-create tables; turn off in prod!
    }),
    UserModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
