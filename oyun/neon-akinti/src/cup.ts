import { courses, type CourseId } from './courses';

const pointsForPlace = [12, 9, 7, 5, 4, 3, 2, 1];
type Finisher = {name:string; player:boolean; rank:number; time:number|null};
type CupRacer = { name:string; player:boolean; points:number; total:number; wins:number };

// Starting circuit plus two different surfaces. Every start produces three distinct rounds.
export function cupItinerary(first:CourseId):CourseId[] {
  const start = courses.findIndex(course => course.id === first);
  return [0, 2, 3].map(offset => courses[(start + offset) % courses.length].id);
}
export class Cup {
  private field = new Map<string,CupRacer>();
  private scored = new Set<CourseId>();
  clear() {this.field.clear(); this.scored.clear();}
  score(course:CourseId, result:Finisher[]) {
    if (this.scored.has(course)) return;
    this.scored.add(course);
    for (const driver of result) {
      const racer = this.field.get(driver.name) ?? {name:driver.name,player:driver.player,points:0,total:0,wins:0};
      racer.points += pointsForPlace[driver.rank - 1] ?? 0;
      racer.total += driver.time ?? Infinity;
      if (driver.rank === 1) racer.wins++;
      this.field.set(racer.name,racer);
    }
  }
  standings() {
    return [...this.field.values()].sort((a,b) => b.points-a.points || b.wins-a.wins || a.total-b.total || a.name.localeCompare(b.name,'tr'))
      .map((r,index) => ({...r,rank:index+1}));
  }
}
