ORM - Object Relational Mapping - Allows us to access relational databases as abstract objects

npm install prisma @prisma/client
npx prisma init

updated .env file with
`DATABASE_URL="mysql://root:password@localhost:3306/igdb"`

in schema.prisma, change to this:

```
datasource db {
  provider = "mysql"
}
```

tell prisma to generate a schema.prisma file that matches the schema of our database
`npx prisma db pull`

Generate a prisma client - allows your app to interact with the db
`npx prisma generate`
