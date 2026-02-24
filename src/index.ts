interface Véhicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}

class Voiture implements Véhicule {
  constructor(
    public make: string,
    public model: string,
    public year: number
  ) {}

  start(): void {
    console.log("Car engine started");
  }
}

const maVoiture = new Voiture("Toyota", "Corolla", 2022);
maVoiture.start();