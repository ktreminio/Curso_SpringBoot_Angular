export class Category {
  id: number;
  name: string | null;

  constructor(c: Partial<Category> = {}) {
    this.id = c.id || 0;
    this.name = c.name || null;
  }
}
