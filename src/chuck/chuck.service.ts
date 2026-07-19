import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import axios from 'axios';

const API_BASE_URL = 'https://api.chucknorris.io/jokes/';

@Injectable()
export class ChuckService {
  async findAll() {
    try {
      const res = await axios.get(API_BASE_URL + 'random/');
      return res.data;
    } catch (error) {
      throw new HttpException(
        error.response?.data ?? 'Failed to fetch a Chuck Norris joke',
        error.response?.status ?? HttpStatus.BAD_GATEWAY,
      );
    }
  }
}
