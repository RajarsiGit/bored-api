# Bored API

A small [NestJS](https://nestjs.com/) API that gives you something random to
do when you're bored: a random activity suggestion or a random Chuck Norris
joke. It's a thin, stateless proxy in front of two public APIs — no
database, no persistence.

## Endpoints

| Method | Path      | Proxies                                                          | Description                     |
| ------ | --------- | ----------------------------------------------------------------- | -------------------------------- |
| GET    | `/`       | —                                                                 | Welcome / health message         |
| GET    | `/random` | [bored-api.appbrewery.com](https://bored-api.appbrewery.com)     | A random activity suggestion     |
| GET    | `/chuck`  | [api.chucknorris.io](https://api.chucknorris.io)                  | A random Chuck Norris joke       |

Every response is `Cache-Control: no-store` — these routes are meant to be
different on every call, so neither the browser nor any intermediary should
cache them.

### Examples

```bash
curl http://localhost:3000/random
```

```json
{
  "activity": "Learn how to juggle",
  "availability": 0.4,
  "type": "recreational",
  "participants": 1,
  "price": 0,
  "accessibility": "Few to no challenges",
  "duration": "hours",
  "kidFriendly": true,
  "link": "",
  "key": "1234567"
}
```

```bash
curl http://localhost:3000/chuck
```

```json
{
  "categories": [],
  "created_at": "2020-01-05 13:42:28.664997",
  "icon_url": "https://api.chucknorris.io/img/avatar/chuck-norris.png",
  "id": "5ell0rhvTmC0TYg044B7Bw",
  "updated_at": "2020-01-05 13:42:28.664997",
  "url": "https://api.chucknorris.io/jokes/5ell0rhvTmC0TYg044B7Bw",
  "value": "Chuck Norris shaves with a belt sander"
}
```

If the upstream API is unreachable or errors out, the response is passed
through with the upstream's status code (or `502 Bad Gateway` if there's no
upstream status to use), e.g.:

```json
{ "statusCode": 502, "message": "Failed to fetch a random activity" }
```

## Prerequisites

- Node.js 18 or 20
- npm

## Installation

```bash
npm install
```

## Running the app

```bash
# development
npm run start

# watch mode
npm run start:dev

# production mode (via pm2)
npm run start:prod
```

By default the app listens on port `3000`. Set the `PORT` environment
variable to override it.

## Testing

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```

## Linting & formatting

```bash
npm run lint
npm run format
```

## Docker

```bash
docker build -t bored-api .
docker run -p 80:80 bored-api
```

The image builds the app, installs [pm2](https://pm2.keymetrics.io/) as the
process manager, and listens on port `80` by default (override with
`-e PORT=<port>`).

## Tech stack

- [NestJS](https://nestjs.com/) 9 / TypeScript
- [Axios](https://axios-http.com/) for upstream HTTP calls
- [Jest](https://jestjs.io/) for unit and e2e tests
- [pm2](https://pm2.keymetrics.io/) for production process management

## License

This project is licensed under the [GNU General Public License v3.0](LICENSE).
