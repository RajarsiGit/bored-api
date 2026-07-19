import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import axios from 'axios';

const API_BASE_URL = 'https://bored-api.appbrewery.com/';

@Injectable()
export class RandomService {
  async findAll() {
    try {
      const res = await axios.get(API_BASE_URL + 'random');
      return res.data;
    } catch (error) {
      throw new HttpException(
        error.response?.data ?? 'Failed to fetch a random activity',
        error.response?.status ?? HttpStatus.BAD_GATEWAY,
      );
    }
  }
}
