import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  private users = [
    { id: 1, nome: 'Jonas', idade: 22 },
    { id: 2, nome: 'Ana', idade: 25 },
  ];

  findAll() {
    return this.users;
  }

  create(data: CreateUserDto) {
    const newUser = {
      id: this.users.length + 1,
      ...data,
    };
    this.users.push(newUser);
    return newUser;
  }
}
