class Rec {
    constructor (private width: number, private height:number) {}

    public getWidth() : number {
        return this.width;
    }
    public getHeight() : number {
        return this.height;
    }
    getArea() : number {
        return this.width * this.height
    }
}

class Square {
    constructor(private side : number) {};

    public getSide() : number {
        return this.side;
    }
    public getArea() : number {
        return this.side*this.side;
    }
}

class squaretorecAdapter {
    constructor(private square : Square) {}

    public getWidth() : number {
        return this.square.getSide();
    }
    public getHeight() : number {
        return this.square.getSide();
    }
    public area() : number {
        return this.square.getArea();
    }

}

const sq = new Square(5);
const ans = new squaretorecAdapter(sq)
console.log(ans.getHeight());
console.log(ans.area());



// REAL WORLD EXAMPLE 
class MySQLDatabase {
  public connectToMySQL(uri: string): void {
    console.log(`Connecting to MySQL at ${uri}`);
  }

  public executeMySQLQuery(query: string): void {
    console.log(`Executing MySQL Query ${query}`);
  }
}

class PostgreSQLDatabase {
  public connectToPostgreSQL(uri: string): void {
    console.log(`Connecting to PostgreSQL ${uri}`);
  }

  public executePostgreSQLQuery(query: string): void {
    console.log(`Excuting PostgreSQL query ${query}`);
  }
}

class DatabaseAdapter {
  constructor(private postgreSQl: PostgreSQLDatabase) {}

  public connectToMySQL(uri: string): void {
    this.postgreSQl.connectToPostgreSQL(uri);
  }

  public executeMySQLQuery(query: string): void {
    this.postgreSQl.executePostgreSQLQuery(query);
  }
}

// Client Code
let database = new DatabaseAdapter(new PostgreSQLDatabase());
database.connectToMySQL("postgresql://localhost:5432/mydb");
database.executeMySQLQuery("SELECT * FROM * users");