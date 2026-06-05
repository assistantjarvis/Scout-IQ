export interface Athlete {
  id: string;
  name: string;
  sport: "Football" | "Basketball" | "Cricket";
  position: string;
  age: number;
  stats: {
    speed: number;
    stamina: number;
    accuracy: number;
  };
}
