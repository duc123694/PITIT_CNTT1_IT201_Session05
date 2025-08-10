class Animal{
    private name:string;
    protected age:number;
    public species:string;
    constructor(name: string, age: number, species: string) {
        this.name = name;
        this.age = age;
        this.species = species;
    }

    get getName():string {
        return this.name;
    }
    set setName(newName:string){
        this.name =newName;
    }
    get getAge():number{
        return this.age;
    }
    set setAge(newAge:number){
        this.age = newAge;
    }
    get getspecies():string {
        return this.species;
    }
    set setspecies(newSpecies:string){
        this.species =newSpecies;
    }
    speak():void {
        console.log("Animal sround");
        
    }
}
class Dog extends Animal {
    public breed:string;
    constructor (name:string,age:number,species:string,breed:string){
        super(name,age,species);
        this.breed = breed;
    }
    speak(){
        console.log("Gau gau");
    }
}
class Cat extends Animal {
    public breed:string;
    constructor (name:string,age:number,species:string,breed:string){
        super(name,age,species);
        this.breed = breed;
    }
    speak(){
        console.log("Meo meo");
    }
}
class Rabbit extends Animal {
    public breed:string;
    constructor (name:string,age:number,species:string,breed:string){
        super(name,age,species);
        this.breed = breed;
    }
    speak(){
        console.log("Kho kho");
    }
}
//Trien khai
const dog = new Dog ("Mickey",10,"Dog","Husky");
dog.setName = "Lu lu";
console.log("Dog: ",dog);
