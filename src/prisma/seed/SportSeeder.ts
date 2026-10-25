import { BaseSeeder } from "./BaseSeeder";

/**
 * Sport seeder class: football and its competitions
 */
export class SportSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    console.log("Seeding sports and competitions...");

    const football = await this.prisma.sport.create({
      data: { slug: "football", name: "Football" },
    });

    await this.prisma.competition.createMany({
      data: [
        {
          external_id: "seed:competition:EPL",
          sport_id: football.id,
          name: "Premier League",
          short_name: "EPL",
          country: "England",
        },
        {
          external_id: "seed:competition:NPFL",
          sport_id: football.id,
          name: "Nigeria Premier Football League",
          short_name: "NPFL",
          country: "Nigeria",
        },
      ],
    });
  }
}
